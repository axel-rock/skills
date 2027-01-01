# Skills

Reusable agent skills for Claude Code, Codex, Cursor, and Antigravity.

Built for builders, product founders, and students who want sharper audio output, stronger engineering guardrails, honest research, and clearer thinking from coding agents.

## Highlights

- **Audio & Voice (`voice-ready-text`, `two-host-podcast`, `link-podcast`):** turn docs, articles, or team links into natural ElevenLabs v3/v4 narration or fast NotebookLM-style two-host podcasts, complete with director-style audio tags, pre-flight script checks, and a seamless PCM audio renderer.
- **Engineering & Product Craft (`new-vendor`, `runtime-guardrails`, `adversarial-review`, `ui-consistency`, `deep-research`, `benchmarks`, `demo-repro`, `clip-editor`):** battle-tested playbooks including a 40-vendor OAuth/MCP integration guide, mechanical backend reliability laws, and automated UI/video demo pipelines.
- **Thinking, Writing & Agent Craft (`ketchup`, `distill`, `unslop`, `grill-me`, `reframe`, `sharpen`, `correct`, `no-prose`):** fast manual slash commands to cut jargon, strip AI writing tells (with an automated `slop-scan.sh`), and eliminate repeated agent mistakes.

### Hear `voice-ready-text` in 19 seconds

Click the frame below to watch and listen to a 19-second update written with `voice-ready-text` and spoken by ElevenLabs v4:

[![Watch the 19-second voice-ready-text demo](examples/voice-demo-preview.png)](https://github.com/axel-rock/skills/raw/main/examples/voice-demo.mp4)

## Quick install

Clone the repo anywhere, then symlink the skills you want into your agent's global skills folder:

```bash
git clone https://github.com/axel-rock/skills.git ~/skills

# Symlink all skills into Claude Code, Codex, Cursor, or ~/.agents
for dir in ~/.claude/skills ~/.codex/skills ~/.cursor/skills ~/.agents/skills; do
  mkdir -p "$dir"
  for s in ~/skills/skills/*; do
    ln -sfn "$s" "$dir/$(basename "$s")"
  done
done
```

**Want just one skill?** Copy any folder under `skills/<name>` into `~/.claude/skills/`, `~/.codex/skills/`, `~/.cursor/skills/`, or `.agents/skills/` inside a project.

## How skills are split

Following Matt Pocock (`mattpocock/skills`) and Lauren Tan (`pstack`), skills are split into two buckets so sessions stay lean and never exhaust discovery budgets:

- **Ambient (12 skills, under 1,800 description chars total):** auto-loaded into sessions so the agent reaches for them unprompted.
- **Manual-only (19 skills):** marked `disable-model-invocation: true` (plus `agents/openai.yaml` with `allow_implicit_invocation: false` for Codex). Zero ambient context cost until you invoke them explicitly (for example `/ketchup`, `/distill`, `/unslop`, `/two-host-podcast`).

## Skill catalog

### Audio and media

| Skill | Mode | Use |
| --- | --- | --- |
| `voice-ready-text` | Ambient | Prepare text for ElevenLabs v3 and v4 speech (pacing, director-style audio tags, spoken numbers, single-voice and two-host dialogue). |
| `two-host-podcast` | Manual | Turn source material into a fast two-host audio conversation with pre-flight checks and seamless audio rendering. |
| `link-podcast` | Manual | Turn shared team links (such as Slack) into a two-host analysis podcast with concrete weekly tests. |
| `demo-repro` | Manual | Turn messy screenshares (or code + voice) into clean, voice-synced animated product demos from real code. |
| `clip-editor` | Manual | Cut, pace, and edit video in code with `ffmpeg`, Remotion, and word-level transcripts. |

### Engineering and product craft

| Skill | Mode | Use |
| --- | --- | --- |
| `adversarial-review` | Ambient | Read-only adversarial review of risky changes (security, auth, billing, data, recovery, tests). |
| `benchmarks` | Ambient | Create or run Git-versioned benchmark suites and capability scorecards (YAML + JSONL). |
| `deep-research` | Ambient | Read Reddit, X, and Hacker News directly when real user sentiment matters more than SEO pages. |
| `new-vendor` | Ambient | Connect a product natively to a new third-party vendor (OAuth, API key, MCP), with a 40-vendor reference table. |
| `runtime-guardrails` | Ambient | Build five mechanical reliability laws (bounded loops, durable acks, budgeted I/O, memory caps, deploy probes) into backends. |
| `ui-consistency` | Ambient | Audit rendered UI states against implementation to catch visual and interaction drift. |
| `prove-before-handoff` | Ambient | Verify deployed builds, live traces, full scope, and honest metrics before claiming work is ready, fixed, or done. |
| `show-dont-tell` | Ambient | Deliver clickable previews, narrated demos, code-owned maps, and one living summary for UI, UX, or architecture reviews. |
| `zero-friction-ops` | Ambient | Unblock credentials, auth links, console setup, CI flakes, and multi-agent ops without making the user a manual proxy. |
| `systemic-design` | Ambient | Design unified primitives, user-agent parity, cursor pagination, and real app integration instead of patches or caps. |
| `intent-and-craft` | Ambient | Translate references, taste, and prior feedback into faithful UI, 3D, audio, or research without literalism or regressions. |
| `growth-operator` | Manual | Run evidence-backed growth and distribution loops with strict external-action guardrails. |
| `indiehacker` | Manual | Lean bootstrapped MVP scoping and launch judgment with real case studies. |
| `rd-note` | Manual | Capture technical R&D investigations while evidence, chronology, and failed approaches are still fresh. |

### Thinking, writing, and agent craft

Adapted and evolved from Lauren Tan's `pstack` and Matt Pocock's `skills`:

| Skill | Mode | Use |
| --- | --- | --- |
| `ketchup` | Manual | Catch up on what changed since your last message in plain words and small visuals, with every pending decision ready to call. |
| `bro` | Manual | Restate the last message in plain human words with no jargon. |
| `distill` | Manual | Cut text to the fewest, simplest English words a smart non-native reader needs in one glance. |
| `unslop` | Manual | Cut AI writing tells from any text (includes `scripts/slop-scan.sh`). |
| `reframe` | Manual | Teach expert vocabulary and neighboring-field analogies for what you are building. |
| `sharpen` | Manual | Make a task deeper (not bigger) and rewrite the prompt. |
| `grill-me` | Manual | Relentless structured design-tree interview before building. |
| `reflect` | Manual | Mine a conversation for durable learnings and route them to concrete skill or rule edits. |
| `correct` | Manual | Eliminate repeated agent mistakes at the highest level (architecture, types, lint, test, docs last). |
| `no-prose` | Manual | Replace enforceable prose rules with real checks and prune dead instructions. |
| `writing-for-agents` | Manual | Craft guide for writing lean, reliable skills and `AGENTS.md` files. |
| `handoff` | Manual | Compact a conversation into a dated handoff note for another agent or machine. |

## Example global rule

See [`examples/founder-reply-style.md`](examples/founder-reply-style.md) for a copy-pasteable global rule showing how a non-coding product founder directs agents to speak in plain outcomes, visuals, and decisions instead of file paths and diffs.

## Validation and leak prevention

Every PR and push runs:

```bash
node scripts/check-skills.mjs
```

It validates YAML frontmatter, Codex `openai.yaml` parity, the ambient character budget, script syntax, and blocks accidental leaks (API keys, secret vault URIs, personal voice IDs, private URLs, local paths, and internal names).

## License and credits

MIT. See [LICENSE](./LICENSE). Includes thinking and agent-workflow skills adapted from Lauren Tan's `pstack` (`cursor/plugins`) and Matt Pocock's `skills` (`mattpocock/skills`).
