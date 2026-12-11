# Ways in, vendor by vendor (snapshot of November 2026)

From three research passes over the vendors' own pages. "?" means not
confirmed on a current official page: check before you rely on it.
DCR = the vendor's MCP server registers clients by itself. CIMD = a client ID
metadata document does the same. Either means no app to register.

## Vendors that need thought

| Vendor | Every way in | For one person today | For any stranger | Review and limits | Events | Tokens |
|---|---|---|---|---|---|---|
| Google (Gmail, Drive, Search Console) | OAuth client; service account with domain-wide delegation; Workspace MCP (preview, needs your own OAuth client); device flow (Drive files only); no personal token | Internal app in the company's own Workspace: no review | Verified OAuth app; Gmail's restricted scopes add a yearly security assessment (CASA) | Testing mode: listed test users, refresh tokens die in 7 days. Unverified: warning screen, 100 users. Verification: weeks to months | Gmail by Pub/Sub, watch renewed every 7 days | About 1 h; read-only scopes exist |
| Slack | OAuth app (bot and user tokens); internal app; MCP (your app's client, Marketplace or internal only); manifests by API | Internal app in own workspace | Marketplace app | Unlisted apps: history at 1 request a minute. Marketplace: 10 active workspaces, video, weeks | Events API, Socket Mode | No expiry unless rotation is on |
| Microsoft 365 | Entra OAuth app on Graph (delegated or app-only), scriptable; Work IQ MCP (admin consent, paid); device code ? | Single-tenant Entra app | Multi-tenant app with publisher verification (free, needs a work tenant, partner account, own domain) | No review | Webhooks; mail subscriptions under 7 days | About 1 h; refresh 90 days |
| GitHub | GitHub App (manifest flow, one click); OAuth App; fine-grained token; remote MCP (takes your app's or a personal token) | Fine-grained token | Public GitHub App | No review. Terms: no accounts opened by a program; one machine account per person | Webhooks | App user token 8 h, refresh rotates |
| HubSpot | OAuth app made from project files with HubSpot's CLI (still needs an account); service keys; MCP (a connector with your own OAuth credentials); creating old private apps is disabled, existing ones keep working | Service key | Marketplace OAuth app | Private: 10 accounts (100 for Solutions Partners). Marketplace: 25 installs until the listing is approved; review time not confirmed | Webhooks, set on the app, shared by all accounts | 30 min |
| Notion | MCP with DCR and CIMD; public OAuth integration; internal token; personal token | MCP | MCP by CIMD; own OAuth integration where events are needed | None to start | Webhooks, set in the UI, batched | MCP: about 8 h, refresh rotates |
| Linear | MCP with DCR (also takes a key or token; `/mcp/readonly`); OAuth app; client credentials; personal key | MCP | MCP, or own OAuth app | None | Webhooks, automatic for OAuth apps | 24 h, refresh rotates |
| Figma | OAuth app (private or public); personal token; plan token; MCP (listed clients only, waitlist) | Personal token | Reviewed public OAuth app | Private: own team. Public: review, a month or more reported | Webhooks | 90 days |
| Meta ads | Business app with OAuth; system user token; Ads MCP (your app ID or a token) | System user token in own Business | Business app with advanced access | App review, business verification, 500 good calls in 15 days | Polling ? | No refresh; about 60 days, re-exchange |
| Pinterest ads | OAuth app; client credentials (own account); MCP (pre-launch) | Client credentials | Standard-access app | Trial needs approval; Standard: video, privacy policy on own domain | Polling ? | 30 days, refresh 60 |
| Canva | MCP (per-user OAuth; needs a Developer Portal app, or a waitlist for CIMD) | Developer Portal app | Same | Waitlist | ? | ? |
| Intercom | OAuth app; own-workspace token; MCP | Token | OAuth app | Review ? | Webhooks ? | ? |
| Convex | OAuth app in team settings; deploy keys by API; no hosted MCP | Scoped token | OAuth app | 100 teams until verified | ? | ? |

## Vendors with a door already open

MCP server that registers clients by itself, confirmed: **Notion, Linear,
Stripe, Railway, Vercel, Supabase, Airtable, Customer.io**.

MCP server with OAuth, registration not confirmed (probe it): Sentry, PostHog,
Webflow, Apify, ElevenLabs, Braintrust, lemlist, AgentMail, Zernio, Mobbin
(paid plan), DataForSEO, Cloudflare, Exa.

Key only, one secret with no scopes: 2Captcha, Replicate, Kapso, Skyfire,
DataForSEO's REST API, context.dev ?. Local MCP only: Daytona (scoped keys).

Keys that can be scoped or read-only: Stripe, Sentry, PostHog, Daytona, Apify,
ElevenLabs, Airtable, Cloudflare, Supabase, Webflow, Intercom.
Keys that can be made or rotated by API: Cloudflare, AgentMail, Zernio,
Convex, ElevenLabs, Exa and Daytona on request, Stripe in preview.
A vendor that accepts a signed identity in place of a key: PostHog on paid
plans. One of 28.

## What the survey says

1. Only a handful let a stranger's client in with no app. Everyone else needs
   your own app, and for strangers a reviewed one at Google, Slack, Meta,
   Pinterest, Figma, and HubSpot past 10 accounts.
2. A credential the person makes always exists and needs no review. It is the
   floor for the first user, never the answer for everyone.
3. Token shapes differ too much for one refresh path: single-use rotation,
   re-exchange, no expiry.
4. Events never come from a vendor's MCP server. They need your own app or
   webhook.
5. Terms mostly limit what is done with data (no training, little storage).
   Google and Pinterest also want the user to confirm each agent action.

## Browsers, from safest to riskiest

| Browser | Seen as | Risk |
|---|---|---|
| A person's own | A person | None; costs their time |
| The company's real desktop Chrome, driven like a person, one old profile | A person on a real device | Low if honest and paced |
| Real Chrome driven through an extension | Close to the above | Low to medium |
| Real Chrome attached by the debugging port | Traces can be seen; needs a fresh profile since Chrome 136 | Medium |
| Cloud browsers | Shared reputation, new profiles; their signed agent identity is the honest part, their stealth modes are not | Depends on the mode |
| Headless on a server | A server | High at sign-up; fine inside a console after sign-in |
| Browsers built to impersonate | What they are | Highest |

## Guidance that exists

No public skill takes an agent from sign-up to a registered app across
vendors. The pieces:

- Nango's per-provider pages and its "adding provider support" skill: the best
  public list of per-vendor quirks.
- Composio (managed and custom apps), Pipedream (custom OAuth clients), Arcade
  and Paragon: when you must bring your own app.
- Nylas' guide to Google's verification and security assessment.
- Microsoft's `entra-app-registration` skill; a `gws-setup` skill for Google
  Cloud credentials; Stripe's Projects skill.
- Bright Data's `auth.md`: a vendor letting an agent register itself, the
  person only relays a code. A sign of where vendors may go.
- Cloudflare's signed agents (Web Bot Auth): a declared agent identity sites
  can choose to admit.
