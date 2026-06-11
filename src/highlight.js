const Highlighter = (() => {
  'use strict';
  const COLORS = ['#ff6b6b','#ffd93d','#6bcb77','#4d96ff','#ff9ff3','#54a0ff','#ffeaa7','#fd79a8'];

  function highlight(text, matches) {
    if (!matches.length) return esc(text);
    let result = '';
    let last = 0;
    matches.forEach((m, i) => {
      result += esc(text.slice(last, m.index));
      const color = COLORS[i % COLORS.length];
      result += `<mark class="match" style="background:${color};color:#111" title="Match ${i+1}: ${esc(m.value)}">${esc(m.value)}</mark>`;
      last = m.end;
    });
    result += esc(text.slice(last));
    return result;
  }

  function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br/>'); }

  return { highlight };
})();
