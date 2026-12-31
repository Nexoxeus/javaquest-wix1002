const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile, spawn } = require('child_process');

const PORT = Number(process.env.PORT) || 3456;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function getJavaVersion() {
  return new Promise((resolve) => {
    execFile('javac', ['-version'], { timeout: 5000 }, (err, stdout, stderr) => {
      if (err) {
        resolve('unavailable');
        return;
      }
      resolve((stdout || stderr || 'javac').trim());
    });
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function readJsonBody(req, limitBytes = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > limitBytes) {
        reject(new Error('Request payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function translateJavacErrors(stderr) {
  const hints = [];
  const added = new Set();
  const pushHint = (key, title, tip) => {
    if (!added.has(key)) {
      added.add(key);
      hints.push({ title, tip });
    }
  };

  if (/';' expected/i.test(stderr)) {
    pushHint(
      'semi',
      'Missing semicolon (;)',
      'Every normal Java statement must end with a semicolon `;`. Look at the line number shown right above (or the line just before it).'
    );
  }
  if (/cannot find symbol/i.test(stderr)) {
    pushHint(
      'symbol',
      'Unknown name (cannot find symbol)',
      'Java does not recognize a variable, method, or class name. Check spelling, UPPER/lowercase (Java is case-sensitive!), missing `import`, or whether you forgot to declare the variable type first.'
    );
  }
  if (/incompatible types/i.test(stderr)) {
    pushHint(
      'types',
      'Type mismatch (incompatible types)',
      'You are trying to put the wrong kind of value into a box (e.g., a `double` into an `int`, or a `String` into a `char`). Check variable types and return types.'
    );
  }
  if (/reached end of file while parsing/i.test(stderr)) {
    pushHint(
      'brace',
      'Unclosed curly brace { }',
      'You opened a `{` for a class, method, if, or loop and forgot its matching `}`. Count your `{` and `}` pairs!'
    );
  }
  if (/non-static .* cannot be referenced from a static context/i.test(stderr)) {
    pushHint(
      'static',
      'Static vs Object mix-up',
      'A `static` method belongs to the whole Class blueprint, so it cannot directly touch an object\'s non-static field or method unless you create an object with `new` or mark that helper `static`.'
    );
  }
  if (/unreported exception/i.test(stderr)) {
    pushHint(
      'exception',
      'Checked exception must be handled',
      'File operations like `new FileReader(...)` or `readLine()` can fail. Wrap them in `try { ... } catch (IOException e) { ... }` (or add `throws IOException`).'
    );
  }
  if (/class .* is public, should be declared in a file named/i.test(stderr)) {
    pushHint(
      'filename',
      'Public class name must match filename',
      'In Java, a `public class Foo` MUST live in a file named `Foo.java` with the exact same capitalization.'
    );
  }
  if (/missing return statement/i.test(stderr)) {
    pushHint(
      'return',
      'Missing return statement',
      'Your method promises to return a value (not `void`), so EVERY possible path (including `else` branches) must end with `return ...;`.'
    );
  }
  if (/variable .* might not have been initialized/i.test(stderr)) {
    pushHint(
      'init',
      'Variable used before getting a value',
      'Local variables inside methods do NOT get automatic default values in Java. Give it a starting value like `int sum = 0;` or `double total = 0.0;`.'
    );
  }
  if (/array required, but .* found/i.test(stderr)) {
    pushHint(
      'array',
      'Array syntax used on non-array',
      'Square brackets `[i]` only work on arrays like `String[]`. For an `ArrayList`, use `.get(i)` instead!'
    );
  }
  if (/invalid method declaration; return type required/i.test(stderr)) {
    pushHint(
      'ctor',
      'Constructor name or missing return type',
      'If this is a constructor, spell its name EXACTLY like the class name. If it is a regular method, add a return type like `void`, `int`, `double`, or `String`.'
    );
  }

  return hints;
}

function translateRuntimeError(stderr, timedOut) {
  const hints = [];
  if (timedOut) {
    hints.push({
      title: 'Execution timed out (possible infinite loop)',
      tip: 'Your program took longer than 10 seconds and was stopped. Check your `while` / `for` loop condition and make sure the loop variable actually moves toward stopping! (Also check if `Scanner` is waiting for extra input.)',
    });
    return hints;
  }
  if (/NullPointerException/i.test(stderr)) {
    hints.push({
      title: 'NullPointerException (empty reference!)',
      tip: 'You called a method (like `.equals()` or `.getName()`) on a variable that holds `null`. Check if an array slot is empty or `findTeam()` returned `null` before using it.',
    });
  }
  if (/ArrayIndexOutOfBoundsException|IndexOutOfBoundsException/i.test(stderr)) {
    hints.push({
      title: 'Index out of bounds',
      tip: 'Remember Java counts from `0` to `length - 1` (not `1` to `length`). Using `<=` instead of `<` in a loop is the #1 cause!',
    });
  }
  if (/NumberFormatException/i.test(stderr)) {
    hints.push({
      title: 'NumberFormatException (bad number text)',
      tip: '`Double.parseDouble(...)` or `Integer.parseInt(...)` got text that is not a valid number (like `"error"`). Wrap it in `try { ... } catch (NumberFormatException e) { ... }`.',
    });
  }
  if (/ArithmeticException.*\/ by zero/i.test(stderr)) {
    hints.push({
      title: 'Division by zero',
      tip: 'Your code tried to divide an integer by `0`. Guard with `if (count == 0) return 0;` before dividing.',
    });
  }
  if (/NoSuchElementException|InputMismatchException/i.test(stderr)) {
    hints.push({
      title: 'Scanner input mismatch',
      tip: 'Your `Scanner` tried to read more input (or a different type) than what was provided. Check the order of `nextInt()` / `next()` calls.',
    });
  }
  if (/IllegalArgumentException/i.test(stderr)) {
    hints.push({
      title: 'Uncaught IllegalArgumentException',
      tip: 'An `IllegalArgumentException` was thrown and not caught by a `try-catch` block. Check your constructor/setter validation rules against the valid test values!',
    });
  }
  return hints;
}

function normalizeText(text, flexibleSpaces = false) {
  const lines = String(text || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => {
      const trimmed = line.replace(/[ \t]+$/g, '');
      return flexibleSpaces ? trimmed.replace(/[ \t]+/g, ' ').trim() : trimmed;
    });
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

function compareOutput(actualRaw, expectedRaw, flexibleSpaces = false) {
  const actualLines = normalizeText(actualRaw, flexibleSpaces);
  const expectedLines = normalizeText(expectedRaw, flexibleSpaces);
  const maxLen = Math.max(actualLines.length, expectedLines.length);

  if (expectedLines.length === 0) {
    return {
      hasExpected: false,
      exactMatch: true,
      matchPct: 100,
      matchedLines: actualLines.length,
      totalLines: actualLines.length,
      diffs: [],
    };
  }

  let matchedLines = 0;
  const diffs = [];
  for (let i = 0; i < maxLen; i++) {
    const a = actualLines[i] !== undefined ? actualLines[i] : null;
    const e = expectedLines[i] !== undefined ? expectedLines[i] : null;
    const same = a === e;
    if (same) {
      matchedLines++;
    } else if (diffs.length < 15) {
      diffs.push({ line: i + 1, expected: e, actual: a });
    }
  }

  const totalLines = expectedLines.length;
  const penaltyExtra = Math.max(0, actualLines.length - expectedLines.length);
  const rawRatio = maxLen === 0 ? 1 : matchedLines / (totalLines + penaltyExtra * 0.5);
  const matchPct = Math.max(0, Math.min(100, Math.round(rawRatio * 100)));

  return {
    hasExpected: true,
    exactMatch: matchedLines === totalLines && actualLines.length === expectedLines.length,
    matchPct,
    matchedLines,
    totalLines,
    diffs,
  };
}

function evaluateChecks(checks, userFilesText) {
  if (!Array.isArray(checks) || checks.length === 0) {
    return { results: [], scoreOutOf20: 20 };
  }
  let totalWeight = 0;
  let earnedWeight = 0;
  const results = [];

  for (const check of checks) {
    const weight = Number(check.weight) || 1;
    totalWeight += weight;
    let passed = false;
    try {
      const re = new RegExp(check.regex, check.flags || 'm');
      const matched = re.test(userFilesText);
      passed = check.mustMatch === false ? !matched : matched;
    } catch {
      passed = false;
    }
    if (passed) earnedWeight += weight;
    results.push({
      id: check.id || check.label,
      label: check.label,
      passed,
      tip: check.tip || '',
    });
  }

  const scoreOutOf20 = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 20) : 20;
  return { results, scoreOutOf20 };
}

function letterGrade(score) {
  if (score >= 95) return 'S';
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  return 'D';
}

function safeFileName(name) {
  const base = path.basename(String(name || ''));
  if (!base || base === '.' || base === '..' || !/^[A-Za-z0-9_.\-]+$/.test(base)) {
    throw new Error(`Invalid file name: ${name}`);
  }
  return base;
}

function runCommand(cmd, args, { cwd, timeout = 10000, stdin = '' } = {}) {
  return new Promise((resolve) => {
    let stdout = '';
    let stderr = '';
    let timedOut = false;
    let finished = false;

    const child = spawn(cmd, args, { cwd, windowsHide: true });

    const timer = setTimeout(() => {
      if (!finished) {
        timedOut = true;
        try {
          child.kill('SIGKILL');
        } catch {
          try { child.kill(); } catch {}
        }
      }
    }, timeout);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < 150000) stdout += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 150000) stderr += chunk.toString('utf8');
    });

    child.on('error', (err) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({ code: -1, stdout, stderr: err.message, timedOut });
    });

    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      resolve({ code: code ?? -1, stdout, stderr, timedOut });
    });

    if (stdin && child.stdin) {
      child.stdin.on('error', () => {});
      child.stdin.write(String(stdin).replace(/\r\n/g, '\n'));
      if (!String(stdin).endsWith('\n')) child.stdin.write('\n');
      child.stdin.end();
    } else if (child.stdin) {
      child.stdin.end();
    }
  });
}

async function handleRunJava(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    sendJson(res, 400, { error: err.message });
    return;
  }

  const files = body.files || {};
  const userFileNames = Array.isArray(body.userFileNames)
    ? body.userFileNames.map((n) => safeFileName(n))
    : Object.keys(files).map((n) => safeFileName(n));
  const supportFiles = body.supportFiles || {};
  const mainClass = String(body.mainClass || '').trim();
  const stdin = body.stdin != null ? String(body.stdin) : '';
  const expectedOutput = body.expectedOutput != null ? String(body.expectedOutput) : '';
  const flexibleSpaces = Boolean(body.flexibleSpaces);
  const checks = Array.isArray(body.checks) ? body.checks : [];

  if (!mainClass || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(mainClass)) {
    sendJson(res, 400, { error: 'Invalid mainClass name' });
    return;
  }

  const javaEntries = Object.entries(files);
  if (javaEntries.length === 0) {
    sendJson(res, 400, { error: 'No Java files supplied' });
    return;
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'javaquest-'));
  try {
    // Write support files (e.g. rainfall.txt)
    for (const [name, content] of Object.entries(supportFiles)) {
      const safe = safeFileName(name);
      fs.writeFileSync(path.join(tmpDir, safe), String(content), 'utf8');
    }

    // Write Java files
    const javaFileNames = [];
    const userSourceParts = [];
    for (const [name, content] of javaEntries) {
      const safe = safeFileName(name);
      if (!safe.endsWith('.java')) continue;
      fs.writeFileSync(path.join(tmpDir, safe), String(content), 'utf8');
      javaFileNames.push(safe);
      if (userFileNames.includes(safe)) {
        userSourceParts.push(String(content));
      }
    }

    const userFilesText = userSourceParts.join('\n\n');
    const checkEval = evaluateChecks(checks, userFilesText);

    // Compile
    const compileStart = Date.now();
    const compileRes = await runCommand(
      'javac',
      ['-J-XX:TieredStopAtLevel=1', '-J-Xms32m', '-J-Xmx160m', '-encoding', 'UTF-8', '-Xlint:none', ...javaFileNames],
      { cwd: tmpDir, timeout: 30000 }
    );
    const compileMs = Date.now() - compileStart;

    if (compileRes.code !== 0 || compileRes.timedOut) {
      const friendlyHints = compileRes.timedOut
        ? [{ title: 'Compiler timed out', tip: 'Compilation took too long. Check for unusually huge expressions or try running again.' }]
        : translateJavacErrors(compileRes.stderr);

      const codeScore = Math.min(20, Math.round(checkEval.scoreOutOf20 * 0.5));
      sendJson(res, 200, {
        compiled: false,
        ran: false,
        timedOut: compileRes.timedOut,
        compileMs,
        runMs: 0,
        compileError: (compileRes.stderr || compileRes.stdout || 'Compilation failed').trim(),
        stdout: '',
        stderr: '',
        friendlyHints,
        comparison: {
          hasExpected: expectedOutput.trim().length > 0,
          exactMatch: false,
          matchPct: 0,
          matchedLines: 0,
          totalLines: normalizeText(expectedOutput, flexibleSpaces).length,
          diffs: [],
        },
        checks: checkEval.results,
        rating: {
          total: codeScore,
          grade: letterGrade(codeScore),
          breakdown: {
            compilation: 0,
            output: 0,
            structure: codeScore,
            cleanExecution: 0,
          },
        },
      });
      return;
    }

    // Run
    const runStart = Date.now();
    const runRes = await runCommand(
      'java',
      ['-XX:TieredStopAtLevel=1', '-Xms16m', '-Xmx128m', '-Dfile.encoding=UTF-8', '-cp', tmpDir, mainClass],
      { cwd: tmpDir, timeout: 10000, stdin }
    );
    const runMs = Date.now() - runStart;

    const comparison = compareOutput(runRes.stdout, expectedOutput, flexibleSpaces);
    const hasRuntimeErr = runRes.code !== 0 || runRes.timedOut || runRes.stderr.trim().length > 0;
    const friendlyHints = hasRuntimeErr ? translateRuntimeError(runRes.stderr, runRes.timedOut) : [];

    // Compute 4-part rating (0-100)
    const compilationScore = 25;
    const outputScore = comparison.hasExpected
      ? Math.round((comparison.matchPct / 100) * 45)
      : (hasRuntimeErr ? 0 : 45);
    const structureScore = checkEval.scoreOutOf20;
    const cleanExecutionScore = runRes.timedOut ? 0 : runRes.code === 0 ? (runRes.stderr.trim() ? 6 : 10) : 2;
    const total = Math.max(0, Math.min(100, compilationScore + outputScore + structureScore + cleanExecutionScore));

    sendJson(res, 200, {
      compiled: true,
      ran: true,
      timedOut: runRes.timedOut,
      exitCode: runRes.code,
      compileMs,
      runMs,
      compileError: '',
      stdout: runRes.stdout,
      stderr: runRes.stderr,
      friendlyHints,
      comparison,
      checks: checkEval.results,
      rating: {
        total,
        grade: letterGrade(total),
        breakdown: {
          compilation: compilationScore,
          output: outputScore,
          structure: structureScore,
          cleanExecution: cleanExecutionScore,
        },
      },
    });
  } catch (err) {
    sendJson(res, 500, { error: err.message || 'Internal execution error' });
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {}
  }
}

function serveStatic(req, res) {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const safeRel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, safeRel);

  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && urlPath === '/api/health') {
    const javaVersion = await getJavaVersion();
    sendJson(res, 200, { ok: javaVersion !== 'unavailable', javaVersion, port: PORT });
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/run-java') {
    await handleRunJava(req, res);
    return;
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    serveStatic(req, res);
    return;
  }

  res.writeHead(405);
  res.end('Method Not Allowed');
});

const HOST = process.env.HOST || '0.0.0.0';
server.listen(PORT, HOST, () => {
  console.log(`JavaQuest: Zero to Viva 3 Academy running at http://localhost:${PORT}`);
});
