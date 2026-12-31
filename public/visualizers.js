// Interactive Visualizers for JavaQuest (Sessions 1–12)
(function () {
  function sfx(name) {
    if (window.SoundFX && typeof window.SoundFX[name] === 'function') {
      window.SoundFX[name]();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const VISUALIZERS = {
    'jvm-pipeline': (container) => {
      const stages = [
        {
          badge: '1. YOU WRITE',
          title: 'Source Code (.java)',
          color: '#6366f1',
          detail: 'Human-readable Java code inside a class file like <code>Hello.java</code>. The CPU cannot read this directly!',
          sample: 'public class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hi UM!");\n  }\n}',
        },
        {
          badge: '2. COMPILE',
          title: 'javac (Compiler)',
          color: '#f59e0b',
          detail: '<code>javac Hello.java</code> checks EVERY grammar rule (semicolons, braces, types). If one rule breaks, it refuses to build!',
          sample: '$ javac Hello.java\n0 errors -> generating Hello.class...',
        },
        {
          badge: '3. BYTECODE',
          title: 'Bytecode (.class)',
          color: '#a855f7',
          detail: 'Platform-independent secret instructions. That is why Java says: <em>"Write Once, Run Anywhere!"</em>',
          sample: 'CAFEBABE 0000 0041 ...\ngetstatic java/lang/System.out\nldc "Hi UM!"\ninvokevirtual println',
        },
        {
          badge: '4. RUN',
          title: 'JVM (Java Virtual Machine)',
          color: '#10b981',
          detail: 'The JVM translates bytecode into your OS\'s machine code, finds <code>main(String[] args)</code>, and runs line by line.',
          sample: '$ java Hello\n> JVM starts main()\n> Executing line 3...',
        },
        {
          badge: '5. OUTPUT',
          title: 'Console / Screen',
          color: '#06b6d4',
          detail: '<code>System.out.println(...)</code> pushes characters to the output stream and moves to a new line.',
          sample: 'Hi UM!\nProcess finished (exit code 0)',
        },
      ];
      let active = 0;

      const draw = () => {
        const st = stages[active];
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Interactive Lab: Inside the Java Engine (Click each stage!)</h4>
              <button class="viz-btn" data-act="step">Next Stage ▶</button>
            </div>
            <div class="pipeline-row">
              ${stages.map((s, i) => `
                <button class="pipe-node ${i === active ? 'active' : i < active ? 'done' : ''}" data-idx="${i}" style="--node-color:${s.color}">
                  <span class="pipe-badge">${s.badge}</span>
                  <strong>${s.title}</strong>
                </button>
                ${i < stages.length - 1 ? '<span class="pipe-arrow">➜</span>' : ''}
              `).join('')}
            </div>
            <div class="viz-detail" style="border-left:4px solid ${st.color}">
              <h5>${st.badge}: ${st.title}</h5>
              <p>${st.detail}</p>
              <pre class="viz-code">${escapeHtml(st.sample)}</pre>
            </div>
          </div>`;
        container.querySelectorAll('.pipe-node').forEach((btn) => {
          btn.onclick = () => { active = Number(btn.dataset.idx); sfx('click'); draw(); };
        });
        container.querySelector('[data-act="step"]').onclick = () => {
          active = (active + 1) % stages.length;
          sfx('xp');
          draw();
        };
      };
      draw();
    },

    'ram-boxes': (container) => {
      let state = {
        name: 'age',
        type: 'int',
        val: '20',
        vars: [
          { name: 'age', type: 'int', val: '20', bits: '32-bit (4B)', heap: false },
          { name: 'gpa', type: 'double', val: '3.85', bits: '64-bit (8B)', heap: false },
          { name: 'grade', type: 'char', val: "'A'", bits: '16-bit (2B)', heap: false },
          { name: 'city', type: 'String', val: '"KL"', bits: 'ref → Heap', heap: true },
        ],
        divA: 5,
        divB: 2,
      };
      const meta = {
        int: { bits: '32-bit (4B)', heap: false },
        double: { bits: '64-bit (8B)', heap: false },
        char: { bits: '16-bit (2B)', heap: false },
        boolean: { bits: '1-bit', heap: false },
        String: { bits: 'ref → Heap', heap: true },
      };

      const draw = () => {
        const heapVars = state.vars.filter((v) => v.heap);
        const intRes = Math.trunc(state.divA / (state.divB || 1));
        const dblRes = (state.divA / (state.divB || 1)).toFixed(2);
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Interactive RAM: Stack Boxes vs Heap Objects</h4>
              <span class="viz-sub">Primitives store values directly; Objects store memory arrows!</span>
            </div>
            <div class="viz-controls">
              <input id="rb-name" placeholder="var name" value="${escapeHtml(state.name)}" style="width:110px">
              <select id="rb-type">
                ${['int', 'double', 'char', 'boolean', 'String'].map((t) => `<option ${state.type === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              <input id="rb-val" placeholder="value" value="${escapeHtml(state.val)}" style="width:120px">
              <button class="viz-btn" id="rb-add">+ Store in RAM</button>
            </div>
            <div class="ram-grid">
              <div class="ram-col">
                <div class="ram-title">STACK (Fast local boxes)</div>
                ${state.vars.map((v, idx) => `
                  <div class="ram-box ${v.heap ? 'is-ref' : ''}">
                    <span class="ram-type">${v.type}</span>
                    <strong>${escapeHtml(v.name)}</strong>
                    <span class="ram-val">${v.heap ? '@0xA' + (idx + 1) + ' ↗' : escapeHtml(v.val)}</span>
                    <span class="ram-bits">${v.bits}</span>
                  </div>
                `).join('')}
              </div>
              <div class="ram-col">
                <div class="ram-title">HEAP (Object storage)</div>
                ${heapVars.length === 0 ? '<p class="muted">No String/Object references yet.</p>' : heapVars.map((v, idx) => `
                  <div class="ram-box heap-obj">
                    <span class="ram-type">@0xA${state.vars.indexOf(v) + 1}</span>
                    <strong>String Object</strong>
                    <span class="ram-val">${escapeHtml(v.val)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="viz-detail" style="margin-top:12px">
              <h5>Integer Division Trap Lab: <code>${state.divA} / ${state.divB}</code></h5>
              <div class="viz-controls" style="margin-bottom:6px">
                <label>A: <input type="number" id="rb-a" value="${state.divA}" style="width:65px"></label>
                <label>B: <input type="number" id="rb-b" value="${state.divB}" min="1" style="width:65px"></label>
              </div>
              <p>
                <code>int / int</code> ➜ <strong class="warn">${intRes}</strong> (decimal CHOPPED off!) &nbsp;|&nbsp;
                <code>(double) A / B</code> ➜ <strong class="ok">${dblRes}</strong> (decimal kept!)
              </p>
            </div>
          </div>`;
        container.querySelector('#rb-add').onclick = () => {
          const n = container.querySelector('#rb-name').value.trim() || 'x';
          const t = container.querySelector('#rb-type').value;
          const v = container.querySelector('#rb-val').value.trim() || '0';
          const existing = state.vars.find((item) => item.name === n);
          if (existing) {
            existing.type = t; existing.val = v; existing.bits = meta[t].bits; existing.heap = meta[t].heap;
          } else {
            if (state.vars.length >= 7) state.vars.shift();
            state.vars.push({ name: n, type: t, val: v, ...meta[t] });
          }
          state.name = n; state.type = t; state.val = v;
          sfx('xp');
          draw();
        };
        container.querySelector('#rb-a').onchange = (e) => { state.divA = Number(e.target.value) || 0; sfx('click'); draw(); };
        container.querySelector('#rb-b').onchange = (e) => { state.divB = Math.max(1, Number(e.target.value) || 1); sfx('click'); draw(); };
      };
      draw();
    },

    'decision-gate': (container) => {
      let year = 2024;
      let sameContent = true;
      const draw = () => {
        const div4 = year % 4 === 0;
        const div100 = year % 100 === 0;
        const div400 = year % 400 === 0;
        const isLeap = (div4 && !div100) || div400;
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Decision Gate: Leap Year Logic & String <code>==</code> vs <code>.equals()</code></h4>
            </div>
            <div class="viz-controls">
              <label>Test Year: <input type="number" id="dg-year" value="${year}" style="width:90px"></label>
              <button class="viz-btn" data-y="2024">2024</button>
              <button class="viz-btn" data-y="1900">1900 (Trap!)</button>
              <button class="viz-btn" data-y="2000">2000</button>
              <button class="viz-btn" data-y="2025">2025</button>
            </div>
            <div class="gate-grid">
              <div class="gate-box ${div4 ? 'pass' : 'fail'}">year % 4 == 0 <strong>${div4}</strong></div>
              <div class="gate-box ${!div100 ? 'pass' : 'fail'}">year % 100 != 0 <strong>${!div100}</strong></div>
              <div class="gate-box ${div400 ? 'pass' : 'fail'}">year % 400 == 0 <strong>${div400}</strong></div>
              <div class="gate-box ${isLeap ? 'pass' : 'fail'}">Result: <strong>${isLeap ? 'LEAP YEAR ✓' : 'NOT LEAP ✕'}</strong></div>
            </div>
            <div class="viz-detail" style="margin-top:12px">
              <div class="viz-head">
                <h5>Why <code>==</code> breaks on Strings (Heap Check)</h5>
                <button class="viz-btn" id="dg-toggle">Toggle s2 content</button>
              </div>
              <p>
                <code>s1 = new String("UM")</code> → lives at <strong>@0x11</strong> &nbsp;|&nbsp;
                <code>s2 = new String("${sameContent ? 'UM' : 'KL'}")</code> → lives at <strong>@0x99</strong>
              </p>
              <p style="margin-top:6px">
                <code>s1 == s2</code> compares addresses (@0x11 == @0x99) ➜ <strong class="warn">false!</strong> &nbsp;|&nbsp;
                <code>s1.equals(s2)</code> compares letters ➜ <strong class="${sameContent ? 'ok' : 'warn'}">${sameContent}</strong>
              </p>
            </div>
          </div>`;
        container.querySelector('#dg-year').onchange = (e) => { year = Number(e.target.value) || 0; sfx('click'); draw(); };
        container.querySelectorAll('[data-y]').forEach((b) => {
          b.onclick = () => { year = Number(b.dataset.y); sfx('xp'); draw(); };
        });
        container.querySelector('#dg-toggle').onclick = () => { sameContent = !sameContent; sfx('click'); draw(); };
      };
      draw();
    },

    'loop-stepper': (container) => {
      let i = 1;
      let sum = 0;
      const limit = 5;
      let history = [];
      let done = false;
      const draw = () => {
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Loop Stepper: Watch <code>for (int i = 1; i &lt;= 5; i++) sum += i;</code></h4>
              <div>
                <button class="viz-btn" id="lp-step" ${done ? 'disabled' : ''}>Step 1 Iteration ▶</button>
                <button class="viz-btn ghost" id="lp-reset">Reset ↺</button>
              </div>
            </div>
            <div class="stat-row">
              <div class="stat-pill"><span>i</span><strong>${i}</strong></div>
              <div class="stat-pill"><span>i &lt;= 5 ?</span><strong class="${i <= limit ? 'ok' : 'warn'}">${i <= limit}</strong></div>
              <div class="stat-pill"><span>sum</span><strong>${sum}</strong></div>
              <div class="stat-pill"><span>Status</span><strong>${done ? 'STOPPED ✓' : 'RUNNING'}</strong></div>
            </div>
            <div class="loop-bars">
              ${[1, 2, 3, 4, 5].map((n) => `
                <div class="loop-cell ${history.includes(n) ? 'done' : n === i && !done ? 'active' : ''}">
                  <span>i=${n}</span>
                  <strong>+${n}</strong>
                </div>
              `).join('')}
            </div>
            <pre class="viz-code">${history.length ? history.map((n, idx) => `Pass ${idx + 1}: i=${n} → sum became ${history.slice(0, idx + 1).reduce((a, b) => a + b, 0)}`).join('\n') : 'Press "Step 1 Iteration" to trace the loop!'}</pre>
          </div>`;
        const stepBtn = container.querySelector('#lp-step');
        if (stepBtn) {
          stepBtn.onclick = () => {
            if (i <= limit) {
              sum += i;
              history.push(i);
              i++;
              if (i > limit) { done = true; sfx('correct'); } else sfx('click');
              draw();
            }
          };
        }
        container.querySelector('#lp-reset').onclick = () => {
          i = 1; sum = 0; history = []; done = false; sfx('click'); draw();
        };
      };
      draw();
    },

    'nested-grid': (container) => {
      let rows = 3, cols = 4, step = 0, mode = 'normal';
      const total = rows * cols;
      const draw = () => {
        const curR = Math.floor(Math.min(step, total - 1) / cols);
        const curC = Math.min(step, total - 1) % cols;
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Nested Loop 2D Matrix: Outer <code>r</code> × Inner <code>c</code></h4>
              <div>
                <select id="ng-mode">
                  <option value="normal" ${mode === 'normal' ? 'selected' : ''}>Normal</option>
                  <option value="continue" ${mode === 'continue' ? 'selected' : ''}>continue if c==2</option>
                  <option value="break" ${mode === 'break' ? 'selected' : ''}>break if c==2</option>
                </select>
                <button class="viz-btn" id="ng-step">Step ▶</button>
                <button class="viz-btn ghost" id="ng-reset">Reset</button>
              </div>
            </div>
            <div class="matrix-grid" style="grid-template-columns: repeat(${cols}, 1fr)">
              ${Array.from({ length: total }).map((_, idx) => {
                const r = Math.floor(idx / cols), c = idx % cols;
                let cls = '';
                let label = `(${r},${c})`;
                if (mode === 'continue' && c === 2) { cls = 'skip'; label = 'SKIP'; }
                else if (mode === 'break' && c >= 2) { cls = 'skip'; label = 'STOP'; }
                else if (idx < step) cls = 'done';
                else if (idx === step && step < total) cls = 'active';
                return `<div class="matrix-cell ${cls}">${label}</div>`;
              }).join('')}
            </div>
            <p class="viz-sub" style="margin-top:10px">Current position: <code>row = ${curR}, col = ${curC}</code>. The inner loop finishes ALL columns before the outer loop moves down 1 row!</p>
          </div>`;
        container.querySelector('#ng-mode').onchange = (e) => { mode = e.target.value; step = 0; sfx('click'); draw(); };
        container.querySelector('#ng-step').onclick = () => { step = (step + 1) % (total + 1); sfx('click'); draw(); };
        container.querySelector('#ng-reset').onclick = () => { step = 0; sfx('click'); draw(); };
      };
      draw();
    },

    'array-sort': (container) => {
      let arr = [3, 4, 0, 2, 1];
      let names = ['KK5', 'FSKTM', 'Engine', 'Medic', 'Law'];
      let i = 0, j = 1, best = 0, sorted = false, msg = 'Click "Step Sort" to watch Selection Sort find the BIGGEST number and swap it to index i!';
      const reset = () => {
        arr = [4, 0, 3, 5, 1];
        i = 0; j = 1; best = 0; sorted = false;
        msg = 'Ready! Notice we NEVER use Collections.sort — Viva 3 Q3 requires writing Selection Sort loops yourself!';
      };
      reset();

      const draw = () => {
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Selection Sort (Descending) — Viva 3 Q3 Secret Weapon</h4>
              <div>
                <button class="viz-btn" id="as-step" ${sorted ? 'disabled' : ''}>Step Sort ▶</button>
                <button class="viz-btn ghost" id="as-reset">Reset ↺</button>
              </div>
            </div>
            <div class="sort-row">
              ${arr.map((val, idx) => {
                let cls = '';
                if (sorted || idx < i) cls = 'done';
                else if (idx === best) cls = 'best';
                else if (idx === j) cls = 'scan';
                else if (idx === i) cls = 'anchor';
                return `
                  <div class="sort-box ${cls}">
                    <span class="sort-idx">[${idx}]</span>
                    <div class="sort-bar" style="height:${22 + val * 18}px">${val}</div>
                    <span class="sort-lbl">${idx === i && !sorted ? 'i' : ''}${idx === best && !sorted ? ' best' : ''}${idx === j && !sorted ? ' j' : ''}</span>
                  </div>`;
              }).join('')}
            </div>
            <p class="viz-detail">${msg}</p>
          </div>`;
        const stepBtn = container.querySelector('#as-step');
        if (stepBtn) {
          stepBtn.onclick = () => {
            if (sorted) return;
            if (j < arr.length) {
              if (arr[j] > arr[best]) {
                best = j;
                msg = `Found bigger value ${arr[best]} at index [${best}]! Updating best = ${best}.`;
                sfx('xp');
              } else {
                msg = `Checked [${j}] (${arr[j]}) vs best [${best}] (${arr[best]}) — no change.`;
                sfx('click');
              }
              j++;
            } else {
              const tmp = arr[i];
              arr[i] = arr[best];
              arr[best] = tmp;
              msg = `Swapped index [${i}] and best [${best}]! Position [${i}] is now locked in place.`;
              sfx('correct');
              i++;
              if (i >= arr.length - 1) {
                sorted = true;
                msg = 'Sorted highest to lowest! Every pass picks the best remaining element and swaps once.';
                sfx('bossClear');
              } else {
                best = i;
                j = i + 1;
              }
            }
            draw();
          };
        }
        container.querySelector('#as-reset').onclick = () => { reset(); sfx('click'); draw(); };
      };
      draw();
    },

    'call-stack': (container) => {
      const steps = [
        { stack: ['main()'], note: 'Program starts. JVM pushes <code>main()</code> onto the Call Stack.' },
        { stack: ['main()', 'calculateFine(10)'], note: '<code>main()</code> calls <code>calculateFine(10)</code>. A brand-new frame is pushed on top!' },
        { stack: ['main()', 'calculateFine(10) → 7*0.20 + 3*0.50 = 2.90'], note: 'Inside <code>calculateFine</code>, Java computes RM1.40 + RM1.50 = <strong>RM2.90</strong>.' },
        { stack: ['main()  [received 2.90]'], note: '<code>return 2.90;</code> destroys the top frame and hands <strong>2.90</strong> back to <code>main()</code>!' },
      ];
      let s = 0;
      const draw = () => {
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Call Stack Visualizer: Watch Methods Push & Pop</h4>
              <button class="viz-btn" id="cs-step">Next Frame ▶</button>
            </div>
            <div class="stack-tower">
              ${[...steps[s].stack].reverse().map((frame, i) => `
                <div class="stack-frame ${i === 0 ? 'top' : ''}">${escapeHtml(frame)}</div>
              `).join('')}
            </div>
            <p class="viz-detail">${steps[s].note}</p>
          </div>`;
        container.querySelector('#cs-step').onclick = () => { s = (s + 1) % steps.length; sfx('xp'); draw(); };
      };
      draw();
    },

    'file-pipeline': (container) => {
      const lines = [
        { raw: 'Date,Station,State,RainfallMm,TempC', kind: 'header', msg: 'HEADER LINE — skipped with one extra br.readLine()!' },
        { raw: '2026-11-01,Subang,Selangor,42.5,31.2', kind: 'ok', msg: 'split(",") → 5 parts → parsed RainRecord(42.5, 31.2) ✓' },
        { raw: '2026-11-02,Kuching,Sarawak,error,28.9', kind: 'bad', msg: 'NumberFormatException caught! Printed "Skipped bad line" & kept running!' },
        { raw: '2026-11-02,Kota Bharu,Kelantan,156.2,26.4', kind: 'ok', msg: 'split(",") → 5 parts → parsed RainRecord(156.2, 26.4) ✓' },
      ];
      let idx = 0;
      const draw = () => {
        const cur = lines[idx];
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>File I/O + Try-Catch Safety Net (Viva 3 Q5!)</h4>
              <button class="viz-btn" id="fp-step">Read Next Line ▶</button>
            </div>
            <div class="pipeline-row">
              <div class="pipe-node active" style="--node-color:#6366f1"><strong>rainfall.txt</strong><span class="pipe-badge">Disk</span></div>
              <span class="pipe-arrow">➜</span>
              <div class="pipe-node active" style="--node-color:#a855f7"><strong>FileReader</strong><span class="pipe-badge">Chars</span></div>
              <span class="pipe-arrow">➜</span>
              <div class="pipe-node active" style="--node-color:#f59e0b"><strong>BufferedReader</strong><span class="pipe-badge">readLine()</span></div>
              <span class="pipe-arrow">➜</span>
              <div class="pipe-node active" style="--node-color:${cur.kind === 'bad' ? '#ef4444' : '#10b981'}"><strong>try / catch</strong><span class="pipe-badge">${cur.kind.toUpperCase()}</span></div>
            </div>
            <div class="viz-detail" style="border-left:4px solid ${cur.kind === 'bad' ? '#ef4444' : cur.kind === 'header' ? '#f59e0b' : '#10b981'}">
              <pre class="viz-code">${escapeHtml(cur.raw)}</pre>
              <p>${cur.msg}</p>
            </div>
          </div>`;
        container.querySelector('#fp-step').onclick = () => {
          idx = (idx + 1) % lines.length;
          sfx(lines[idx].kind === 'bad' ? 'wrong' : 'correct');
          draw();
        };
      };
      draw();
    },

    'oop-heap': (container) => {
      let members = [{ id: 'LM001', name: 'Amir', books: 0 }];
      const names = ['Siew Ling', 'Hana', 'Jason', 'Devi', 'Farah', 'Kumar'];
      const draw = () => {
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Blueprint vs Heap Objects vs Shared <code>static</code> Vault (Viva 3 Q1 & Q2!)</h4>
              <div>
                <button class="viz-btn" id="oop-add">new LibraryMember() +</button>
                <button class="viz-btn ghost" id="oop-reset">Reset</button>
              </div>
            </div>
            <div class="ram-grid">
              <div class="ram-col">
                <div class="ram-title">CLASS STATIC VAULT (Shared by ALL!)</div>
                <div class="ram-box heap-obj">
                  <span class="ram-type">static</span>
                  <strong>totalMembers = ${members.length}</strong>
                </div>
                <div class="ram-box">
                  <span class="ram-type">static final</span>
                  <strong>MAX_BOOKS = 3</strong>
                </div>
                <div class="ram-box">
                  <span class="ram-type">static final</span>
                  <strong>FINE_LIMIT = 5.00</strong>
                </div>
              </div>
              <div class="ram-col">
                <div class="ram-title">HEAP OBJECTS (Each has its own copy!)</div>
                ${members.map((m, i) => `
                  <div class="ram-box is-ref">
                    <span class="ram-type">${m.id}</span>
                    <strong>${m.name}</strong>
                    <span class="ram-val">books=${m.books}</span>
                    <button class="mini-btn" data-borrow="${i}">+1 book</button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>`;
        container.querySelector('#oop-add').onclick = () => {
          const nextNum = members.length + 1;
          const id = 'LM' + String(nextNum).padStart(3, '0');
          members.push({ id, name: names[(nextNum - 2) % names.length], books: 0 });
          sfx('xp');
          draw();
        };
        container.querySelector('#oop-reset').onclick = () => {
          members = [{ id: 'LM001', name: 'Amir', books: 0 }];
          sfx('click');
          draw();
        };
        container.querySelectorAll('[data-borrow]').forEach((b) => {
          b.onclick = () => {
            const m = members[Number(b.dataset.borrow)];
            if (m.books < 3) { m.books++; sfx('correct'); } else { sfx('wrong'); }
            draw();
          };
        });
      };
      draw();
    },

    'inheritance-chain': (container) => {
      let pick = 'Rectangle';
      const draw = () => {
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Inheritance Chain: <code>extends</code> & <code>super()</code></h4>
              <div>
                <button class="viz-btn ${pick === 'Rectangle' ? '' : 'ghost'}" data-p="Rectangle">new Rectangle(4, 5)</button>
                <button class="viz-btn ${pick === 'Circle' ? '' : 'ghost'}" data-p="Circle">new Circle(3)</button>
              </div>
            </div>
            <div class="pipeline-row">
              <div class="pipe-node active" style="--node-color:#6366f1">
                <span class="pipe-badge">PARENT</span>
                <strong>Shape</strong>
                <small>name, getArea()</small>
              </div>
              <span class="pipe-arrow">◀ extends</span>
              <div class="pipe-node active" style="--node-color:#10b981">
                <span class="pipe-badge">CHILD</span>
                <strong>${pick}</strong>
                <small>calls super("${pick}")</small>
              </div>
            </div>
            <div class="viz-detail">
              <p>1. Java calls <code>super("${pick}")</code> FIRST to build the Parent half inside the object.</p>
              <p>2. Then the Child sets its own fields and uses <code>@Override getArea()</code> ➜ <strong>${pick === 'Rectangle' ? '20.00' : (Math.PI * 9).toFixed(2)}</strong></p>
            </div>
          </div>`;
        container.querySelectorAll('[data-p]').forEach((b) => {
          b.onclick = () => { pick = b.dataset.p; sfx('click'); draw(); };
        });
      };
      draw();
    },

    'polymorphism-dispatch': (container) => {
      let obj = 'Staff';
      const draw = () => {
        const pay = obj === 'Staff' ? 'RM 3500.00 (monthly salary)' : 'RM 2400.00 (hours × rate)';
        container.innerHTML = `
          <div class="viz-card">
            <div class="viz-head">
              <h4>Polymorphism: One Reference Type, Different Runtime Behavior!</h4>
              <div>
                <button class="viz-btn ${obj === 'Staff' ? '' : 'ghost'}" data-o="Staff">Staff</button>
                <button class="viz-btn ${obj === 'Contractor' ? '' : 'ghost'}" data-o="Contractor">Contractor</button>
              </div>
            </div>
            <pre class="viz-code">Payable p = new ${obj}(...);
p.calculatePay();   // Java checks the REAL object in the Heap!</pre>
            <div class="viz-detail" style="border-left:4px solid #10b981">
              <strong>Dynamic Dispatch Output:</strong> ${pay}
            </div>
          </div>`;
        container.querySelectorAll('[data-o]').forEach((b) => {
          b.onclick = () => { obj = b.dataset.o; sfx('xp'); draw(); };
        });
      };
      draw();
    },

    'viva3-blueprint': (container) => {
      const quests = [
        { q: 'Q1: Mak Teh’s Homestay', skills: 'private fields, setters, IllegalArgumentException, integer division (/7), printf', file: 'HomestayBooking.java' },
        { q: 'Q2: Campus Library', skills: 'static counter, static final constants, ID formatting (LM001), tiered if-else fine', file: 'LibraryMember.java' },
        { q: 'Q3: Campus Futsal League', skills: 'ArrayList<Team>, case-insensitive search, manual Selection Sort loops', file: 'Team.java + FutsalLeague.java' },
        { q: 'Q4: Parcel Delivery Vans', skills: 'Object composition (Van → Parcel → Receiver), safe ArrayList transfer', file: 'Receiver.java + Parcel.java + Van.java' },
        { q: 'Q5: Monsoon Rainfall Report', skills: 'BufferedReader + FileReader, CSV split, try-catch bad lines, ArrayList stats', file: 'RainRecord.java + WeatherLog.java' },
        { q: 'Q6: Campus Parking System', skills: 'String[] array (null = empty), static calculateFee, Scanner menu loop', file: 'ParkingLot.java' },
      ];
      container.innerHTML = `
        <div class="viz-card">
          <div class="viz-head"><h4>Viva 3 Set C Battle Map — Every Concept Connects Here!</h4></div>
          <div class="boss-map">
            ${quests.map((item) => `
              <div class="boss-map-card">
                <strong>${item.q}</strong>
                <div class="muted">${item.file}</div>
                <p>${item.skills}</p>
              </div>
            `).join('')}
          </div>
        </div>`;
    },
  };

  window.Visualizers = {
    render(container, id) {
      if (!container) return;
      const fn = VISUALIZERS[id] || VISUALIZERS['jvm-pipeline'];
      fn(container);
    },
  };
})();
