## 🚀 Live Demo: [RegexTester](https://ishaansharmathedev.github.io/RegexTester/)

> Try it in your browser: **[https://ishaansharmathedev.github.io/RegexTester/](https://ishaansharmathedev.github.io/RegexTester/)**

# RegexTester

Live regex testing tool with match highlighting, group capture display, 10 built-in presets, and replace mode.

## Features
- Live match highlighting with color-coded marks
- Capture group display per match
- 10 presets: email, URL, IP, phone, hex color, date, HTML tags, hashtags, credit card, JWT
- Replace mode with live preview
- Flags control (g, i, m, s, u)
- Regex cheatsheet modal
- Error display for invalid patterns

## Structure
```
src/engine.js    # Regex compile, test, replace, presets
src/highlight.js # DOM highlight rendering
src/app.js       # Event wiring
```

## License
MIT
