---
sessionId: session-261207-214123-10jp
---

# Requirements

### Goal

Correct the whitelabel name to **connectioncode.xyz** throughout the customer experience. Use `https://connectioncode.xyz` for the website and `https://api.connectioncode.xyz/v1` for the API.

### Boundaries

- Retain the existing text-wordmark and neutral imagery approach; replace the Authority Labs favicon initials with a neutral connectioncode.xyz treatment.
- Preserve contact addresses, legal entity statements, externally visible API identifiers, intro storage key, and gateway, billing and authentication behavior.
- Do not assume the new hosts, DNS, TLS or API routing are operational.

# Technical Design

### Changes

- Replace existing Authority Labs display names and accessible labels in shared components, including `LandingTopBar.tsx`, `TopBar.tsx`, `AppTopBar.tsx`, `Logo.tsx`, `SiteFooter.tsx`, `VideoIntro.tsx` and `TestimonialsSection.tsx`. Adjust sizing as needed for the corrected wordmark and update `public/favicon.svg`.
- Correct customer-facing copy and metadata in `src/routes/`, `src/components/PageHeader.tsx`, `src/components/docs/content.tsx` and `src/lib/docs-nav.ts`, including the displayed legacy provider name without changing its underlying catalog filter. Update `src/routes/api/billing.checkout.ts` and `README.md`.
- Set `SITE_URL` and `API_BASE_URL` in `src/lib/origin.ts` to the confirmed addresses. Replace hard-coded website links in policy pages and README; keep documentation examples on `API_BASE_URL` and checkout redirects on `SITE_URL`.
- Preserve legacy provider mappings, gateway `owned_by` values, model identifiers, key formats, legal operator claims and contact addresses; do not rename third-party brands or archived mockups.

# Testing

### Validation

- Update existing shared, route, docs, origin and public URL tests for the corrected name and addresses; add checkout coverage where practical. Run tests and the production build.
- Verify accessible labels, intro behavior and storage key, policy links, API examples and checkout redirects. Search active sources for stale Authority Labs and old brand references and assess intentional compatibility and legal exceptions.
- Check new host reachability when possible and report missing deployment, DNS, TLS or API routing as external dependencies.

# Delivery Steps

### ✓ Step 1: Correct shared visual branding

Shared navigation, intro and favicon display connectioncode.xyz rather than Authority Labs.

- Update shared components and accessible labels, preserving the intro storage key and behavior.
- Replace favicon initials and adjust wordmark sizing for the corrected name.
- Update and run focused shared branding and intro tests.

### ✓ Step 2: Correct customer copy and addresses

Customer-facing copy, checkout and public addresses use connectioncode.xyz.

- Update route metadata, documentation, checkout product name and README while preserving legal claims and compatibility identifiers.
- Set the confirmed website and API addresses in `src/lib/origin.ts`; update hard-coded website references and retain centralized API examples and checkout redirects.
- Update focused route, docs and origin tests; run the test suite and build, and report unverified host configuration.
