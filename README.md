# LogSun

Minimal key issuance site with a permanent key-validation API.

## Routes
- `/`: landing page
- `/get/Key`: creates a unique access link and redirects to it
- `/Key/:id`: issues a permanent key for that link
- `POST /api/validate`: validates JSON `{"key":"LOGSUN-..."}`

## Cloudflare Pages setup
1. Create a D1 database named `logsun` in Cloudflare.
2. Run `schema.sql` against that database.
3. In Pages project settings, add a D1 binding named `DB` and select the database.
4. Deploy this repository to Cloudflare Pages.

Only SHA-256 hashes are stored. Keys do not expire.
