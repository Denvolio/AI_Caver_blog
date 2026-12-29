# Who's Who in AI — how the section works

Status: released 2026-12-29 as the first subsection of Explore (EN/UK/RU). Indexable and in the language sitemaps; GSC indexing requests deliberately not sent yet.

## URLs (proposed, not yet approved)
- Index: `/explore/whos-who/`, `/uk/explore/whos-who/`, `/ru/explore/whos-who/` (anchors `#builders`, `#power-brokers`, `#regulators`, `#critics`, `#visionaries`)
- Person: `/explore/whos-who/<name-slug>/` (same slug in every language), translationKey `whos-who-<person_id>`
- No PL/ES pages. No per-work pages.

## Data (`data/whoswho/`)
- `people.json` — 25 people: id, slug, localized names, category, monogram (no portraits), roles per language (role/current/previous), topics, ordered `work_ids` (editorial order), `context_ids`.
- `works.json` — one record per `work_id` (shared by co-authors via `person_ids`): original title, type, group (research / essays / interviews / talks), authors, date + `date_precision` (day/month/year/unknown — never padded), outlet, original URL, language, tags, `claude_status` (original research status), `independent_check` (editorial QA rounds 1–5), `lane` (catalog / context / reserve), `release_candidate`, `ann` {ru, en, uk}, `note`, `analysis_url`.
- `categories.yaml`, `types.yaml`, `topics.json`, `months.yaml` — labels per language.

## Rules
- Public mode shows only `lane=catalog` and `release_candidate=true`.
- Preview mode shows every catalog candidate with a visible badge: `HUGO_PARAMS_WHOSWHO_SHOWCANDIDATES=true hugo server`.
- `Read AI Caver Analysis` is rendered only when `analysis_url` is set **and** `site.GetPage` finds that page. Empty field = no button.
- Context items (institutional documents, series, clips) are never listed as personal works; they appear in a separate block in preview only.

## Release checklist (editor)
1. Approve the work selection per person (flip `release_candidate`), translations of annotations EN/UK for every released work.
2. Remove `noindex` from the three `_index.md` files.
3. Sitemap: person pages enter automatically; to list the section index itself, `layouts/sitemap.xml` needs `whos-who` added to the section whitelist (separate approval).
4. Decide on navigation menu entry (not added).

## Explore hub

- `/explore/` (+ `/uk/`, `/ru/`) — `content/*/explore/_index.md`, layout `layouts/explore/list.html`. Shows only formats that are published (now: Who's Who, CDCI 2026 methodology). No placeholders: a new format gets a card when its pages exist.
- Main menu: `explore` item (weight 4) for EN/UK/RU only; active on all `/explore/...` pages.
- Home: compact block `layouts/partials/home/explore.html`, after the 3rd post on page 1 of EN/UK/RU homes.
- `function/noindex.html` now treats a section as empty only if it has no pages recursively (so a hub with only subsections is indexable). `sitemap.xml` whitelists the `explore` section.
