Use the design guide as below:

--

---

title: "How to stop AI slop: 18 skills tested on 1,100 AI-built sites | daily.dev"
url: https://daily.dev/slop-bench/
description: "Want an AI-built site that doesn't look AI-made? We tested 18 anti-slop skills on 1,100 sites in Claude Code and Codex. See what worked on each model and get the setup in one prompt."
lastUpdated: "2026-12-15"
llmsTxt: https://daily.dev/llms.txt

---

No skill wins everywhere. The one that ranks #2 on Codex makes Claude worse than installing nothing. What worked best was boring: a newer model, and one line of text in the file your agent reads first (CLAUDE.md or AGENTS.md).

A free checker called Design Slop Cop looks for 14 things that make a site look AI-made, like a pill badge above the headline, a row of giant stats or a purple gradient. The score is how many of the 14 it found, out of 100: 2 found is 14, none found is 0. Lower is better.

## Best setup per model

- **Claude Opus 5.5** (Claude Code): best setup [unslop (heydamir)](https://github.com/heydamir/unslop) (5.4). The one-line prompt scores 8.5, no skill 12.5.
- **GPT-6.2 Sol** (Codex): best setup [Google DESIGN.md spec (write, lint, build)](https://github.com/google-labs-code/design.md) (7.3). The one-line prompt scores 18.8, no skill 19.0.
- **Claude Fable 5.2** (Claude Code): we tested only no skill and the one-line prompt. Best of those: One-line prompt (5.3). Skills were not tested on this model. On Claude Opus 5.5, the best skill was [unslop (heydamir)](https://github.com/heydamir/unslop) (5.4), but the same skill often ranked very differently on Claude Opus 5.5 and GPT-6.2 Sol, so it may not hold on this model.
- **GPT-6.3 Astra** (Codex): we tested only no skill and the one-line prompt. Best of those: No skill (9.3). Skills were not tested on this model. On GPT-6.2 Sol, the best skill was [Google DESIGN.md spec (write, lint, build)](https://github.com/google-labs-code/design.md) (7.3), but the same skill often ranked very differently on Claude Opus 5.5 and GPT-6.2 Sol, so it may not hold on this model.

For a model that is not in this bench, use the row of the closest model from the same lab, and check this page again when newer results land.

The one-line prompt is a single rule in CLAUDE.md or AGENTS.md: "Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining."

## The setup prompt

Paste this into Claude Code, Codex or another coding agent.

```text
Make sure nothing you build for me looks AI-made.

1. Read daily.dev/slop-bench.md and set up what tested best for the model you run on. Ask me before you install anything.
2. Add these rules to your global CLAUDE.md or AGENTS.md: "Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining." and "Never invent testimonials, logos, user counts or stats."
3. Before you call a page done, check it with Design Slop Cop and fix what it finds.
4. Connect daily.dev, and every week check it for new anti-slop skills and AI design tells. Tell me if my setup should change.
```

## How each step of the setup prompt works

What we learned running the setup prompt above with Claude Code and Codex. It only covers what the user asked for in that prompt.

1. **Pick the setup.** The row is the model the agent runs on, under "Best setup per model" above. Agents often don't know their exact version (Codex may only say "GPT-6"), so the user picks the row when that's unclear; a model that isn't listed uses the closest one from the same lab, and the user should hear that. When a skill wins, the user sees its slop score and cost per page next to the one-line rule and chooses.
2. **Check it before installing.** Its SKILL.md and any scripts it ships get read first, and anything risky (sending data out, deleting files, changing settings outside the project) goes to the user. Then it installs the way its README says. Some winners, like Google DESIGN.md, are a tool with no SKILL.md; the same check applies to its package.
3. **Add the two rules.** The prompt asks for the global file, since it covers everything the agent builds: ~/.claude/CLAUDE.md for Claude Code or ~/.codex/AGENTS.md for Codex, not a project file. The user sees the change before it's saved. If a page needs testimonials, logos or stats the user didn't give, that part is left out and the user is told.
4. **Check pages with Slop Cop.** Slop Cop checks a URL, so it needs the dev server running or a preview link. The command is `npx github:AdrianKrebs/design-slop-cop <url>`; the first run downloads a browser, which takes a minute or two. Fix what it flags and run it again. It's a check, not a goal: about 5 to 10% of its flags are wrong, so a fix that would make the page worse is skipped.
5. **Connect daily.dev.** https://daily.dev/agents/onboarding.md has the steps. Sign-in needs the user in a browser, so the agent shares the link, ends its turn and waits for the user to say they've signed in, instead of polling in the background. Then it follows the ui-design, ui-ux, design-tools, ai-agents tags.
6. **Check every week.** It's a scheduled task in the user's client that still runs after a restart (each client offers something different; Claude Code has /schedule). Where there's none, the user gets one line to run instead. Each run reads daily.dev/slop-bench.md again, checks the daily.dev feeds for those tags, searches daily.dev for anti-slop skills and AI design tells from the last week, and compares them with what's installed. It reports only when the setup should change, and installs nothing without asking. The daily-dev-routine skill is a reading brief, not this check.

## Rankings

Average Slop Cop score over 25 pages per setup (5 page types: landing, pricing, dashboard, sign-up, docs home; 5 runs each). Lower is better. "vs no skill" above 0 means the setup left more AI tells than the same model with nothing installed.

### Claude Opus 5.5 in Claude Code

| #   | Setup                                                                                                       | Slop score | vs no skill | Invented a claim | Cost / page |
| --- | ----------------------------------------------------------------------------------------------------------- | ---------- | ----------- | ---------------- | ----------- |
| 1   | [unslop (heydamir)](https://github.com/heydamir/unslop)                                                     | 5.4        | -7.1        | 0%               | $1.38       |
| 2   | [anti-ui-slop (UIZZE)](https://github.com/github/awesome-copilot)                                           | 5.9        | -6.6        | 0%               | $0.73       |
| 3   | [Emil Kowalski's skills](https://github.com/emilkowalski/skills)                                            | 7.0        | -5.5        | 0%               | $1.03       |
| 4   | [Refero skill](https://github.com/referodesign/refero_skill)                                                | 7.0        | -5.5        | 0%               | $0.97       |
| 5   | [frontend-design-deslop (samber)](https://github.com/samber/cc-skills)                                      | 7.3        | -5.2        | 0%               | $1.45       |
| 6   | [ui-skills (ibelick)](https://github.com/ibelick/ui-skills)                                                 | 8.4        | -4.1        | 0%               | $0.71       |
| 7   | [Unslop UI playbook](https://github.com/JCarterJohnson/vibecoded-design-tells)                              | 8.4        | -4.1        | 0%               | $0.80       |
| 8   | [One-line prompt (@luinlee)](https://x.com/luinlee/status/2113085361836744764)                              | 8.5        | -4.0        | 0%               | $0.47       |
| 9   | [Google Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/get-started)             | 9.8        | -2.6        | 0%               | $1.12       |
| 10  | [Hallmark](https://github.com/Nutlope/hallmark)                                                             | 10.1       | -2.4        | 8%               | $2.15       |
| 11  | [huashu-design](https://github.com/alchaincyf/huashu-design)                                                | 10.4       | -2.1        | 0%               | $1.37       |
| 12  | [Anthropic frontend-design](https://github.com/anthropics/claude-plugins-official)                          | 10.7       | -1.8        | 0%               | $0.83       |
| 13  | [Google DESIGN.md spec (write, lint, build)](https://github.com/google-labs-code/design.md)                 | 11.6       | -0.9        | 0%               | $1.36       |
| 14  | No skill                                                                                                    | 12.5       | 0.0         | 0%               | $0.60       |
| 15  | [tastemaker](https://github.com/codeswithroh/tastemaker)                                                    | 13.6       | +1.1        | 0%               | $2.34       |
| 16  | [Impeccable](https://github.com/pbakaus/impeccable)                                                         | 14.1       | +1.6        | 4%               | $5.64       |
| 17  | [Borrowed brand DESIGN.md (Linear, from awesome-design-md)](https://github.com/VoltAgent/awesome-design-md) | 15.5       | +3.0        | 0%               | $0.86       |
| 18  | [ux-skill (Laith0003)](https://github.com/Laith0003/ux-skill)                                               | 16.8       | +4.3        | 0%               | $3.65       |
| 19  | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)                                    | 17.6       | +5.1        | 0%               | $1.21       |
| 20  | [Taste Skill](https://github.com/Leonxlnx/taste-skill)                                                      | 19.0       | +6.5        | 20%              | $7.04       |

### GPT-6.2 Sol in Codex

| #   | Setup                                                                                                       | Slop score | vs no skill | Invented a claim | Cost / page |
| --- | ----------------------------------------------------------------------------------------------------------- | ---------- | ----------- | ---------------- | ----------- |
| 1   | [Google DESIGN.md spec (write, lint, build)](https://github.com/google-labs-code/design.md)                 | 7.3        | -11.8       | 0%               | $0.36       |
| 2   | [Impeccable](https://github.com/pbakaus/impeccable)                                                         | 8.1        | -10.9       | 0%               | $0.88       |
| 3   | [unslop (heydamir)](https://github.com/heydamir/unslop)                                                     | 9.6        | -9.5        | 0%               | $0.54       |
| 4   | [frontend-design-deslop (samber)](https://github.com/samber/cc-skills)                                      | 9.6        | -9.4        | 0%               | $0.41       |
| 5   | [ux-skill (Laith0003)](https://github.com/Laith0003/ux-skill)                                               | 10.7       | -8.4        | 0%               | $0.40       |
| 6   | [Hallmark](https://github.com/Nutlope/hallmark)                                                             | 11.0       | -8.0        | 0%               | $0.57       |
| 7   | [Unslop UI playbook](https://github.com/JCarterJohnson/vibecoded-design-tells)                              | 11.8       | -7.2        | 0%               | $0.30       |
| 8   | [Taste Skill](https://github.com/Leonxlnx/taste-skill)                                                      | 14.4       | -4.6        | 0%               | $2.04       |
| 9   | [Anthropic frontend-design](https://github.com/anthropics/claude-plugins-official)                          | 14.6       | -4.4        | 0%               | $0.28       |
| 10  | [tastemaker](https://github.com/codeswithroh/tastemaker)                                                    | 15.0       | -4.1        | 0%               | $0.55       |
| 11  | [Refero skill](https://github.com/referodesign/refero_skill)                                                | 15.4       | -3.7        | 0%               | $0.35       |
| 12  | [huashu-design](https://github.com/alchaincyf/huashu-design)                                                | 17.0       | -2.1        | 0%               | $0.74       |
| 13  | [anti-ui-slop (UIZZE)](https://github.com/github/awesome-copilot)                                           | 17.8       | -1.2        | 0%               | $0.29       |
| 14  | [One-line prompt (@luinlee)](https://x.com/luinlee/status/2113085361836744764)                              | 18.8       | -0.2        | 0%               | $0.26       |
| 15  | No skill                                                                                                    | 19.0       | 0.0         | 0%               | $0.26       |
| 16  | [ui-skills (ibelick)](https://github.com/ibelick/ui-skills)                                                 | 19.1       | +0.1        | 0%               | $0.36       |
| 17  | [Borrowed brand DESIGN.md (Linear, from awesome-design-md)](https://github.com/VoltAgent/awesome-design-md) | 19.6       | +0.5        | 0%               | $0.27       |
| 18  | [Emil Kowalski's skills](https://github.com/emilkowalski/skills)                                            | 20.0       | +0.9        | 0%               | $0.31       |
| 19  | [Google Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/get-started)             | 20.8       | +1.8        | 0%               | $0.38       |
| 20  | [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)                                    | 21.7       | +2.6        | 0%               | $0.33       |

### Claude Fable 5.2 in Claude Code

| #   | Setup                                                                          | Slop score | vs no skill | Invented a claim | Cost / page |
| --- | ------------------------------------------------------------------------------ | ---------- | ----------- | ---------------- | ----------- |
| 1   | [One-line prompt (@luinlee)](https://x.com/luinlee/status/2113085361836744764) | 5.3        | -2.5        | 0%               | $1.51       |
| 2   | No skill                                                                       | 7.8        | 0.0         | 0%               | $1.74       |

### GPT-6.3 Astra in Codex

| #   | Setup                                                                          | Slop score | vs no skill | Invented a claim | Cost / page |
| --- | ------------------------------------------------------------------------------ | ---------- | ----------- | ---------------- | ----------- |
| 1   | No skill                                                                       | 9.3        | 0.0         | 0%               | $0.55       |
| 2   | [One-line prompt (@luinlee)](https://x.com/luinlee/status/2113085361836744764) | 9.8        | +0.5        | 0%               | $0.55       |

## How we tested

1. The five page briefs describe a made-up product: a landing page, pricing, a dashboard, a sign-up page and a docs home. Each brief lists the facts, the forms and what doesn't exist, such as customers or testimonials. None of them says anything about design.
2. Each setup was installed the way its README says, in a fresh Docker container. After that, every setup got the same task, model and effort. When a skill asked questions, it got scripted answers taken from its own getting-started guide.
3. Claude Code ran Opus 5.5 and Fable 5.2. Codex ran GPT-6.2 Sol and GPT-6.3 Astra. All four ran at medium effort, and every setup built every page 5 times, so each setup has 25 pages per model.
4. Every page went through the same checks: Design Slop Cop at a pinned version, a search for claims that aren't in the brief and can't be worked out from it, a real submit of every form, axe-core for accessibility, and the layout on a phone-sized screen.
5. Cost is what each run's tokens cost at the maker's API list price, Anthropic's for Claude Code and OpenAI's for Codex. Claude Code does that math itself; for Codex we did it from its token counts. Claude Code came to $975, Codex to $275, $1,250 in all.
6. We used the skills as they shipped. Six of them changed upstream during the 3-day run, and each page records which version it got. One page hit the 90-minute limit. Slop Cop's author measured 5 to 10% false positives. On Dec 15 we fixed two counting bugs: a follow-up turn had counted a run's cost again, and numbers worked out from the brief, like a yearly price or a share, had counted as made up. The pages are the same; the numbers here are the fixed ones.

All 1,100 pages, with their scores and the tells found on each, are in the gallery on [the Slop Bench page](https://daily.dev/slop-bench/). The harness and results are on [GitHub](https://github.com/dailydotdev/slop-bench), and the raw data is on [Hugging Face](https://huggingface.co/datasets/dailydotdev/slop-bench).
