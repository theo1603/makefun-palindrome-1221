# makefun-palindrome-1221

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/theo1603/makefun-palindrome-1221/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/theo1603/makefun-palindrome-1221/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Longest palindromic substring length per line, in Node: reads the one file in `/input` (`<id>.in`, one string per LF-terminated line) and writes one integer per line to `/output/<id>.out` — the length of that line's longest palindromic substring, with an empty line answering 0. Characters are compared exactly as written, so letter case, spaces and punctuation all count. Each line is solved in linear time with Manacher's algorithm over the raw input bytes, reusing one pair of radius arrays, so lines of several thousand repeated characters stay fast. Node standard library only.

## Run it

```sh
node main.ts
```

That reads the one file in `/input` and writes the matching file in `/output`. For local testing, point `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` at other directories.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
