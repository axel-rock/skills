---
name: new-vendor
description: "Connect a product natively to a new third-party vendor (OAuth, API key, MCP)."
---

# Connect a new vendor

Your job ends when any user can connect a service by signing in, and the next user gets it for free.

Read `references/ways-in.md` for a snapshot of about 40 vendors. Verify the vendor's current docs before relying on any row.

## The stance

Every wall has a door. A wall asks one question: is there an accountable person or business behind this? Find the door built for you, or show up honestly as what you are.

1. **Name what the wall protects** first (fake accounts, spend, user data, legal duty). That shapes the door.
2. **List at least five options, then rank them** (including weak ones). If the top option is out of reach, state what would put it in reach.
3. **Never push twice.** A second failed try at the same wall teaches the vendor about you and teaches you nothing. Check past attempts first; an earlier agent's stop counts as try one. Brute force gets accounts banned for every user.

## Pick the easiest legal way in

Walk down this list and stop at the first path that fits. Record every path you skipped and why.

1. **Vendor MCP server with self-registration** (DCR or CIMD). No app, no console, no review (Notion, Linear, Stripe, Vercel, Supabase, Airtable). Check `/.well-known/oauth-protected-resource` first.
2. **Scripted app setup (no console):** manifest, management API, CLI, or Terraform (Slack manifests, GitHub App manifests, Microsoft Entra via Graph). No browser means no human check.
3. **Agent broker:** vendor-sanctioned programs where one identity provisions accounts and keys across services (such as Stripe Projects).
4. **Your own OAuth app in the vendor console** (Google, HubSpot, Figma, Meta, Pinterest). This is where walls appear.
5. **User-created credential:** scoped key, personal token, or service key. Works today for one person, never scales to strangers. Treat it as the floor, not the ceiling.
6. **No official path:** sales-only, partner-only, or no API. Prove it with the vendor's page in one sentence and state what would unlock it. Scraping or driving the vendor's web UI as the user is not an integration.

Combine paths when needed: MCP for calls plus your own app for webhooks (most MCP servers emit no events).

For every vendor, document: what a stranger needs (reviewed app?), what the first user needs today (test slot or internal app?), and token rules (lifetime, rotation, read-only scopes).

## What to prepare once

Bring what a real company's integration engineer brings, and reuse it across vendors:

- **A named owner** who accepts terms (many vendors forbid program-created accounts, none forbid a program operating an account a person opened). Add a second owner immediately.
- **A role mailbox on the company's domain** readable by API in real time (verification codes expire fast; no free, personal, or plus addresses).
- **Repeatable sign-in:** password plus vault-stored TOTP seed, or company Google/GitHub SSO.
- **One long-lived desktop Chrome profile** on a normal network at human pace (never a personal browser).
- **A real company mobile number** (not VoIP), **a capped card per vendor**, **company papers** (legal name, address, privacy/terms URLs on your domain, logo, DNS access), and **a secret vault that can write immediately** (many secrets are shown once).

Report missing prerequisites before touching any vendor.

## When you hit a wall

Ask these five questions in order. Stop at the first yes.

1. **Can I avoid this wall?** Another path above, an API step, an internal app type, or a different plan.
2. **Can I avoid triggering it?** Most checks score signals: fresh browser profile, datacenter IP, speed, retries, throwaway email.
3. **Can I satisfy it honestly?** Domain, papers, card, demo video.
4. **Can the vendor open it?** Developer support, partner form, waitlist. Draft the email yourself.
5. **Is this a human step?** Human test or legal signature: prepare everything so one person clears it in one sitting, then continue in the same session.

Never spoof identity: no masked browsers, rented numbers, throwaway mail, second accounts after refusal, or invented business facts.

## Wall-by-wall playbook

- **Human check (CAPTCHA / silent score):** Avoid consoles; use a long-lived browser profile; use Web Bot Auth where supported; let a person pass it once; ask support. Never use solving services unless the vendor's terms allow it and the owner explicitly approves.
- **Email:** Role mailbox on company domain read by API. Test delivery before starting the form.
- **Phone:** Real company mobile line with forwarding, voice call, or authenticator; ask support for an alternative.
- **Sign-in / 2FA:** Password + vault TOTP, company SSO, synced passkey, or human device prompt. Keep one machine, IP, and profile.
- **Billing:** Existing billing relation, capped per-vendor card, developer/partner plan, or human bank confirmation. Clarify who pays per user before spending. Sales-only APIs need an email, not a browser.
- **Business proof:** Prepare DNS proof, privacy policy, and assessment docs; a named person attests. Check if an internal or single-tenant app skips it for early users.
- **App review:** Request minimal read-only scopes first; mark plan-specific scopes optional so small accounts are not blocked; file early and ship under test limits (document caps, token expiry, warning screens).
- **Admin consent:** Use workspace-wide install apps, give admins a clear install page, or get verified-publisher status.
- **Console-only secrets:** Confirm the vault can save new secrets before generating a one-time secret. Copy redirect URLs; never retype them.
- **Waitlists and renewals:** Record the date, give users the floor option meanwhile, and put every token expiry and yearly review on a calendar the day you create the app.

## Handoff record

Leave one short entry per vendor so nobody repeats the work:

- Chosen path and every skipped path with its reason.
- What a stranger must do to connect (goal: sign in).
- Every wall hit, the option used, and the better option you lacked.
- Active test limits and review filing date.
- Secret vault location (never the secret itself) and browser session state.
- One real read call and one real write call proving it works.

"Not yet, app review filed on YYYY-MM-DD" is a clean result. "It failed" is not.
