(function () {
  const STORAGE_KEY = 'javaquest_v1_state';
  const RANKS = [
    { lv: 1, min: 0, title: 'Zero-to-Hero' },
    { lv: 2, min: 200, title: 'Syntax Scout' },
    { lv: 3, min: 500, title: 'Loop Ninja' },
    { lv: 4, min: 900, title: 'Array Architect' },
    { lv: 5, min: 1400, title: 'OOP Apprentice' },
    { lv: 6, min: 2000, title: 'Exception Shield' },
    { lv: 7, min: 2800, title: 'Viva 3 Grandmaster' },
  ];

  const defaultState = {
    xp: 0,
    streak: 0,
    hearts: 5,
    currentSessionId: 1,
    currentTab: 'learn',
    currentBossId: 'q1',
    codeMode: 'scaffold', // 'scaffold' | 'blank'
    codeRatings: {},       // sessionId or bossId -> number
    understandingRatings: {}, // sessionId -> number
    gameCleared: {},       // sessionId -> true
    bossCleared: {},       // q1..q6 -> true
    savedCode: {},         // `${key}:${fileName}` -> string
    vivaNotes: {},         // sessionId -> string
  };

  let state = loadState();
  let gameState = null;
  let activeFileTab = null;
  let lastRunResult = null;
  let hintsShown = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function sfx(name, arg) {
    if (window.SoundFX && typeof window.SoundFX[name] === 'function') {
      window.SoundFX[name](arg);
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function getRank(xp) {
    let cur = RANKS[0];
    let next = RANKS[1] || null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].min) {
        cur = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((xp - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { ...cur, next, pct };
  }

  function awardXP(amount, label) {
    const before = getRank(state.xp).lv;
    state.xp += amount;
    const after = getRank(state.xp).lv;
    saveState();
    updateHud();
    if (after > before) {
      sfx('levelUp');
      showToast(`🎉 LEVEL UP! Lv.${after} ${getRank(state.xp).title} (+${amount} XP)`);
    } else {
      sfx('xp');
      if (label) showToast(`+${amount} XP — ${label}`);
    }
  }

  function getSession(id) {
    return window.CURRICULUM.find((s) => s.id === id) || window.CURRICULUM[0];
  }

  function getActiveLab(session) {
    if (session.isBossArena && Array.isArray(session.bosses)) {
      return session.bosses.find((b) => b.id === state.currentBossId) || session.bosses[0];
    }
    return session.codingLab;
  }

  function getCodeKey(session, lab) {
    return session.isBossArena ? `boss_${lab.id}` : `s_${session.id}`;
  }

  function getBossClearedCount() {
    return Object.keys(state.bossCleared).filter((k) => state.bossCleared[k]).length;
  }

  function computeReadiness() {
    const sessions = window.CURRICULUM;
    let totalPts = 0;
    const maxPts = sessions.length * 100;
    for (const s of sessions) {
      let sp = 0;
      if (state.gameCleared[s.id]) sp += 25;
      const cr = s.isBossArena
        ? Math.round((getBossClearedCount() / (s.bosses ? s.bosses.length : 6)) * 50)
        : Math.round(((state.codeRatings[`s_${s.id}`] || 0) / 100) * 50);
      const ur = Math.round(((state.understandingRatings[s.id] || 0) / 100) * 25);
      sp += cr + ur;
      totalPts += Math.min(100, sp);
    }
    return Math.round((totalPts / maxPts) * 100);
  }

  function updateHud() {
    const rank = getRank(state.xp);
    document.getElementById('rank-label').textContent = `Lv.${rank.lv} ${rank.title}`;
    document.getElementById('xp-label').textContent = `${state.xp} XP`;
    document.getElementById('xp-fill').style.width = `${rank.pct}%`;
    document.getElementById('streak-val').textContent = state.streak;
    document.getElementById('hearts-val').textContent = state.hearts;
    const bc = getBossClearedCount();
    document.getElementById('boss-hud').textContent = `${bc}/6`;
    document.getElementById('boss-mini').textContent = `Boss Arena: ${bc} / 6 cleared`;
    const r = computeReadiness();
    document.getElementById('readiness-pct').textContent = `${r}%`;
    document.getElementById('readiness-fill').style.width = `${r}%`;
  }

  function renderSidebar() {
    const list = document.getElementById('session-list');
    list.innerHTML = window.CURRICULUM.map((s) => {
      const codeScore = s.isBossArena
        ? `${getBossClearedCount()}/6`
        : (state.codeRatings[`s_${s.id}`] != null ? `${state.codeRatings[`s_${s.id}`]}` : '—');
      const undScore = state.understandingRatings[s.id] != null ? `${state.understandingRatings[s.id]}` : '—';
      const codeOk = s.isBossArena ? getBossClearedCount() === 6 : (state.codeRatings[`s_${s.id}`] || 0) >= 85;
      const undOk = (state.understandingRatings[s.id] || 0) >= 75;
      return `
        <button class="session-item ${s.id === state.currentSessionId ? 'active' : ''} ${s.isBossArena ? 'boss' : ''}" data-sid="${s.id}">
          <span class="s-icon">${s.icon}</span>
          <div class="s-meta">
            <div class="s-title">
              <span>${s.isBossArena ? 'VIVA 3 ARENA' : 'S' + s.id + ': ' + esc(s.shortTitle)}</span>
              ${state.gameCleared[s.id] ? '<span class="ok">🎮</span>' : ''}
            </div>
            <div class="s-sub">${esc(s.lectureFile)}</div>
            <div class="s-badges">
              <span class="badge-pill ${codeOk ? 'ok' : s.isBossArena ? 'warn' : ''}">Code: ${codeScore}</span>
              <span class="badge-pill ${undOk ? 'ok' : ''}">Viva: ${undScore}</span>
            </div>
          </div>
        </button>`;
    }).join('');

    list.querySelectorAll('.session-item').forEach((btn) => {
      btn.onclick = () => {
        stopGameTimer();
        state.currentSessionId = Number(btn.dataset.sid);
        activeFileTab = null;
        lastRunResult = null;
        hintsShown = 0;
        gameState = null;
        saveState();
        sfx('click');
        renderSidebar();
        renderWorkspace();
      };
    });
  }

  let gameTimer = null;
  function stopGameTimer() {
    if (gameTimer) {
      clearInterval(gameTimer);
      gameTimer = null;
    }
  }

  function renderWorkspace() {
    stopGameTimer();
    const session = getSession(state.currentSessionId);
    const lab = getActiveLab(session);
    const codeKey = getCodeKey(session, lab);
    const codeRating = state.codeRatings[codeKey];
    const undRating = state.understandingRatings[session.id];

    const ws = document.getElementById('workspace');
    ws.innerHTML = `
      <div class="session-banner">
        <div>
          <h2>${session.icon} ${esc(session.title)}</h2>
          <div class="lecture-tag">Source: ${esc(session.lectureFile)}${session.fsktmUrl ? ` • <a class="fsktm-link" href="${esc(session.fsktmUrl)}" target="_blank" rel="noopener noreferrer">FSKTM Coders Notes ↗</a>` : ''}</div>
        </div>
        <div class="rating-chips">
          <div class="rating-chip">Code Rating<strong>${codeRating != null ? codeRating + '/100' : '—'}</strong></div>
          <div class="rating-chip">Understanding<strong>${undRating != null ? undRating + '/100' : '—'}</strong></div>
        </div>
      </div>

      <div class="ws-tabs">
        <button class="ws-tab ${state.currentTab === 'learn' ? 'active' : ''}" data-tab="learn">1. Visual &amp; Inside Java</button>
        <button class="ws-tab ${state.currentTab === 'game' ? 'active' : ''}" data-tab="game">2. Focus Game 🎮</button>
        <button class="ws-tab ${state.currentTab === 'code' ? 'active' : ''}" data-tab="code">3. Code Lab 💻${session.isBossArena ? ' (6 Bosses)' : ''}</button>
        <button class="ws-tab ${state.currentTab === 'viva' ? 'active' : ''}" data-tab="viva">4. Viva Check 🎤</button>
      </div>

      <div id="tab-body"></div>
    `;

    ws.querySelectorAll('.ws-tab').forEach((btn) => {
      btn.onclick = () => {
        state.currentTab = btn.dataset.tab;
        saveState();
        sfx('click');
        renderWorkspace();
      };
    });

    const body = document.getElementById('tab-body');
    if (state.currentTab === 'learn') renderLearnTab(body, session);
    else if (state.currentTab === 'game') renderGameTab(body, session);
    else if (state.currentTab === 'code') renderCodeTab(body, session);
    else renderVivaTab(body, session);
  }

  function renderLearnTab(container, session) {
    const fsktmCard = (session.fsktmHighlights && session.fsktmHighlights.length) ? `
      <div class="card fsktm-box">
        <div class="fsktm-head">
          <span class="fsktm-badge">FSKTM Coders WIX1002 Extra Notes</span>
          ${session.fsktmUrl ? `<a class="fsktm-link" href="${esc(session.fsktmUrl)}" target="_blank" rel="noopener noreferrer">Open on fsktmcoders.github.io/wix1002 ↗</a>` : ''}
        </div>
        <ul>${session.fsktmHighlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </div>` : '';

    container.innerHTML = `
      <div id="viz-mount"></div>
      ${fsktmCard}
      ${session.lessonCards.map((c) => `
        <div class="card">
          <h3>${esc(c.title)}</h3>
          <div>${c.body}</div>
          ${c.code ? `<pre class="lesson-code">${esc(c.code)}</pre>` : ''}
        </div>
      `).join('')}
      <div style="display:flex;justify-content:flex-end;margin-top:8px">
        <button class="viz-btn" id="next-to-game">Next: Play Focus Game 🎮 →</button>
      </div>
    `;

    window.Visualizers.render(container.querySelector('#viz-mount'), session.visualizerId);
    container.querySelector('#next-to-game').onclick = () => {
      state.currentTab = 'game';
      saveState();
      sfx('click');
      renderWorkspace();
    };
  }

  function renderGameTab(container, session) {
    const mg = session.miniGame;
    if (!gameState || gameState.sessionId !== session.id) {
      gameState = {
        sessionId: session.id,
        idx: 0,
        score: 0,
        combo: 0,
        answered: false,
        picked: -1,
        finished: false,
        timeLeft: mg.timePerQ || 20,
      };
    }

    const draw = () => {
      stopGameTimer();
      if (gameState.finished) {
        const pct = Math.round((gameState.score / mg.questions.length) * 100);
        container.innerHTML = `
          <div class="game-shell" style="text-align:center">
            <h2>🎮 Focus Game Complete!</h2>
            <p style="margin:8px 0;font-size:1.1rem">Score: <strong class="ok">${gameState.score} / ${mg.questions.length} (${pct}%)</strong></p>
            <p class="muted" style="margin-bottom:14px">${pct >= 75 ? 'Sharp focus! Ready to write real Java code!' : 'Nice warm-up — replay anytime or dive into the Code Lab!'}</p>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
              <button class="viz-btn ghost" id="gm-replay">Replay ↺</button>
              <button class="viz-btn" id="gm-to-code">Open Code Lab 💻 →</button>
            </div>
          </div>`;
        container.querySelector('#gm-replay').onclick = () => { gameState = null; sfx('click'); renderGameTab(container, session); };
        container.querySelector('#gm-to-code').onclick = () => { state.currentTab = 'code'; saveState(); sfx('click'); renderWorkspace(); };
        return;
      }

      const q = mg.questions[gameState.idx];
      container.innerHTML = `
        <div class="game-shell">
          <div class="game-hud">
            <span class="hud-pill">⚡ ${esc(mg.type)}</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="hud-pill">Q ${gameState.idx + 1}/${mg.questions.length}</span>
              <span class="hud-pill">Combo ×${gameState.combo}</span>
              <span class="hud-pill" id="gm-timer">⏱ ${gameState.timeLeft}s</span>
            </div>
          </div>
          <div class="game-prompt">${esc(q.prompt)}</div>
          <div class="game-options">
            ${q.options.map((opt, i) => {
              let cls = '';
              if (gameState.answered) {
                if (i === q.answer) cls = 'right';
                else if (i === gameState.picked) cls = 'wrong';
              }
              return `<button class="opt-btn ${cls}" data-opt="${i}" ${gameState.answered ? 'disabled' : ''}>${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${gameState.answered ? `
            <div class="game-feedback">
              <strong class="${gameState.picked === q.answer ? 'ok' : 'warn'}">${gameState.picked === q.answer ? '✓ Nailed it!' : '✕ Not quite!'}</strong>
              <span style="margin-left:8px">${esc(q.explain)}</span>
              <div style="margin-top:10px;text-align:right">
                <button class="viz-btn" id="gm-next">${gameState.idx + 1 < mg.questions.length ? 'Next Question →' : 'Finish Game 🏆'}</button>
              </div>
            </div>` : ''}
        </div>`;

      if (!gameState.answered) {
        gameTimer = setInterval(() => {
          gameState.timeLeft--;
          const tEl = document.getElementById('gm-timer');
          if (tEl) tEl.textContent = `⏱ ${Math.max(0, gameState.timeLeft)}s`;
          if (gameState.timeLeft <= 0) {
            stopGameTimer();
            gameState.answered = true;
            gameState.picked = -1;
            gameState.combo = 0;
            state.streak = 0;
            sfx('wrong');
            saveState();
            updateHud();
            draw();
          }
        }, 1000);
      }

      container.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          stopGameTimer();
          const idx = Number(btn.dataset.opt);
          gameState.answered = true;
          gameState.picked = idx;
          if (idx === q.answer) {
            gameState.score++;
            gameState.combo++;
            state.streak++;
            sfx('correct', gameState.combo);
          } else {
            gameState.combo = 0;
            state.streak = 0;
            state.hearts = Math.max(1, state.hearts - 1);
            sfx('wrong');
          }
          saveState();
          updateHud();
          draw();
        };
      });

      const nextBtn = container.querySelector('#gm-next');
      if (nextBtn) {
        nextBtn.onclick = () => {
          gameState.idx++;
          if (gameState.idx >= mg.questions.length) {
            gameState.finished = true;
            if (!state.gameCleared[session.id] && gameState.score >= Math.ceil(mg.questions.length * 0.6)) {
              state.gameCleared[session.id] = true;
              state.hearts = 5;
              awardXP(40, `${session.shortTitle} Focus Game cleared`);
              renderSidebar();
            } else {
              sfx('xp');
            }
          } else {
            gameState.answered = false;
            gameState.picked = -1;
            gameState.timeLeft = mg.timePerQ || 20;
          }
          draw();
        };
      }
    };

    draw();
  }

  function getFileContent(codeKey, fileObj) {
    const key = `${codeKey}:${fileObj.name}`;
    if (state.savedCode[key] != null) return state.savedCode[key];
    return state.codeMode === 'blank' ? (fileObj.blank || fileObj.scaffold) : fileObj.scaffold;
  }

  function renderCodeTab(container, session) {
    const lab = getActiveLab(session);
    const codeKey = getCodeKey(session, lab);
    const harnessEntries = Object.entries(lab.harnessFiles || {});
    const allTabs = [
      ...lab.userFiles.map((f) => ({ name: f.name, readonly: false, fileObj: f })),
      ...harnessEntries.map(([name, content]) => ({ name, readonly: true, content })),
    ];
    if (!activeFileTab || !allTabs.some((t) => t.name === activeFileTab)) {
      activeFileTab = allTabs[0].name;
    }

    const activeMeta = allTabs.find((t) => t.name === activeFileTab);
    const activeText = activeMeta.readonly ? activeMeta.content : getFileContent(codeKey, activeMeta.fileObj);
    const lineCount = activeText.split('\n').length;
    const nums = Array.from({ length: Math.max(lineCount, 12) }, (_, i) => i + 1).join('\n');

    container.innerHTML = `
      ${session.isBossArena ? `
        <div class="boss-tabs">
          ${session.bosses.map((b) => `
            <button class="boss-tab ${b.id === state.currentBossId ? 'active' : ''} ${state.bossCleared[b.id] ? 'cleared' : ''}" data-bid="${b.id}">
              ${state.bossCleared[b.id] ? '👑 ' : '⚔️ '}${esc(b.label)}
            </button>
          `).join('')}
        </div>` : ''}

      <div class="lab-prompt">
        <strong>${esc(lab.title)}</strong>
        <p style="margin-top:4px">${lab.prompt}</p>
        ${lab.supportFiles ? `<p class="muted" style="margin-top:5px;font-size:0.78rem">Pre-loaded data files: ${Object.keys(lab.supportFiles).map((f) => `<code>${esc(f)}</code>`).join(', ')}</p>` : ''}
      </div>

      <div class="lab-toolbar">
        <div class="file-tabs">
          ${allTabs.map((t) => `
            <button class="file-tab ${t.name === activeFileTab ? 'active' : ''} ${t.readonly ? 'readonly' : ''}" data-fn="${esc(t.name)}">
              ${t.readonly ? '🔒 ' : '✏️ '}${esc(t.name)}
            </button>
          `).join('')}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="viz-btn ghost" id="btn-mode">${state.codeMode === 'scaffold' ? 'Mode: Guided Scaffold' : 'Mode: From Zero (Blank)'}</button>
          <button class="viz-btn ghost" id="btn-reset-code">Reset File</button>
        </div>
      </div>

      <div class="editor-frame">
        <div class="line-nums" id="line-nums">${nums}</div>
        <textarea class="code-input" id="code-editor" spellcheck="false" ${activeMeta.readonly ? 'readonly' : ''}>${esc(activeText)}</textarea>
      </div>

      <div class="lab-actions">
        <button class="run-btn" id="btn-run">▶ Compile &amp; Run Java</button>
        <button class="viz-btn ghost" id="btn-hint">💡 Hint (${hintsShown}/${(lab.hints || []).length})</button>
      </div>

      ${hintsShown > 0 && lab.hints ? `
        <div class="hint-box">
          ${lab.hints.slice(0, hintsShown).map((h, i) => `<div><strong>Hint ${i + 1}:</strong> ${esc(h)}</div>`).join('')}
        </div>` : ''}

      <div id="result-mount"></div>
    `;

    const editor = container.querySelector('#code-editor');
    const lineNums = container.querySelector('#line-nums');

    if (!activeMeta.readonly) {
      editor.addEventListener('input', () => {
        state.savedCode[`${codeKey}:${activeMeta.name}`] = editor.value;
        saveState();
        const cnt = editor.value.split('\n').length;
        lineNums.textContent = Array.from({ length: Math.max(cnt, 12) }, (_, i) => i + 1).join('\n');
      });
      editor.addEventListener('scroll', () => { lineNums.scrollTop = editor.scrollTop; });
      editor.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = editor.selectionStart;
          const end = editor.selectionEnd;
          editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
          editor.selectionStart = editor.selectionEnd = start + 4;
          state.savedCode[`${codeKey}:${activeMeta.name}`] = editor.value;
          saveState();
        }
      });
    }

    container.querySelectorAll('.boss-tab').forEach((btn) => {
      btn.onclick = () => {
        state.currentBossId = btn.dataset.bid;
        activeFileTab = null;
        lastRunResult = null;
        hintsShown = 0;
        saveState();
        sfx('click');
        renderWorkspace();
      };
    });

    container.querySelectorAll('.file-tab').forEach((btn) => {
      btn.onclick = () => {
        activeFileTab = btn.dataset.fn;
        sfx('click');
        renderCodeTab(container, session);
      };
    });

    container.querySelector('#btn-mode').onclick = () => {
      state.codeMode = state.codeMode === 'scaffold' ? 'blank' : 'scaffold';
      lab.userFiles.forEach((f) => { delete state.savedCode[`${codeKey}:${f.name}`]; });
      saveState();
      sfx('click');
      renderCodeTab(container, session);
    };

    container.querySelector('#btn-reset-code').onclick = () => {
      if (activeMeta.readonly) return;
      delete state.savedCode[`${codeKey}:${activeMeta.name}`];
      saveState();
      sfx('click');
      renderCodeTab(container, session);
    };

    container.querySelector('#btn-hint').onclick = () => {
      if (lab.hints && hintsShown < lab.hints.length) {
        hintsShown++;
        sfx('xp');
        renderCodeTab(container, session);
      }
    };

    container.querySelector('#btn-run').onclick = async () => {
      const btn = container.querySelector('#btn-run');
      btn.disabled = true;
      btn.textContent = '⏳ Compiling with javac…';
      sfx('zap');

      const filesPayload = {};
      const userFileNames = [];
      for (const f of lab.userFiles) {
        filesPayload[f.name] = getFileContent(codeKey, f);
        userFileNames.push(f.name);
      }
      for (const [hName, hContent] of Object.entries(lab.harnessFiles || {})) {
        filesPayload[hName] = hContent;
      }

      try {
        const res = await fetch('/api/run-java', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mainClass: lab.mainClass,
            files: filesPayload,
            userFileNames,
            supportFiles: lab.supportFiles || {},
            stdin: lab.stdin || '',
            expectedOutput: lab.expectedOutput || '',
            flexibleSpaces: Boolean(lab.flexibleSpaces),
            checks: lab.checks || [],
          }),
        });
        const data = await res.json();
        lastRunResult = data;

        const prevBest = state.codeRatings[codeKey] || 0;
        const score = data.rating ? data.rating.total : 0;
        if (score > prevBest) state.codeRatings[codeKey] = score;

        if (data.compiled && data.comparison && data.comparison.exactMatch && score >= 90) {
          if (session.isBossArena && !state.bossCleared[lab.id]) {
            state.bossCleared[lab.id] = true;
            sfx('bossClear');
            awardXP(120, `BOSS CLEARED: ${lab.label}!`);
          } else if (!session.isBossArena && prevBest < 90) {
            sfx('correct', 3);
            awardXP(session.xpReward || 100, `${session.shortTitle} Code Lab mastered!`);
          } else {
            sfx('correct', 1);
          }
          state.streak++;
        } else {
          sfx('wrong');
        }

        saveState();
        updateHud();
        renderSidebar();
        const resultMount = container.querySelector('#result-mount');
        renderRunResult(resultMount, data);
        if (resultMount) resultMount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (err) {
        container.querySelector('#result-mount').innerHTML = `
          <div class="result-panel"><div class="console-box err">Could not reach local Java server: ${esc(err.message)}</div></div>`;
      } finally {
        btn.disabled = false;
        btn.textContent = '▶ Compile & Run Java';
      }
    };

    if (lastRunResult) {
      renderRunResult(container.querySelector('#result-mount'), lastRunResult);
    }
  }

  function renderRunResult(mount, data) {
    if (!mount || !data) return;
    const r = data.rating || { total: 0, grade: 'D', breakdown: {} };
    const bd = r.breakdown || {};
    const comp = data.comparison || {};
    mount.innerHTML = `
      <div class="result-panel">
        <div class="score-hero">
          <div class="grade-badge">
            <div class="grade-letter grade-${r.grade}">${r.grade}</div>
            <div>
              <div style="font-size:1.1rem;font-weight:800">Code Rating: ${r.total}/100</div>
              <div class="muted" style="font-size:0.76rem">
                ${data.compiled ? `Compiled in ${data.compileMs}ms • Ran in ${data.runMs}ms` : 'Compilation failed — fix the hints below!'}
              </div>
            </div>
          </div>
          <span class="badge-pill ${comp.exactMatch && data.compiled ? 'ok' : 'warn'}" style="font-size:0.8rem;padding:5px 12px">
            ${!data.compiled ? 'Compile Error' : comp.exactMatch ? '✓ Exact Sample Output Match!' : `Output Match: ${comp.matchPct}% (${comp.matchedLines}/${comp.totalLines} lines)`}
          </span>
        </div>

        <div class="breakdown-grid">
          <div class="bd-item">Compilation<strong>${bd.compilation ?? 0}/25</strong></div>
          <div class="bd-item">Output Accuracy<strong>${bd.output ?? 0}/45</strong></div>
          <div class="bd-item">Structure &amp; Style<strong>${bd.structure ?? 0}/20</strong></div>
          <div class="bd-item">Clean Execution<strong>${bd.cleanExecution ?? 0}/10</strong></div>
        </div>

        ${(data.friendlyHints || []).length ? `
          <div class="hint-box" style="margin-bottom:10px">
            <strong>Beginner Error Translator:</strong>
            ${data.friendlyHints.map((h) => `<div style="margin-top:4px">• <strong>${esc(h.title)}:</strong> ${esc(h.tip)}</div>`).join('')}
          </div>` : ''}

        ${!data.compiled ? `<div class="console-box err">${esc(data.compileError)}</div>` : `
          <div style="font-size:0.76rem;color:#94a3b8;margin-bottom:4px">Console Output (stdout):</div>
          <div class="console-box">${esc(data.stdout || '(no output)')}</div>
          ${data.stderr ? `<div style="font-size:0.76rem;color:#fca5a5;margin:8px 0 4px">Runtime Error (stderr):</div><div class="console-box err">${esc(data.stderr)}</div>` : ''}
        `}

        ${(data.checks || []).length ? `
          <div class="checks-list">
            ${data.checks.map((c) => `<span class="badge-pill ${c.passed ? 'ok' : 'warn'}" title="${esc(c.tip)}">${c.passed ? '✓' : '✕'} ${esc(c.label)}</span>`).join('')}
          </div>` : ''}

        ${comp.diffs && comp.diffs.length ? `
          <table class="diff-table">
            <thead><tr><th>Line</th><th>Expected Output</th><th>Your Output</th></tr></thead>
            <tbody>
              ${comp.diffs.map((d) => `<tr><td>${d.line}</td><td class="exp">${esc(d.expected ?? '(end)')}</td><td class="act">${esc(d.actual ?? '(missing)')}</td></tr>`).join('')}
            </tbody>
          </table>` : ''}
      </div>`;
  }

  function renderVivaTab(container, session) {
    const qs = session.understandingCheck || [];
    const savedNote = state.vivaNotes[session.id] || '';
    container.innerHTML = `
      <div class="card">
        <h3>🎤 Viva Understanding Check (${qs.length} questions)</h3>
        <p class="muted" style="margin-bottom:12px">Answer every question and write your short viva defense explanation to earn your Understanding Rating (0–100).</p>
        <div id="viva-qs">
          ${qs.map((item, qi) => `
            <div class="viva-q">
              <p>${qi + 1}. ${esc(item.q)}</p>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${item.options.map((opt, oi) => `
                  <label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;font-size:0.86rem">
                    <input type="radio" name="vq-${qi}" value="${oi}">
                    <span>${esc(opt)}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="viva-q" style="margin-top:12px">
          <p>🗣️ Viva Defense Prompt:</p>
          <div class="muted" style="font-size:0.85rem;margin-bottom:4px">${esc(session.vivaPrompt)}</div>
          <textarea class="viva-textarea" id="viva-note" placeholder="Type how you would explain this to Dr. during your viva…">${esc(savedNote)}</textarea>
        </div>

        <button class="viz-btn" id="btn-grade-viva">Rate My Understanding ⭐</button>
        <div id="viva-result" style="margin-top:12px"></div>
      </div>`;

    container.querySelector('#viva-note').addEventListener('input', (e) => {
      state.vivaNotes[session.id] = e.target.value;
      saveState();
    });

    container.querySelector('#btn-grade-viva').onclick = () => {
      let correct = 0;
      qs.forEach((item, qi) => {
        const picked = container.querySelector(`input[name="vq-${qi}"]:checked`);
        if (picked && Number(picked.value) === item.answer) correct++;
      });
      const noteLen = (container.querySelector('#viva-note').value || '').trim().length;
      const quizPart = qs.length ? Math.round((correct / qs.length) * 75) : 75;
      const explainPart = noteLen >= 40 ? 25 : noteLen >= 15 ? 15 : 0;
      const total = Math.min(100, quizPart + explainPart);

      const prev = state.understandingRatings[session.id] || 0;
      if (total > prev) state.understandingRatings[session.id] = total;
      saveState();

      if (total >= 80 && prev < 80) {
        awardXP(60, `Viva Understanding ${total}/100!`);
      } else if (total >= 60) {
        sfx('correct', 1);
      } else {
        sfx('wrong');
      }

      updateHud();
      renderSidebar();
      container.querySelector('#viva-result').innerHTML = `
        <div class="viz-detail" style="border-left:4px solid ${total >= 75 ? '#10b981' : '#f59e0b'}">
          <strong>Understanding Rating: ${total}/100</strong> (${correct}/${qs.length} quiz correct + ${explainPart}/25 viva defense note)
          ${explainPart < 25 ? '<div class="muted" style="margin-top:4px">Tip: Write at least 40 characters explaining your logic in plain English to unlock the full 25/25 defense bonus!</div>' : ''}
        </div>`;
    };
  }

  async function init() {
    // Sound buttons
    const btnMute = document.getElementById('btn-mute');
    const btnMusic = document.getElementById('btn-music');
    const syncSoundButtons = () => {
      btnMute.textContent = window.SoundFX.isMuted ? '🔇 SFX: Off' : '🔊 SFX: On';
      btnMute.classList.toggle('active', !window.SoundFX.isMuted);
      btnMusic.textContent = window.SoundFX.isMusicOn ? '🎵 Beat: On' : '🎵 Beat: Off';
      btnMusic.classList.toggle('active', window.SoundFX.isMusicOn);
    };
    btnMute.onclick = () => { window.SoundFX.toggleMute(); syncSoundButtons(); };
    btnMusic.onclick = () => { window.SoundFX.toggleFocusMusic(); syncSoundButtons(); };
    syncSoundButtons();

    updateHud();
    renderSidebar();
    renderWorkspace();

    try {
      const res = await fetch('/api/health');
      const h = await res.json();
      document.getElementById('java-status').textContent = h.ok
        ? `WIX1002 FOP • Live ${h.javaVersion} Ready`
        : 'WIX1002 FOP • javac unavailable';
    } catch {
      document.getElementById('java-status').textContent = 'WIX1002 FOP • Offline mode';
    }
  }

  init();
})();
