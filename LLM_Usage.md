# AI Usage Playbook

This repository relies on small, repeatable AI touch points. The goal is to treat LLMs as careful collaborators—not invisible automation.

---

## 1. Scope of AI Assistance

| Area                     | How we use it                                               | Hard limits                                     |
| ----------------------- | ----------------------------------------------------------- | ------------------------------------------------|
| Docs & support copy     | Draft README sections, onboarding tips, release notes       | Human edits before publish                      |
| Coding aide             | Suggest scaffolding, refactors, test ideas                  | No direct schema migrations or secret handling  |
| UX enhancements         | “AI summary” panel on Product Detail (currently heuristic)  | Never present as fact without “AI-generated” tag|
| Moderation ideation     | Brainstorm rule sets                                        | Decisions remain human                          |

We avoid using LLMs for anything irreversible: payouts, account deletion, DB migrations, policy enforcement.

---

## 2. Prompt Templates

Keep these snippets nearby; they’ve been vetted for consistency.

1. **Review roundup**
   ```
   Summarize reviews into:
   - Pros:
   - Cons:
   - Common theme:
   Tone: neutral, ≤3 bullets each. Input: [{rating,title,body,source,verified_purchase},...]
   ```

2. **Express validation helper**
   ```
   Given this JSON schema, produce express-validator rules with messages only.
   ```

3. **Explain/refactor code**
   ```
   Explain what this component/route does in 2 sentences, then suggest a safe refactor.
   ```

4. **Test brainstorming**
   ```
   List 4 high-value tests (input, expected result) for this module.
   ```

Keep temperature 0.2–0.3 unless creativity is explicitly needed.

---

## 3. Guardrails & Verification

- **Schema enforcement**: Parse LLM responses, validate fields, coerce types, and reject if incomplete.
- **Safety filters**: Remove PII/toxic text before surfacing to users; tag all AI output with “AI-generated”.
- **Determinism**: Cache prompts/results per product where possible; prefer deterministic heuristics when equivalent.
- **Fallbacks**: If validation fails or endpoints time out, revert to heuristics or show “summary unavailable”.
- **Testing**: Any AI-assisted change must include tests or manual verification notes.
- **Human-in-loop**: Moderation approvals, payment flows, and data deletion always require human review.

---

## 4. Common Risks & Mitigations

| Risk                         | Mitigation                                                    |
| ---------------------------- | ------------------------------------------------------------- |
| Hallucinated facts           | Validate against schema; highlight uncertain data.            |
| Tone drift / verbosity       | Explicit word-count caps and bullet formats.                 |
| Latency + cost               | Batch requests, cache on checksum, allow offline heuristics. |
| Privacy leakage              | Strip PII, never log secrets, store API keys in `.env`.      |
| Prompt entropy               | Version prompts in repo, note provider + model.              |

---

## 5. Implementation Notes

- Current review “AI summary” is rule-based. To swap in a real model:
  1. Create backend route `/api/ai/summary` that accepts `reviews[]`.
  2. Call provider with the review-roundup prompt; temperature 0.2.
  3. Validate `{pros, cons, theme}` shape; reject on mismatch.
  4. Cache by product ID + review checksum.
  5. Display “AI-generated (beta)” badge and timestamp in UI.
- Environment variables: `LLM_API_KEY`, `LLM_PROVIDER`, optional `LLM_MODEL`.
- Never let a model manipulate MySQL schema or execute shell commands.

---

## 6. Checklist Before Merging AI-Assisted Work

1. Prompt + model documented (in code comments or docs).
2. Responses validated and sanitized; fallback path confirmed.
3. Tests updated/added; manual QA performed for sensitive surfaces.
4. No secrets committed; env var usage documented.
5. UI labels clearly indicate AI involvement.

---

## 7. Reflection Questions for Contributors

- Did AI introduce logic changes? If so, where are the tests?
- Could a simpler rule or query replace the AI call?
- Do we have a graceful failure mode if the provider is down?
- Are we comfortable displaying the output to end users as-is?
- Can we roll back quickly if quality drifts?

Treat every AI suggestion as untrusted input—verify, adapt, and document.***
