# RegexTester

A live regex tester that highlights matches as you type. Nothing new under the sun, but mine works offline and doesn't show you ads.

I use regex a lot for parsing text, log files, and data cleaning. The online tools are fine but I wanted one I could keep locally and also learn from — so I added the match group breakdown and the explanation panel.

## Features

- Type your pattern → matches highlight instantly in the test string
- Flags: global, case-insensitive, multiline — toggle with buttons
- Match list below shows each match with its position and captured groups
- Replace mode — type a replacement string and preview the result live
- Common patterns library (email, URL, IP address, date formats, etc.)
- Regex explanation panel — breaks down what each part of your pattern means
- Match count badge

## How to run

```
git clone https://github.com/AadhhyaSharma/RegexTester
cd RegexTester
# open index.html
```

## Example

Pattern: `\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b`  
Test string: `Contact us at hello@example.com or support@company.org for help`  
→ Both email addresses highlight green, match list shows 2 matches with positions

## Notes

The explanation panel uses a basic tokenizer I wrote to parse the regex pattern and describe each token. It's not perfect — very complex patterns might get descriptions that are slightly off — but for 90% of everyday use it's accurate.

---

Zero dependencies. Runs anywhere with a browser.
