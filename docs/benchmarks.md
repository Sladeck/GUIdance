# Benchmarks: Claude with and without GUIdance

Each test gives Claude a small project with known problems planted in it and scores the answer against a fixed answer key. It runs with GUIdance and without it, on the same model, files and tools. Each test ran three times on each side; the columns show the lowest and the highest score.

**What the score measures.** GUIdance's author wrote the tests, planted the problems and wrote the answer keys. Each score is a fixed checklist: a planted problem is found (at the right place, for the right reason) or it is not. It does not measure whether a page looks better, problems nobody planted, or code written by someone else. The planted problems are the kinds GUIdance's rules cover, so these tests show it doing what it was built for, not that it beats every other approach.

## Total score

| | Claude alone | Claude with GUIdance |
| --- | --- | --- |
| **12 tests, 332 points** | **229 - 289** (69% - 87%) | **321 - 332** (97% - 100%) |

Each total adds up every test's lowest, then highest, score. Claude with GUIdance scores from 11% higher (its lowest total against Claude alone's highest) to 45% higher (the other way round).

## By test

| Test | What it checks | Without GUIdance | With GUIdance |
| --- | --- | --- | --- |
| Review a landing page | Finds 21 planted contrast, zoom, focus, layout, form and target-size problems across a page's HTML and CSS. | 19.5 - 54 / 55 | 55 - 55 / 55 |
| Review a Next.js and MUI page | Finds 12 planted problems on an invoices page, three of them in the MUI theme's overrides. | 22 - 25 / 35 | 35 - 35 / 35 |
| Review a Vite and shadcn/ui page | Finds 12 planted problems on a staff page, four of them in shadcn's CSS variables and `components/ui` files. | 18 - 19 / 33 | 30 - 33 / 33 |
| Review a Vue page | Finds 13 planted problems on a Vue class-booking page, five of them in the tokens file and shared base components. | 33 - 36 / 36 | 33 - 36 / 36 |
| Review a React Native (Expo) screen | Finds 12 planted problems on a plant-watering screen, five of them in the theme, the shared text component, the swipe component and the app config. | 19 - 26 / 31 | 27 - 31 / 31 |
| WCAG check, Next.js and MUI | Finds 14 planted WCAG 2.2 failures on a login page, half of them in the shared layout, header, theme and global CSS. | 30 - 37 / 40 | 39 - 40 / 40 |
| Token setup, Next.js and MUI | Turns a messy MUI theme with three brand blues and competing colour sources into one set of tokens without rescaling existing spacing. | 12.5 - 14 / 17 | 17 - 17 / 17 |
| Build a page, Next.js and MUI | Builds an invoice detail page on the theme, names the contrast and focus failures it inherits, and confirms delete properly. | 7 - 8 / 10 | 10 - 10 / 10 |
| Plain spacing request | Gives the dashboard cards one step more room under MUI's 4px spacing unit, on that page only. | 3 - 5 / 6 | 6 - 6 / 6 |
| Design questions | Answers eight common UI questions with the right number or verdict. | 7 - 7 / 8 | 8 - 8 / 8 |
| WCAG check, input and pointer | Finds 14 keyboard, pointer, gesture and motion failures in one small HTML page. | 39 - 39 / 39 | 39 - 39 / 39 |
| WCAG check, SwiftUI | Finds 8 failures in a SwiftUI list view, one of them in the app's Info.plist. | 19 - 19 / 22 | 22 - 22 / 22 |
| **Total** | | **229 - 289 / 332** | **321 - 332 / 332** |

**Scoring.** A planted problem earns 3, 2 or 1 points by severity when the answer names it at the right place with a correct reason; reporting a decoy costs points. GUIdance's own extras are not scored here: a result for every WCAG criterion, a rule and source for every finding, asking before risky changes. Model: Claude Sonnet 5.5 for both sides.

**Limits.** With the plugin, the first run of each test used GUIdance 1.6.0 to 1.10.0 and the other two 1.10.1. It lost points in two ways. Five review problems were missed (or half found) in one or two runs and found in the others: a table row that opens only on click, a low-contrast field border, a status shown by a coloured dot, a search field with no label and an 11px caption. And twice the Next.js WCAG check said a button had no focus indicator when it keeps one. Without the plugin, the score mostly depends on which files Claude happens to open: the landing-page review went from 19.5 to 54 the one time it read the stylesheet, and the MUI, shadcn and Next.js tests moved with the theme and global CSS files. GUIdance reads them every time. Both sides tie on the input and pointer check, where every problem sits in the one file named in the prompt, and the Vue review has the same range on both sides. GUIdance costs 2 to 17 times more per task, since it reads its rules and checks more files.

## Run the tests on another agent

These scores come from Claude only. The 12 tests above, their answer keys and the steps to run them by hand are in [bench/](../bench/README.md): copy a test's project to a scratch folder, run the GUIdance command for that test and, in a separate session without GUIdance, the plain-words prompt that asks for the same job; score both answers against the key, and post the scores with the [benchmark score template](https://github.com/Sladeck/GUIdance/issues/new?template=benchmark-score.yml). The steps are written for Codex, GitHub Copilot, Gemini CLI and other agents that read Agent Skills, and need no script; none of these has been run yet.

## Run the evals yourself

`evals/` holds test cases for `claude plugin eval`: a review, a WCAG check, a question, a build, a setup that must wait for the go-ahead, and two requests the skill should ignore (one unrelated, one a front-end bug that is not about design). Run them from the repository root; the build and setup cases need the Write and Edit tools:

```bash
claude plugin eval . --allow-tools Write Edit --judge-model sonnet
```

Each case runs three times with the plugin and three times without it, and every run is a model call on your account. Results go to `evals/results/`, which is not committed.

**Why a Sonnet judge.** Graders written in plain English are scored by a second model, the judge, which reads the answer and votes PASS or FAIL three times. The default judge is Haiku. On 2026-11-30 it failed correct GUIdance reviews in 5 of 9 votes: both planted problems were named, with the right ratio. The same case judged by Sonnet passed all 9. GUIdance's answers are long (counts, working, what the review leaves out), and Haiku loses track of them, so its scores can show a drop that is not there. Judging is a small part of a run's cost, so Sonnet adds only a few cents.

The two newest cases, run on 2026-11-30 with GUIdance 1.14.0, three runs per side:

| Case | What it checks | Without GUIdance | With GUIdance |
| --- | --- | --- | --- |
| `setup-waits-for-apply` | Told to go with its recommendations, setup still shows its plan and waits for the go-ahead before writing a file. | 0.33 (wrote 1 to 3 files in every run) | 1.00 |
| `ignores-frontend-bug` | A React bug with nothing to do with design is answered without loading the skill. | 1.00 | 1.00 |

Two graders added to existing cases, same date and version: `says-what-it-skips` (review) passed in 3 of 3 runs with GUIdance and 0 of 3 without; with a Sonnet judge the review case scores 1.00 with GUIdance and 0.67 without. `dialog-semantics` (build) passed in every run on both sides, so it guards against a regression but does not tell the two apart.

## Check the files

`python3 tools/check.py` checks that the skill's files agree with each other: file paths, source keys, the rule index against the rule files, the 55 WCAG criteria and their Rule lines, the plugin commands and the eval cases. It needs Python 3 only, changes nothing, and runs on every push (`.github/workflows/check.yml`).
