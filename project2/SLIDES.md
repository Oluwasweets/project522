# Presentation Outline — Steam Store Search & Discovery (15 minutes, ~12 slides)

Timing assumes ~1 min/slide + 3 min buffer for questions.

1. **Title slide** — System name, your name, course/date.
2. **Why Steam?** — one line on why you picked it (accessible, pairs with your Project 1 game database).
3. **Domain & scope** — what's in the database (100k+ titles), and the *admission criteria* (Steamworks Direct: $100 fee + automated/manual review) — contrast with editorially-curated systems.
4. **Document representation (1)** — structured fields table (title, price, platforms, release date, developer/publisher).
5. **Document representation (2)** — tags: Valve genre tags vs. crowd-sourced user tags; free-text description; review score as a derived field.
6. **Access methods** — keyword search, faceted tag/genre filters, Discovery Queue, Similar Games, curators. Screenshot or live demo if possible.
7. **Format shapes access (and vice versa)** — why controller-support/Steam-Deck filters exist only because the "documents" are games; why crowd tags exist because Valve can't hand-catalog 100k titles.
8. **Ranking principle — overview** — no published formula; multi-signal blend (text/tag match, review quality, recency, popularity, personalization).
9. **Ranking principle — review scoring** — explain the Wilson score interval in plain terms (why 90%-of-100 outranks 100%-of-3), with a simple example.
10. **Strengths vs. weaknesses** — pull the two bullet lists from ANALYSIS.md §5; pick your top 2 of each to actually say aloud.
11. **Real user interview** — 3–5 sentence summary of what your interviewee said, and your take on whether the system succeeded for their need.
12. **Closing comparison + takeaway** — one slide contrasting this with your Project 1 system (transparent/small/reproducible vs. opaque/huge/personalized) and your one-sentence overall verdict on Steam's search.

**Delivery tips**
- Slide 6 is a good place for a 30–60 second live screen-share of an actual search, if presenting synchronously.
- Don't read bullets verbatim — each slide should prompt ~45–60 seconds of talking, not more.
- Have the interview quote (slide 11) ready verbatim; it's the most memorable, concrete part of the talk.
