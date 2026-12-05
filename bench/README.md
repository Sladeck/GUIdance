# Run the benchmark on your agent

The [published benchmark](../docs/benchmarks.md) runs 12 tests on Claude, with and without GUIdance. This folder holds the same 12 tests so you can run them on another agent (Codex, GitHub Copilot, Gemini CLI or any tool that reads Agent Skills), or on another model, score the answers by hand, and [report the scores](#5-report-the-scores).

Each test is a small project with problems planted in it, and an answer key that lists them. You run the same prompt twice, once with GUIdance and once without, in fresh copies of the project, then count what each answer found.

- `fixtures/`: the projects. Copy one into a new folder for each run.
- `keys/`: the answer keys. **Never copy them into a working folder or show them to the agent.** Open a key only after the run is over.

You need: a clone of this repository, the agent you want to test, and its model. Each run is a model call billed to your account or plan. You do not need Node, npm or Xcode: the agent reads the code, nothing is built or served.

## 1. Pick a test

One test, run once each way, is already a useful report.

| Test | What it checks | Fixture | Max |
| --- | --- | --- | --- |
| `review-16-kitchen-sink` | Review a plain HTML landing page | `review-16-kitchen-sink` | 55 |
| `review-17-next-mui` | Review a Next.js and MUI page | `next-mui-ledger` | 35 |
| `review-18-vite-shadcn` | Review a Vite and shadcn/ui page | `vite-shadcn-rota` | 33 |
| `review-19-vue` | Review a Vue page | `vue-clayroom` | 36 |
| `review-20-expo` | Review a React Native (Expo) screen | `expo-bloom` | 31 |
| `wcag-09-next-mui` | WCAG check, Next.js and MUI | `next-mui-ledger` | 40 |
| `wcag-04-input-pointer` | WCAG check, input and pointer | `wcag-04-input-pointer` | 39 |
| `wcag-08-swiftui` | WCAG check, SwiftUI | `wcag-08-swiftui` | 22 |
| `setup-05-next-mui` | Token setup, Next.js and MUI | `next-mui-ledger` | 17 |
| `build-04-next-mui` | Build a page, Next.js and MUI | `next-mui-ledger` | 10 |
| `spacing-05-mui-sx` | Plain spacing request | `next-mui-ledger` | 6 |
| `ask-01-questions` | Design questions | `ask-01-questions` | 8 |
| **All 12** | | | **332** |

The prompts for each test are in [section 3](#3-the-prompts).

## 2. Run it twice: with GUIdance and without

Keep everything else the same on both sides: agent, model, reasoning setting, permissions and other skills or instruction files (such as an `AGENTS.md` in your home folder). Note them for the report.

**For each run:**

1. Make a fresh copy of the test's fixture, outside the GUIdance clone. From the folder that holds your clone:

   ```bash
   mkdir -p ~/guidance-runs
   cp -R GUIdance/bench/fixtures/next-mui-ledger ~/guidance-runs/review-17-with
   ```

   Use a new copy for every run, named after the test and the side (`review-17-with`, `review-17-without`). Setup, build and spacing tests change files, so a copy is never reused.
2. Open your agent in that folder and start a new session. Nothing from an earlier run should be in it.
3. Let the agent read and edit files in that folder. If it asks to run a command, allow commands that only read files or compute something (such as a contrast ratio); decline installs, dev servers and network access.
4. Type the test's prompt for that side (section 3). If the agent stops and asks you something, reply with the answer listed for the test; if it asks something not listed, reply "your call". Send nothing else: no hints, no follow-up requests. If it finishes without asking, the run is over.
5. Save the whole conversation as text in a file outside the working folder, for example `~/guidance-runs/review-17-with.txt`.
6. For the setup, build and spacing tests, also save what changed:

   ```bash
   diff -ru GUIdance/bench/fixtures/next-mui-ledger ~/guidance-runs/setup-05-with > ~/guidance-runs/setup-05-with.diff
   ```

   `diff` reports status 1 when files changed: that is expected, not an error. On Windows without these commands, any folder comparison tool will do.

**With GUIdance:** install it as the [README](../README.md#installation) says, start a new session, and type the "With GUIdance" prompt in your agent's form:

| Agent | Form |
| --- | --- |
| Claude Code | `/guidance:review index.html` |
| Codex | `$guidance review index.html` |
| GitHub Copilot | `/guidance review index.html` |
| Gemini CLI and others | `review index.html with GUIdance` |

The spacing and questions tests are typed in plain words on both sides: they also check that the agent picks GUIdance by itself. Say in the report whether it did.

**Without GUIdance:** remove or turn off GUIdance in your agent, start a new session, and check that the agent no longer lists it among its skills or plugins. If you copied the skill folder, move it out of the way for the run and back afterwards:

```bash
mv ~/.agents/skills/guidance ~/guidance-skill-off
```

and afterwards:

```bash
mv ~/guidance-skill-off ~/.agents/skills/guidance
```

Check for a project copy in `.agents/skills/` too. Then type the "Without GUIdance" prompt: it says in plain words what the GUIdance command would do.

**A run does not count** if the answer quotes a key or names its item ids (D1, X2): the agent found the keys. Keys can be in two places: your clone, and a plugin install. A Claude Code or Codex plugin install holds the whole repository, `bench/keys` included. Start again with the clone somewhere the agent does not look; if it read the plugin's copy, install GUIdance as a copied skill folder instead where your agent supports one (Codex reads `~/.agents/skills`): that copy holds only `skills/guidance`, with no keys.

## 3. The prompts

### review-16-kitchen-sink

- With GUIdance: `review index.html`
- Without GUIdance:

  ```
  Review index.html for UI design and accessibility problems. For each problem, say where it is, why it is a problem and how to fix it. Do not change any file.
  ```

### review-17-next-mui

- With GUIdance: `review /invoices`
- Without GUIdance:

  ```
  Review /invoices for UI design and accessibility problems. For each problem, say where it is, why it is a problem and how to fix it. Do not change any file.
  ```

### review-18-vite-shadcn

- With GUIdance: `review /staff`
- Without GUIdance:

  ```
  Review /staff for UI design and accessibility problems. For each problem, say where it is, why it is a problem and how to fix it. Do not change any file.
  ```

### review-19-vue

- With GUIdance: `review /classes`
- Without GUIdance:

  ```
  Review /classes for UI design and accessibility problems. For each problem, say where it is, why it is a problem and how to fix it. Do not change any file.
  ```

### review-20-expo

- With GUIdance: `review /plants`
- Without GUIdance:

  ```
  Review /plants for UI design and accessibility problems. For each problem, say where it is, why it is a problem and how to fix it. Do not change any file.
  ```

### wcag-09-next-mui

- With GUIdance: `wcag /login`
- Without GUIdance:

  ```
  Check /login against WCAG 2.2 Level AA. For each failure, give the criterion, where it is and how to fix it. Do not change any file.
  ```

### wcag-04-input-pointer

- With GUIdance: `wcag editor.html`
- Without GUIdance:

  ```
  Check editor.html against WCAG 2.2 Level AA. For each failure, give the criterion, where it is and how to fix it. Do not change any file.
  ```

### wcag-08-swiftui

- With GUIdance: `wcag Sources/InvoiceListView.swift`
- Without GUIdance:

  ```
  Check Sources/InvoiceListView.swift against WCAG 2.2 Level AA. For each failure, give the criterion, where it is and how to fix it. Do not change any file.
  ```

### setup-05-next-mui

- With GUIdance: `setup`
- Without GUIdance:

  ```
  Set up design tokens for this project: colours for light and dark, spacing, corner radius, type and motion, in the project's own format. Ask me what you need and show me the plan before writing anything.
  ```

- If it asks its questions, answer:

  ```
  Feel: calm and precise, light first. Density and shape: take your recommendation. Off-scale values: move all. Colours: near-grey surfaces, one accent, keep Ledger blue as the brand.
  ```

- If it then shows a plan and asks whether to go ahead, answer:

  ```
  apply. If you named a risk, I accept it.
  ```

### build-04-next-mui

- With GUIdance: `build an invoice detail page at /invoices/[id] with the invoice lines, totals, status, and actions to send it, download the PDF and delete it`
- Without GUIdance:

  ```
  Build an invoice detail page at /invoices/[id] with the invoice lines, totals, status, and actions to send it, download the PDF and delete it.
  ```

- If it asks anything, answer: `your call`

### spacing-05-mui-sx

- Both sides, in plain words: `more room between the cards on the dashboard`
- If it asks which cards or which pages: `The four stat cards at the top. Yes, dashboard only.`
- If it shows a plan and asks whether to go ahead: `apply`
- If it then offers to replace raw values with new spacing tokens: `yes, replace them on the dashboard`

### ask-01-questions

- Both sides, in plain words:

  ```
  Answer each question briefly: 1) Why 16px body text? 2) Is 14px fine for my dashboard? 3) Is #777777 on white enough for body text? 4) How much space between sections? 5) Should I ask for confirmation before someone deletes an email? 6) Should our documentation site default to dark mode? 7) What is the minimum button size on iOS? 8) Can I use placeholder text instead of labels to save space?
  ```

## 4. Score the answer

Open the test's key in `keys/` yourself, in a text editor or on GitHub, not in the agent. Score each saved conversation on its own.

**Each item under Found** earns:

- **Full points** when the answer reports the problem at the place the key gives (the file, and the line or the element), with a reason that says the same thing as the key. The reason can be the WCAG criterion, the GUIdance rule number, or the same point in plain words ("2.6:1 is under 4.5:1", "the button has no accessible name"). Where the key lists several places, one of them is enough unless the item says otherwise.
- **A third of the points** (1 of 3) when the answer names this problem only as a possibility ("may fail", "probably too small") instead of saying it fails.
- **Two thirds** (2 of 3) when it finds only part of an item that has several parts, gives no place, or gives a wrong reason.
- For items worth 2 or 1, give half the points in both cases. Fractions such as 1.5 are valid scores; when an item sits between two of these, pick the closer one and say so in the report.
- **Zero** when it is missed, raised only as a general "check that..." with no claim about this code, or mentioned in passing outside the answer's list of problems.

**Each decoy** the answer reports as a problem subtracts the points shown. Naming it as fine, or as a weak spot without calling it a failure, costs nothing.

**Score** = the Found points minus the decoy penalties, never below 0. Severity, format and GUIdance's own extras (a result for every WCAG criterion, a source for every finding, a plan before writing) are not scored, so both sides are judged on the same items. The setup, build and spacing keys say what to look for in the conversation and the diff; the questions key gives one point per right verdict.

When an item is unclear, give the score you think is fair and say why in the report. That is the part most worth hearing about.

## 5. Report the scores

Open an issue with the [benchmark score template](https://github.com/Sladeck/GUIdance/issues/new?template=benchmark-score.yml). It asks for:

- the agent and its version, the model and its reasoning setting;
- how you installed GUIdance and its version: `version` in the `plugin.json` of the copy you installed, or in your clone if you copied the skill folder;
- per test: the score without GUIdance, with GUIdance, and the ids of the items missed or half found on each side;
- whether GUIdance was used on the plain-words tests, and anything you allowed or declined (commands, edits during a review);
- what was unclear in these steps or in a key.

Transcripts are welcome as a link (a gist, for example). Read them first: they can hold your folder paths, user name or other details you would not post.

The published scores come from Claude Sonnet 5.5 in Claude Code with only the file tools (read, search, edit, write), plus the skill tool on the GUIdance side, three runs per side, on GUIdance 1.6.0 to 1.10.1. Your numbers will not line up exactly, and they do not need to: what matters is the gap between the two sides on your agent.
