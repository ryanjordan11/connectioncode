# connectioncode.xyz

An AI gateway and dashboard for accessing models through an OpenAI-compatible API. The platform supports AI Hub Mix and configurable upstream providers, models and agents, with customer API keys, usage tracking, rate limits and USD wallet billing.

Website: https://connectioncode.xyz  
API base: https://api.connectioncode.xyz/v1

The public addresses are configured in `src/lib/origin.ts`. DNS, TLS and API routing must be configured separately; these URLs are not proof that a deployment is live.

## Features

- OpenAI-compatible model listing and chat completions.
- Dashboard for API keys, usage, credits and a playground.
- Admin management of providers, models and agents, including AI Hub Mix catalog sync.
- Per-key restrictions, request logs and per-account credit billing.

## Getting started

You'll need Node.js compatible with Vite 8 (20.19+ or 22.12+), npm, and a configured Supabase project. Stripe and AI Hub Mix credentials are needed for their respective integrations.

```sh
git clone https://github.com/ryanjordan11/connectioncode.git
cd connectioncode
npm ci
npm run dev
```

Open the local URL printed by Vite. Configure the environment and database before using features that require authentication or backend services.

### Environment configuration

Set these variables in your local environment or an appropriate local environment file. Use values from your own services, and never commit secrets. The repository has a tracked `.env` file: avoid placing private credentials in it.

| Variable                        | Purpose                                                                     |
| ------------------------------- | --------------------------------------------------------------------------- |
| `VITE_SUPABASE_URL`             | Supabase URL used by the browser.                                           |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key used by the browser.                               |
| `SUPABASE_URL`                  | Supabase URL used by server-side code.                                      |
| `SUPABASE_PUBLISHABLE_KEY`      | Publishable key used by server-side authentication and catalog access.      |
| `SUPABASE_SERVICE_ROLE_KEY`     | Server-only service-role key for privileged gateway and billing operations. |
| `STRIPE_SECRET_KEY`             | Server-only Stripe key for checkout.                                        |
| `STRIPE_WEBHOOK_SECRET`         | Server-only signing secret for the billing webhook.                         |
| `AIHUBMIX_ACCESS_KEY`           | Server-only credential for AI Hub Mix management calls.                     |

Only the `VITE_` variables above are intended for the browser. Keep service-role and integration secrets on the server. Configure the Supabase schema, functions, roles and policies for the target project; the app depends on database functions and row-level security. For wallet top-ups, configure Stripe to send events to `/api/billing/webhook`; the handler processes `checkout.session.completed` and `payment_intent.succeeded` events.

## Using the API

Create a client API key in the dashboard and choose an available model ID from the model list. Keep the key secret. The following example uses an environment variable rather than embedding a key:

```sh
curl https://api.connectioncode.xyz/v1/models \
  -H "Authorization: Bearer $CONNECTIONCODE_API_KEY"
```

```sh
curl https://api.connectioncode.xyz/v1/chat/completions \
  -H "Authorization: Bearer $CONNECTIONCODE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Hello!"}]}'
```

Replace `YOUR_MODEL_ID` with an ID returned by the models endpoint. Model availability, account balance and key restrictions affect requests. See the site's documentation for further examples.

## Development commands

```sh
npm run dev       # Start the development server
npm test          # Run the test suite
npm run lint      # Run ESLint
npm run build     # Build for production
npm run preview   # Preview a production build
```

## Architecture

The app uses React, TanStack Start, Vite and Tailwind CSS, with Supabase for authentication and data and Stripe for wallet top-ups. The shared gateway implementation is in `src/lib/gateway.server.ts`; public route wrappers and the session-authenticated playground use it for chat. Client keys are stored as SHA-256 hashes, and billing is charged per customer account through a service-role database function. Public catalog access uses database functions rather than exposing upstream costs or model names.

AI Hub Mix model sync reads its public directory and updates reported catalog fields without overwriting curated settings. See `AGENTS.md` for additional architecture and integration constraints.
