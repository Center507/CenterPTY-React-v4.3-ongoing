# React 4.3 review candidate — verification notes

This is an isolated, review-only candidate derived from the supplied 4.0.1 source and the prepared 4.3 source material. It is not deployed or production-verified.

## Changes present in this candidate

- English and Spanish are the active language choices. Arabic and Bengali are not selectable; old or unsupported saved language values fall back to English.
- The rental search location source imports the existing `RecentAddresses` component and Material UI symbols needed by that component.

## Checks completed on 2026-12-21

- `pnpm lint`: exit 0; 332 lint warnings remain.
- `NODE_OPTIONS=--max-old-space-size=1536 pnpm build`: exit 0; Next.js production compilation and route manifest completed.
- Static language smoke checks passed for seven saved-value cases: English, Spanish, regional Spanish, legacy Arabic, unsupported Bengali, malformed saved value, and empty value. The active language-selector entries are exactly `en` and `es`.
- Local route smoke checks against the production server: `/`, `/privacy-policy`, `/account-deletion`, `/faq`, `/help-and-support`, and `/rental/vehicle-search` returned HTTP 500. `/sitemap.xml` returned HTTP 200.

## Blocker and known limitation

The source expects `NEXT_PUBLIC_BASE_URL` for backend API requests, but the repository README and other non-secret setup documentation do not specify a safe local/test API endpoint. With that variable absent, the page requests fail on `undefined/api/v1/config`. The document also falls back to the placeholder `https://yourdomain.com` for analytics, which fails TLS hostname validation. No secret environment files were read, and no live/test backend was guessed or contacted. Route rendering therefore remains unverified until the correct non-secret test API base URL is supplied.

`src/components/home/module-wise-components/rental/RentalMapIcon.js` currently returns `null` and is labeled as a placeholder; the related icon may not appear. It was not changed in this review pass.

## Scope

No GitHub push, Dropbox write, deployment, or live-site change was made. This ZIP excludes environment files, dependencies, and generated build output. It is for source review only, not a release artifact.
