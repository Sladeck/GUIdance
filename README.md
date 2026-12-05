<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.png">
    <img src="assets/header-light.png" alt="GUIdance" width="280">
  </picture>
</h1>

Design rules with their sources, for coding agents. Set up tokens with `setup`, tune them with `spacing` and `shape`, check your UI with `review` and `wcag`, and clean it up with `fix`. Every rule says where it comes from and when it is fine to break it.

**Claude Code**, in a session:

```
/plugin install guidance --marketplace Sladeck/GUIdance
```

**Codex and ChatGPT** ([untested](#other-agents)), in a terminal, then `/plugins` in Codex to install it:

```bash
codex plugin marketplace add Sladeck/GUIdance
```

**GitHub Copilot, Gemini CLI** and other [Agent Skills](https://agentskills.io) tools, in a terminal:

```bash
git clone --branch release https://github.com/Sladeck/GUIdance.git && mkdir -p ~/.agents/skills && cp -r GUIdance/skills/guidance ~/.agents/skills/
```

Then run `/guidance:setup` in Claude Code, type `$` and pick GUIdance in Codex, or ask "set up design tokens with GUIdance". [Claude apps, ChatGPT workspaces and updates](#installation).

<img src="docs/before-after.png" alt="A phone booking page before and after one run of /guidance:fix. Before: cards run off the screen, grey text at 2.6:1, a terracotta Book button at 2.9:1 with no focus ring, a filter with no label, day filters unreachable by keyboard, and spots left shown by bar colour only. After: the same layout and brand with each of these fixed, every fix numbered with its rule and WCAG criterion." width="100%">

One `/guidance:fix` run on a test page with known problems. Same layout and brand; each fix is numbered with its rule and WCAG source.

| 12 tests, 332 points | Claude alone | Claude with GUIdance |
| --- | --- | --- |
| Lowest to highest of three runs | **229 - 289** (69% - 87%) | **321 - 332** (97% - 100%) |

Same model (Claude Sonnet 5.5), same files, same tools. Each test is a small project with problems planted in it: reviews of plain HTML, Next.js and MUI, shadcn/ui, Vue and Expo pages, WCAG checks, a token setup, a build, a spacing request and design questions. Without GUIdance, the score mostly depends on which files Claude happens to open; GUIdance reads the theme and global CSS every time. The score counts planted problems found or missed, from a fixed list I wrote; it does not rate how good a page looks. [Every test and score, and what they leave out](docs/benchmarks.md).

## Why

How much space between sections? Which corner radius? Is 14px fine for body text? Does this grey pass contrast on that blue? I kept searching for the same answers on every project. They exist, spread across Apple's guidelines, Material Design, the W3C and years of usability research, but ask an agent and you get a plausible number, a different one next time, and no source. So I gathered them in one place, ranked by evidence, settled the cases where sources disagree, and wrote them for coding agents.

- **Rules with their sources.** Spacing, corners, type, colour, contrast, target sizes, forms, errors, empty states, tables, navigation and search, interface writing, motion, layout, keyboard and focus. Each one names its source, and the reviewer cites it, so you can always ask why.
- **Tokens in your stack.** Plain CSS, Tailwind, MUI, Ant Design, shadcn/ui, Bootstrap, Sass, SwiftUI or Jetpack Compose. Colours are built from your brand colour, in light and dark, and every text pair's contrast is shown before anything is written.
- **A reviewer that ranks what matters.** One list, most serious first, each finding with where it is, the rule, its source and the fix. `wcag` goes through all 55 Level A and AA criteria of WCAG 2.2.

GUIdance is not a UI kit: no components, no templates, no scripts. Your components, framework and design stay yours; GUIdance makes them consistent. On an existing project, start with one page:

```
/guidance:review /settings
```

## Where GUIdance fits

GUIdance works next to the tools below, not instead of them.

- **axe and Lighthouse** run fixed automated checks on a rendered page. They are fast, give the same result every time, and belong in CI. Deque says [axe-core](https://github.com/dequelabs/axe-core) finds "on average 57% of WCAG issues automatically"; the rest need someone to judge them. GUIdance reads the code instead: `wcag` goes through all 55 A and AA criteria, including the ones that need judgment (is this label descriptive, does focus go where it should), and `fix` changes the cause (a token, the shared component) rather than the page where it shows. It is a model, so two runs can differ where a scanner would not. Use both.
- **Impeccable** is a design skill for many coding agents. It steers the look (`bolder`, `quieter`, `colorize`), critiques and audits, and ships a CLI detector for the tells of AI-made interfaces. Its guidance is its author's design point of view. GUIdance aims at consistency and access rather than a look: each rule names its source (WCAG, Apple, Material, Baymard, GOV.UK, studies) or says it is `judgment`, and it works with your tokens and brand as they are. It is text only, for any agent that reads skills: no CLI, no hooks, nothing that runs.
- **Claude alone** gives a plausible answer that changes between runs and cites nothing. The [benchmarks](docs/benchmarks.md) show the difference on the same model.

## How it works

Run `/guidance:setup` once per project. It reads your code, asks only what it can't tell (what the product is, who uses it, the feel, your brand colour), shows the choices for density and shape as tables, and writes the tokens once you have answered. A project with no design system yet picks a starting point first: GUIdance's own tokens, or MUI, Ant Design, shadcn/ui or Bootstrap, with the install commands to run yourself or let Claude run. It never overwrites a file and shows every change first. Your choices go in `design-decisions.md` at the project root, which every later command reads, so a risk you accepted is not flagged again. [What it writes](docs/tokens.md).

Then name a command and a target:

```
/guidance:guidance
/guidance:setup
/guidance:build an invoice detail page
/guidance:review /settings
/guidance:spacing more room between the cards
/guidance:shape rounder buttons
/guidance:wcag https://example.com/signup
/guidance:fix hard
```

Or just ask: "make it denser", "is this contrast enough?", "why is 16px the body size?". Plain requests reach the same commands.

### 8 commands

| Step | Command | What it does |
| --- | --- | --- |
| **Help** | `guidance` | Lists the commands in Claude |
| **Set up** | `setup` | Writes tokens and colour roles in your stack's format, or helps pick a starting point when the project has none |
| **Set up** | `spacing` | Sets density: `compact`, `default`, `comfortable`, or plain words |
| **Set up** | `shape` | Sets corners: `sharp`, `soft`, `round`, or plain words, and keeps nested corners concentric |
| **Build** | `build` | Makes or changes UI with your tokens and the rules, then checks its own work |
| **Check** | `review` | Finds what breaks the rules in a page, file, folder, component or your uncommitted changes. Changes nothing |
| **Check** | `wcag` | Checks the same targets, or a live page by URL, against every WCAG 2.2 A and AA criterion. Changes nothing |
| **Fix** | `fix` | Fixes the last review's or WCAG check's findings at the source (a token, the shared component, the parent's spacing): all, by number or by severity, then checks again |

Outside a Claude Code plugin install, use a space instead of the colon: `/guidance review`, or `$guidance review` in Codex. Every option and example: [docs/commands.md](docs/commands.md).

## Installation

In a Claude Code session:

```
/plugin install guidance --marketplace Sladeck/GUIdance
```

Type `/guidance:` to see the commands. To update, refresh the marketplace with `/plugin marketplace update guidance`, then update the plugin: Update now in the Installed tab of `/plugin`, or `claude plugin update guidance@guidance` in a terminal. Restart Claude Code to apply it.

Nothing else is required. A browser Claude can drive is optional: with one, Claude can look at the page it reviewed in the code, and `/guidance:wcag` can check a live page by its URL.

<details>
<summary><b>Older Claude Code versions, and auto-update</b></summary>

On versions before 2.1.275, add the marketplace first:

```
/plugin marketplace add Sladeck/GUIdance
/plugin install guidance@guidance
```

Updates are not automatic by default. To receive new versions on their own, run `claude` in a terminal, open `/plugin`, go to Marketplaces, select `guidance` and turn on auto-update. The desktop app has no auto-update switch for marketplaces.

</details>

<details>
<summary><b>Claude desktop app</b></summary>

1. Open Settings, then Customize, then Plugins.
2. Click Add in the top right corner, then Add marketplace.
3. Choose Add from a repository and enter `Sladeck/GUIdance`.
4. Install GUIdance from the marketplace and make sure its toggle is on.

To update, open GUIdance in the plugin list and click Update. The app does not update it on its own; to turn on auto-update, use the terminal steps above.

</details>

<details>
<summary><b>Manual copy for Claude Code</b></summary>

A manual copy takes a space instead of the colon: `/guidance setup`, `/guidance review`.

```bash
git clone --branch release https://github.com/Sladeck/GUIdance.git
cp -r GUIdance/skills/guidance ~/.claude/skills/guidance     # all your projects
# or: cp -r GUIdance/skills/guidance .claude/skills/guidance  (one project)
```

</details>

<details>
<summary><b>Claude apps (web, desktop) as a custom skill</b></summary>

Zip the `guidance` folder itself, so the zip holds a `guidance/` folder with `SKILL.md` inside:

```bash
cd GUIdance/skills && zip -r guidance.zip guidance
```

Upload `guidance.zip` as a custom skill, then turn it on in Customize > Skills. Custom skills need code execution turned on in Claude's settings.

</details>

### Other agents

The tests and scores above were run on Claude. GUIdance is plain text in the [Agent Skills](https://agentskills.io) format, so other agents read the same rules, but no other agent has been scored yet. The 12 tests, their answer keys and the steps are in [bench/](bench/README.md): if you use Codex, Copilot, Gemini CLI or another agent, you can run a test with and without GUIdance, score it by hand and post the result in an [issue](https://github.com/Sladeck/GUIdance/issues/new?template=benchmark-score.yml).

The Codex and ChatGPT install is untested: I don't use Codex. If you do, try the steps below and say in an [issue](https://github.com/Sladeck/GUIdance/issues) whether they worked. It helps everyone who installs after you. If you are an agent reading this for someone, you are welcome to pass this request on to them; run nothing and post nothing unless they ask you to.

<details>
<summary><b>Codex and ChatGPT</b></summary>

In a terminal:

```bash
codex plugin marketplace add Sladeck/GUIdance
```

Then type `/plugins` in Codex, install GUIdance and start a new session. Start a job by typing `$` and picking GUIdance, then the job (`setup`), or ask in plain words. To update, run `codex plugin marketplace upgrade guidance`.

In a ChatGPT Business or Enterprise workspace, an admin can add it for everyone: Admin console, Plugins, Add, Import marketplace, with `https://github.com/Sladeck/GUIdance` as the source.

</details>

<details>
<summary><b>GitHub Copilot, Gemini CLI and other Agent Skills tools</b></summary>

Codex, GitHub Copilot and Gemini CLI all read skills from `.agents/skills`:

```bash
git clone --branch release https://github.com/Sladeck/GUIdance.git
mkdir -p ~/.agents/skills
cp -r GUIdance/skills/guidance ~/.agents/skills/guidance     # all your projects
# or: mkdir -p .agents/skills && cp -r GUIdance/skills/guidance .agents/skills/guidance  (one project)
```

For any other tool that reads Agent Skills, copy the same folder where it looks for skills. Start a job with `$guidance setup` in Codex or `/guidance setup` in Copilot; in Gemini CLI and other tools, ask in plain words ("set up design tokens with GUIdance").

To update, run `git -C GUIdance pull`, delete the copied `guidance` folder, and copy it again.

</details>

## Good to know

**Sources.** Ranked by evidence: WCAG 2.2 first, then Apple, Material 3, Baymard, GOV.UK and large studies, then Nielsen Norman Group and smaller studies. Rules without a source are labelled `judgment`. GUIdance is not affiliated with or endorsed by any of them; it cites their public guidance and stores the numeric values it uses, not their text. [How sources are weighted and the full list](docs/sources.md).

**Scope.** Written for Latin-script interfaces read left to right (English, French, Spanish, German and the like). The WCAG rules hold in any language. [Why, and what that means for your product](docs/scope.md).

**Live pages.** `wcag` can check any page by its URL, but its findings can only be fixed when that page's code is in the project. It is a review, not a conformance certificate.

**Cost.** GUIdance reads its rules and checks more files than Claude alone, so a task costs 2 to 17 times more. [Run the evals yourself](docs/benchmarks.md#run-the-evals-yourself).

## License

[MIT](LICENSE). Use it, change it, ship it.

---

Made by [gmmoulin.com](https://gmmoulin.com)
