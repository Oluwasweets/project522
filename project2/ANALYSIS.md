# Project 2 — System Case Study: Steam Store Search & Discovery

**System analyzed:** Steam (store.steampowered.com), Valve Corporation's PC game storefront and its search/discovery system (keyword search, tag/genre filters, "Similar Games" panel, and the personalized Discovery Queue).

Chosen because it's a document retrieval system you can access directly (any browser, no account needed to search) and it pairs naturally with the Project 1 video-game database, letting you compare a hand-built academic ISR system against a large-scale commercial one.

---

## 1. Domain and scope of the documents

- **Domain:** PC (and Mac/Linux/Steam Deck) video games, software, and related DLC/soundtracks sold through Steam.
- **Scope:** Over 100,000 titles as of the 2020s, spanning every genre, budget tier, and platform Valve supports.
- **Selection criteria:** Documents (store pages) enter the database via **Steamworks Direct** — a developer submits a $100 refundable fee per title, passes automated content/legal screening, and Valve does a manual review for prohibited content (hate speech, illegal content, asset-flip fraud, etc.). Unlike a curated library (e.g., an academic database with editorial review for quality), Steam's admission criteria are deliberately low-friction and largely non-qualitative — quality control happens *after* publication via user reviews and refund rates, not before.

## 2. Document representation

Each store page is a semi-structured record with both structured fields and free text:

| Field type | Examples |
|---|---|
| Structured/explicit | Title, App ID, release date, price, developer, publisher, supported platforms/languages, system requirements, age rating |
| Controlled-ish vocabulary | Genre tags (Valve-assigned, e.g. "Action", "RPG"), user-generated tags (crowd-sourced, e.g. "Souls-like", "Cozy") |
| Free text | Short description, "About This Game" long description, patch notes |
| Derived/aggregated | Review score (% positive), review count, recent vs. all-time review split, estimated owner count (third-party, not official) |
| Multimedia | Screenshots, trailers — not text-indexed but part of the "document" a user evaluates |

This hybrid of controlled tags + free text is the same pattern used in the Project 1 database (structured fields like `genre`/`platforms` plus free-text `description`), just at a much larger scale and with crowd-sourced rather than curator-assigned tags.

## 3. Access methods, and how document format shapes/constrains them

- **Keyword search bar** — full-text-ish match against title, tags, and developer/publisher; supports quotes and exclusion (`-word`).
- **Faceted filtering** — genre, tag (multi-select AND/OR), price range, platform, "Special Offers," language, controller support.
- **Curated/algorithmic surfaces** — Discovery Queue (personalized daily picks), "Similar Games" panel (embedding/co-purchase-based), curator/friend recommendations, top sellers, new releases.
- **Review search** — users can filter written reviews by playtime, language, recency, and helpfulness.

Because the underlying documents are **games**, not static text, several access methods only make sense here: filtering by "Steam Deck Verified," controller support, or multiplayer mode has no analogue in a text corpus like PubMed. Conversely, the reliance on user-generated tags (rather than a fixed controlled vocabulary set by catalogers) exists *because* game content is hard to fully describe in a short text field — tags let the crowd supply the metadata Valve's own staff can't scale to write for 100,000+ titles. This is the inverse of a MARC-cataloged library system, where a professional cataloger fully controls representation.

## 4. Ranking principle and similarity/relevance formula

Valve does not publish the full ranking algorithm (typical for commercial IR systems, contrasted with academic/open systems where BM25/TF-IDF weights are inspectable). From Valve's own developer-facing documentation and observed behavior, the ranking blends:

1. **Text/tag relevance** — match strength between the query and title/tags/description (classic IR term-matching, weighted so title/tag matches outrank body-text matches — the same principle as the weighted MongoDB text index used in Project 1).
2. **Review quality signal** — Valve uses a **Wilson score confidence interval** (not a raw average) on the positive/negative review ratio, so a title with 100 reviews at 90% positive ranks above one with 3 reviews at 100% positive — this deliberately corrects for small-sample overconfidence.
3. **Recency-weighted reviews** — "Recent Reviews" are shown alongside "All Reviews" because relevance of quality signal decays; a game that shipped broken and later patched shouldn't be judged only on old reviews.
4. **Popularity/engagement signals** — concurrent players, wishlist adds, and purchase/playtime correlations feed the personalized Discovery Queue and "Similar Games," effectively a collaborative-filtering layer on top of content-based tag similarity.
5. **Personalization** — logged-in search and the Discovery Queue re-rank using the user's own tag affinity (learned from wishlist, library, and playtime), so identical queries return different orders for different users — something a classic single-global-ranking ISR system (like the Project 1 system, or a library OPAC) does not do.

**Contrast with Project 1's system:** the hand-built system in this project uses a fully transparent, inspectable ranking formula (MongoDB weighted text index → TF/IDF-style score, title weighted 10x over description). Steam's ranking is opaque, multi-signal, and personalized — illustrating the tradeoff between explainability/reproducibility (favors small curated ISR systems, academic databases) and relevance-at-scale with noisy crowd metadata (favors commercial engines with ML-driven ranking).

## 5. Strengths and weaknesses (for your slides)

**Strengths**
- Scales to enormous, heterogeneous catalog with crowd-sourced metadata instead of requiring professional cataloging.
- Multiple complementary access paths (search, tags, curators, personalized queue) suit different information needs — from known-item lookup ("Portal 2") to exploratory browsing ("something like Hollow Knight").
- Review-based relevance signal is a genuine innovation for products where quality can't be assessed by content-matching alone.

**Weaknesses**
- Opaque ranking undermines reproducibility — the same query returns different results for different users/times, which is a problem for anyone trying to systematically evaluate the system (unlike Project 1's system, whose ranking is fully specified and testable).
- User-generated tags are noisy and gameable ("review bombing," irrelevant tags added for visibility) — no editorial quality control comparable to a library's controlled vocabulary.
- Long-tail discoverability problem: with 100,000+ titles and popularity-weighted ranking, niche/high-quality titles from unknown developers are structurally disadvantaged regardless of textual relevance — a classic precision/recall vs. popularity-bias tradeoff.

## 6. Contact a real user — YOU need to do this part

This is the one section that must come from an actual conversation — I can't fabricate a real person's quote for you without misrepresenting the assignment. Do a short (10–15 min) chat with someone who actually uses Steam to find games, and write up their answers. Suggested questions:

1. Walk me through the last time you found a new game to buy on Steam — did you search by name, browse tags, or get a recommendation?
2. Did the search/filter results match what you were looking for? Any frustrating misses or surprising good finds?
3. Do you read/trust the review score (e.g., "Overwhelmingly Positive")? Has it ever misled you?
4. Have you ever used "Similar Games" or the Discovery Queue? Did it feel accurate/personalized?
5. What's the single biggest annoyance in Steam's search, if any?

Write 3–5 sentences summarizing their experience and whether they'd call the system successful for their need — this becomes your closing "real-world evaluation" slide.

---
*See `SLIDES.md` in this folder for a 15-minute presentation outline built from this analysis.*
