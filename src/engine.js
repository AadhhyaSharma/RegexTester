const RegexEngine = (() => {
  'use strict';
  const PRESETS = [
    { name: 'Email', pattern: '[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}', flags: 'gi' },
    { name: 'URL', pattern: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z]{2,6}(\\/[-a-zA-Z0-9()@:%_+.~#?&/=]*)?', flags: 'gi' },
    { name: 'IPv4', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', flags: 'g' },
    { name: 'Phone (US)', pattern: '(\\+1[-\\s.])?\\(?\\d{3}\\)?[-\\s.]\\d{3}[-\\s.]\\d{4}', flags: 'g' },
    { name: 'Hex Color', pattern: '#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b', flags: 'gi' },
    { name: 'Date (YYYY-MM-DD)', pattern: '\\b(\\d{4})-(0[1-9]|1[012])-(0[1-9]|[12]\\d|3[01])\\b', flags: 'g' },
    { name: 'HTML Tag', pattern: '<([a-z][a-z0-9]*)\\b[^>]*>([^<]*)<\\/\\1>', flags: 'gi' },
    { name: 'Hashtag', pattern: '#([\\w]+)', flags: 'gi' },
    { name: 'Credit Card', pattern: '\\b(?:\\d{4}[\\s-]?){3}\\d{4}\\b', flags: 'g' },
    { name: 'JWT Token', pattern: 'eyJ[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+\\.[a-zA-Z0-9_-]+', flags: 'g' },
  ];

  function compile(pattern, flags) {
    try {
      const re = new RegExp(pattern, flags);
      return { ok: true, re, error: null };
    } catch (e) {
      return { ok: false, re: null, error: e.message };
    }
  }

  function test(pattern, flags, text) {
    const r = compile(pattern, flags);
    if (!r.ok) return { ok: false, error: r.error, matches: [] };
    const matches = [];
    let m;
    const re = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
    re.lastIndex = 0;
    while ((m = re.exec(text)) !== null) {
      matches.push({
        value: m[0],
        index: m.index,
        end: m.index + m[0].length,
        groups: m.slice(1),
        namedGroups: m.groups || {},
      });
      if (!flags.includes('g')) break;
      if (m[0].length === 0) re.lastIndex++;
    }
    return { ok: true, error: null, matches };
  }

  function replace(pattern, flags, text, replacement) {
    const r = compile(pattern, flags);
    if (!r.ok) return text;
    return text.replace(r.re, replacement);
  }

  function getPresets() { return PRESETS; }

  return { compile, test, replace, getPresets };
})();
