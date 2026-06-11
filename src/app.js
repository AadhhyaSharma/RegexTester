(function () {
  'use strict';
  let lastResult = null;

  function run() {
    const pattern = document.getElementById('regex-input').value;
    const flags = document.getElementById('flags-input').value;
    const text = document.getElementById('test-input').value;
    const statusEl = document.getElementById('regex-status');

    if (!pattern) {
      document.getElementById('test-display').innerHTML = Highlighter.highlight(text, []);
      document.getElementById('match-count').textContent = '';
      document.getElementById('matches-list').innerHTML = '';
      document.getElementById('groups-list').innerHTML = '';
      statusEl.textContent = '';
      return;
    }

    const compiled = RegexEngine.compile(pattern, flags);
    if (!compiled.ok) {
      statusEl.textContent = '✗ ' + compiled.error;
      statusEl.className = 'status-err';
      return;
    }
    statusEl.textContent = '✓ Valid';
    statusEl.className = 'status-ok';

    const result = RegexEngine.test(pattern, flags, text);
    lastResult = result;

    document.getElementById('test-display').innerHTML = Highlighter.highlight(text, result.matches);
    document.getElementById('match-count').textContent = `${result.matches.length} match${result.matches.length !== 1 ? 'es' : ''}`;

    // Matches list
    const ml = document.getElementById('matches-list');
    ml.innerHTML = result.matches.length === 0
      ? '<div class="no-match">No matches</div>'
      : result.matches.map((m, i) =>
          `<div class="match-item"><span class="mi-num">${i+1}</span><code class="mi-val">${esc(m.value)}</code><span class="mi-pos">[${m.index}–${m.end}]</span></div>`
        ).join('');

    // Groups list
    const gl = document.getElementById('groups-list');
    const groupItems = result.matches.flatMap((m, mi) =>
      m.groups.filter(Boolean).map((g, gi) => `<div class="group-item"><span class="mi-num">m${mi+1} g${gi+1}</span><code>${esc(g)}</code></div>`)
    );
    gl.innerHTML = groupItems.length ? groupItems.join('') : '<div class="no-match">No groups</div>';
  }

  function runReplace() {
    const pattern = document.getElementById('regex-input').value;
    const flags = document.getElementById('flags-input').value;
    const text = document.getElementById('test-input').value;
    const replacement = document.getElementById('replace-input').value;
    const out = RegexEngine.replace(pattern, flags, text, replacement);
    document.getElementById('replace-output').textContent = out;
  }

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function populatePresets() {
    const sel = document.getElementById('preset-select');
    RegexEngine.getPresets().forEach(p => {
      const opt = document.createElement('option');
      opt.value = JSON.stringify({pattern: p.pattern, flags: p.flags});
      opt.textContent = p.name;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', () => {
      if (!sel.value) return;
      const {pattern, flags} = JSON.parse(sel.value);
      document.getElementById('regex-input').value = pattern;
      document.getElementById('flags-input').value = flags;
      run();
      sel.value = '';
    });
  }

  function init() {
    document.getElementById('regex-input').addEventListener('input', run);
    document.getElementById('flags-input').addEventListener('input', run);
    document.getElementById('test-input').addEventListener('input', run);
    document.getElementById('btn-replace').addEventListener('click', runReplace);
    document.getElementById('replace-input').addEventListener('input', () => { if (document.getElementById('replace-output').textContent) runReplace(); });
    document.getElementById('btn-clear-regex').addEventListener('click', () => { document.getElementById('regex-input').value = ''; run(); });
    document.getElementById('btn-cheatsheet').addEventListener('click', () => document.getElementById('cheatsheet-modal').classList.remove('hidden'));
    document.getElementById('cheatsheet-close').addEventListener('click', () => document.getElementById('cheatsheet-modal').classList.add('hidden'));
    populatePresets();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
