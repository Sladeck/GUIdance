# Contributing

Issues and pull requests are welcome. Before you open one, read the rules below. They decide most of what gets merged.

## The skill is text only

Everything in `skills/guidance/` is Markdown: commands, rules, sources and reference data. No scripts, no generated files, no dependencies.

- **Why.** GUIdance has to install and run the same way on every machine. We don't know what the person installing it has: Python, Node, a given version, or a sandbox that refuses to run code. Anything that needs a runtime or a package breaks the install for some users, or makes the skill behave differently from one machine to the next.
- **What this rules out in the skill folder:** scripts in any language, generated tables or files, preview pages, images, fonts, and anything that has to be installed.
- **What is allowed:** a reference can ask Claude to run a short command it writes itself, when that is clearly better than working by hand, as long as the same task can still be done in plain text when nothing can run. `references/data/colour/contrast.md` is the example: compute the ratios when code can run, work them out by hand otherwise.

## Outside the skill folder

Repository tooling is fine, because users never install it: `tools/`, `evals/` and `.github/`. Keep it to the standard library of one runtime.

Before a pull request, run:

```
python3 tools/check.py
```

It checks that file paths, source keys, the rule index and the WCAG criteria agree with each other. CI runs it on every push.

## Rules need sources

Every rule states a number or a behaviour, the sources behind it with their tier, and when to break it. The tiers and the conflict rule are in `skills/guidance/references/sources.md`. A new rule or a changed value needs a source in that file, with its link and the date you read it. Mark anything that is your own reading as judgment.

Scope is Latin-script interfaces read left to right: see `docs/scope.md`.

## Pull requests

- Open them against `main`. Installs come from `release`, which only the maintainer updates when shipping a version.
- One concern per pull request, or commits that each stand on their own.
- Leave `version` alone in both `.claude-plugin/plugin.json` and the root `plugin.json`. The maintainer sets them when merging, to the same number: `tools/check.py` fails when they differ.
- Say what you checked and what you could not check, such as evals you did not run.
