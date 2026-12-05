#!/usr/bin/env python3
"""Checks that the skill's files agree with each other. Standard library only.

Run from the repository root:  python3 tools/check.py

It only reads files; it changes nothing. Exit code 1
when a check fails. What it checks:

 1. SKILL.md has a name and a description within the 1024-character limit.
 2. Every .md path a skill file names in backticks exists.
 3. Every source key cited in brackets has a row in references/sources.md.
 4. The rule index (references/rules.md) and the section files list the same rules,
    with the same titles and severities; every "rule N.N" mentioned exists.
 5. references/data/wcag-criteria.md holds exactly the 31 Level A and 24 Level AA
    criteria of WCAG 2.2, and each Rule line points at an existing rule.
 6. Each plugin command in commands/ has its file in skills/guidance/commands/.
 7. Each eval case has a prompt and at least one grader.
 8. plugin.json (Agent Plugins, for Codex and ChatGPT) and .agents/plugins/marketplace.json
    are valid, and plugin.json has the same name and version as .claude-plugin/plugin.json.
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKILL = os.path.join(ROOT, "skills", "guidance")
failures = []


def read(path):
    with io.open(path, encoding="utf-8") as f:
        return f.read()


def rel(path):
    return os.path.relpath(path, SKILL).replace("\\", "/")


def fail(message):
    failures.append(message)


def order(number):
    return tuple(int(part) for part in number.split("."))


skill_files = []
for folder, _, names in os.walk(SKILL):
    for file_name in names:
        if file_name.endswith(".md"):
            skill_files.append(os.path.join(folder, file_name))
skill_files.sort()

# 1. frontmatter
skill_md = read(os.path.join(SKILL, "SKILL.md"))
front = re.match(r"---\n(.*?)\n---\n", skill_md, re.S)
if not front:
    fail("SKILL.md: no frontmatter")
else:
    name = re.search(r"^name: (.*)$", front.group(1), re.M)
    description = re.search(r"^description: (.*)$", front.group(1), re.M)
    if not name or name.group(1).strip() != "guidance":
        fail("SKILL.md: name is not 'guidance'")
    if not description:
        fail("SKILL.md: no description")
    else:
        text = description.group(1)
        if len(text) > 1024:
            fail("SKILL.md: description is %d characters, over 1024" % len(text))
        if ": " in text or " #" in text:
            fail("SKILL.md: unquoted description holds ': ' or ' #', which YAML reads as structure")
if skill_md.count("\n") > 500:
    fail("SKILL.md: over 500 lines")

# 2. paths named in backticks
SEARCH = ["", "references", "references/rules", "references/formats", "references/data",
          "references/data/colour", "references/data/scales"]
for path in skill_files:
    for ref in set(re.findall(r"`([^`\s]*?\.md)`", read(path))):
        if "<" in ref or "*" in ref or os.path.basename(ref) in ("design-decisions.md", "DESIGN.md", "PRODUCT.md"):
            continue
        places = [os.path.join(os.path.dirname(path), ref)] + [os.path.join(SKILL, s, ref) for s in SEARCH]
        if not any(os.path.exists(p) for p in places):
            fail("%s: names a file that does not exist: %s" % (rel(path), ref))

# 3. source keys
sources = read(os.path.join(SKILL, "references", "sources.md"))
defined = set(re.findall(r"^\| ([A-Z0-9][A-Z0-9.-]*) \|", sources, re.M))
for path in skill_files:
    if path.endswith("sources.md"):
        continue
    for bracket in re.findall(r"\[([^\[\]]+)\]", read(path)):
        for key in re.findall(r"\b([A-Z][A-Z0-9]*(?:-[A-Z0-9.]+)+)\b", bracket):
            if key in defined or key == "S-AAA":
                continue
            if re.fullmatch(r"WCAG-\d+\.\d+\.\d+", key):
                continue  # criteria without a row: sources.md, Notes
            fail("%s: source key with no row in sources.md: %s" % (rel(path), key))

# 4. rules: index against section files
sections = {}
for path in skill_files:
    if "/rules/" in path.replace("\\", "/"):
        for number, title, severity in re.findall(r"^\*\*(\d+\.\d+) (.+?)\*\* \((.+?)\) \[", read(path), re.M):
            sections[number] = (title, severity)
index_text = read(os.path.join(SKILL, "references", "rules.md"))
index = {}
for line in index_text.split("## Rules by section", 1)[1].strip().splitlines():
    for item in re.sub(r"^\d+\. ", "", line).split(" · "):
        match = re.match(r"(\d+\.\d+) (.+?) \((.+)\)$", item.strip())
        if match:
            index[match.group(1)] = (match.group(2), match.group(3))
        else:
            fail("rules.md: cannot read index item: %s" % item[:60])
for number in sorted(set(index) ^ set(sections), key=order):
    fail("rule %s is in the index or in a section file, not both" % number)
for number in sorted(set(index) & set(sections), key=order):
    if index[number] != sections[number]:
        fail("rule %s: the index says '%s (%s)', its file says '%s (%s)'"
             % ((number,) + index[number] + sections[number]))
for path in skill_files:
    text = read(path)
    for group in re.findall(r"\b[Rr]ules? ((?:\d+\.\d+(?:, | and | or | to )?)+)", text):
        for number in re.findall(r"\d+\.\d+", group):
            if number not in sections:
                fail("%s: mentions rule %s, which does not exist" % (rel(path), number))
    if path.endswith("checklist.md"):
        for number in re.findall(r"[(;,] ?(\d+\.\d+)(?=[,;)])", text):
            if number not in sections:
                fail("checklist.md: names rule %s, which does not exist" % number)

# 5. WCAG criteria
LEVEL_A = ("1.1.1 1.2.1 1.2.2 1.2.3 1.3.1 1.3.2 1.3.3 1.4.1 1.4.2 2.1.1 2.1.2 2.1.4 2.2.1 2.2.2 2.3.1 "
           "2.4.1 2.4.2 2.4.3 2.4.4 2.5.1 2.5.2 2.5.3 2.5.4 3.1.1 3.2.1 3.2.2 3.2.6 3.3.1 3.3.2 3.3.7 4.1.2").split()
LEVEL_AA = ("1.2.4 1.2.5 1.3.4 1.3.5 1.4.3 1.4.4 1.4.5 1.4.10 1.4.11 1.4.12 1.4.13 2.4.5 2.4.6 2.4.7 "
            "2.4.11 2.5.7 2.5.8 3.1.2 3.2.3 3.2.4 3.3.3 3.3.4 3.3.8 4.1.3").split()
criteria_text = read(os.path.join(SKILL, "references", "data", "wcag-criteria.md"))
found = dict(re.findall(r"^### (\d+\.\d+\.\d+) .+? \((A|AA)\)", criteria_text, re.M))
for number, level in [(n, "A") for n in LEVEL_A] + [(n, "AA") for n in LEVEL_AA]:
    if found.get(number) != level:
        fail("wcag-criteria.md: %s should be Level %s, found %s" % (number, level, found.get(number)))
for number in found:
    if number not in LEVEL_A and number not in LEVEL_AA:
        fail("wcag-criteria.md: %s is not a Level A or AA criterion of WCAG 2.2" % number)
for number, body in re.findall(r"^### (\d+\.\d+\.\d+).*?\n(.*?)(?=^### |\Z)", criteria_text, re.M | re.S):
    for rule_line in re.findall(r"^- Rule: (.*)$", body, re.M):
        for rule in re.findall(r"(?<![\d.])(\d+\.\d+)(?![\d.]*\d)", rule_line):
            if rule not in sections:
                fail("wcag-criteria.md: %s points at rule %s, which does not exist" % (number, rule))

# 6. plugin commands
for stub in sorted(os.listdir(os.path.join(ROOT, "commands"))):
    if not os.path.exists(os.path.join(SKILL, "commands", stub)):
        fail("commands/%s has no skills/guidance/commands/%s" % (stub, stub))
manifests = {}
for path in (".claude-plugin/plugin.json", ".claude-plugin/marketplace.json",
             "plugin.json", ".agents/plugins/marketplace.json"):
    try:
        manifests[path] = json.loads(read(os.path.join(ROOT, path)))
    except (IOError, OSError, ValueError) as err:
        fail("%s: missing or invalid JSON: %s" % (path, err))

# 8. manifests for other agents agree with the Claude one
claude, portable = manifests.get(".claude-plugin/plugin.json"), manifests.get("plugin.json")
if claude and portable:
    if portable.get("version") != claude.get("version"):
        fail("plugin.json version %s differs from .claude-plugin/plugin.json version %s"
             % (portable.get("version"), claude.get("version")))
    if portable.get("name") != claude.get("name"):
        fail("plugin.json name differs from .claude-plugin/plugin.json name")
if portable:
    # Agent Plugins 1.0.0: closed schema, $schema and name required
    allowed = {"$schema", "name", "version", "description", "author", "homepage",
               "repository", "license", "keywords", "extensions"}
    for key in sorted(set(portable) - allowed):
        fail("plugin.json: '%s' is not an Agent Plugins field; put it under extensions" % key)
    if portable.get("$schema") != "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json":
        fail("plugin.json: $schema is not the Agent Plugins 1.0.0 schema")
    if not re.fullmatch(r"(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?", portable.get("name", "")):
        fail("plugin.json: name does not match the Agent Plugins name pattern")
    extensions = portable.get("extensions", {})
    if not isinstance(extensions, dict) or not all(isinstance(v, dict) for v in extensions.values()):
        fail("plugin.json: extensions must be an object of objects")
        extensions = {}
    interface = extensions.get("com.openai", {}).get("interface", {})
    for key in ("composerIcon", "logo"):
        if key in interface and not os.path.exists(os.path.join(ROOT, interface[key])):
            fail("plugin.json: %s file does not exist: %s" % (key, interface[key]))
market = manifests.get(".agents/plugins/marketplace.json")
if market:
    if not market.get("name") or not market.get("interface", {}).get("displayName"):
        fail(".agents/plugins/marketplace.json: needs a name and interface.displayName")
    for entry in market.get("plugins", []):
        for key in ("name", "source", "policy", "category"):
            if key not in entry:
                fail(".agents/plugins/marketplace.json: plugin entry has no %s" % key)
        policy = entry.get("policy", {})
        if not policy.get("installation") or not policy.get("authentication"):
            fail(".agents/plugins/marketplace.json: policy needs installation and authentication")

# 7. evals
evals = os.path.join(ROOT, "evals")
cases = 0
for case in sorted(os.listdir(evals)):
    folder = os.path.join(evals, case)
    if not os.path.isdir(folder) or case == "results":
        continue
    cases += 1
    if not os.path.exists(os.path.join(folder, "prompt.md")):
        fail("evals/%s: no prompt.md" % case)
    graders = os.path.join(folder, "graders")
    if not os.path.isdir(graders) or not [g for g in os.listdir(graders) if g.endswith(".md")]:
        fail("evals/%s: no grader" % case)

if failures:
    print("%d problem(s):" % len(failures))
    for message in failures:
        print("  - " + message)
    sys.exit(1)
print("ok: %d skill files, %d rules, %d WCAG criteria, %d source keys, %d eval cases"
      % (len(skill_files), len(sections), len(found), len(defined), cases))
