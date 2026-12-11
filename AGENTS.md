# Public skills repository

This repository is **public**. Every file and commit here is visible to anyone on GitHub.

## Non-negotiable rules

1. **Zero personal or private data.** Never commit personal names, company names, customer names, teammate names, personal ElevenLabs voice IDs, secret vault URIs, private URLs, email addresses, local machine paths, or API keys. Keep personal preferences and company-specific workflows in a separate private repo.
2. **Keep skills generic and reusable.** Write for "the user", "the team", or "the operator".
3. **Respect the ambient budget.** Keep always-on (ambient) skills under 1,800 description characters total. Mark on-demand skills with `disable-model-invocation: true` and matching `agents/openai.yaml` (`allow_implicit_invocation: false`) so they cost zero ambient context.
4. **Run checks before committing:** `node scripts/check-skills.mjs` must pass with zero errors.
