---
title: "AI Caver Consumer Data Controls Index 2026 — methodology v1.1"
description: "Editorial appendix to “How Safe Are AI Assistants? What 2026 Incidents Really Tell Us.” Research cutoff: 28 December 2026."
slug: "ai-caver-cdci-2026"
translationKey: "ai-caver-cdci-2026"
date: 2026-12-29T13:27:24+01:00
lastmod: 2026-12-29T13:27:24+01:00
draft: false
author: "Denys Voroshylov"
---
Editorial appendix to “How Safe Are AI Assistants? What 2026 Incidents Really Tell Us.” Research cutoff: 28 December 2026.

## What the index measures

Documented user-data controls in ten specific consumer products, not model safety or the probability of harm. We use published provider policies and help pages, not tests of interfaces, servers or prompt execution. The comparison does not automatically extend to APIs, Enterprise, Education, agent products, signed-out users, children or all countries. Availability may vary by region, plan and rollout stage; private/temporary mode is assessed where documented as available.

## Rubric and calculation

| Code | Criterion | Weight | Maximum |
|---|---|---:|---:|
| T | Training controls | 30% | 4 |
| D | History deletion | 20% | 2 |
| E | Data export | 15% | 2 |
| R | Deletion/retention period | 20% | 2 |
| P | Mode outside ordinary history and training | 15% | 2 |

- **T:** 4 — explicit non-use of ordinary consumer content for foundation-model training; 3 — documented choice at sign-up; 2 — self-service opt-out independent of history retention; 1 — manual/conditional request or choice linked to loss of history; 0 — explicitly unavailable.
- **D:** 2 — self-service deletion of individual conversations; 1 — bulk, account-level or requested deletion; 0 — explicitly absent.
- **E:** 2 — self-service export of history/account data; 1 — copying or requesting a copy; 0 — explicitly absent.
- **R:** 2 — documented ordinary clearance of individual deleted chats within 30 days; 1 — mixed periods, account-only deadline or qualitative short-period statement; 0 — published open-ended retention policy without an ordinary numerical upper limit. Exceptions for law, safety, training-processed data and de-identification are noted separately. Unlocated documentation means unknown, not zero.
- **P:** 2 — documented mode outside ordinary history and training; 1 — one safeguard confirmed; 0 — explicitly no mode.

Each criterion has lower and upper documentary anchors. A confirmed partial capability with a potentially more advanced one is encoded as a range. Anchors contradicted by published policy are excluded. T=2 when ordinary default-on and independent opt-out are explicit; T=3 where choice at sign-up is documented. If the sign-up arrangement is unconfirmed, use a range. Do not assume a 30-day guarantee for R, but where only a partial guarantee is confirmed and the complete guarantee has not been ruled out, R=2 remains possible. R=0 refers to a published open-ended policy, not a search failure.

CDCI = sum(weight × anchor / maximum). The lower bound uses all lower anchors, the upper bound all upper anchors. Coverage is the combined weight of criteria whose lower and upper anchors coincide. This is neither a confidence interval nor a share of verified operations. 100% coverage does not mean 100% proven functionality. At 100% we show a point score; at 80–99%, a range; below 80%, an unranked profile. The threshold is editorial.

## Results v1.1

| Product | T | D | E | R | P | CDCI, points | Coverage | Format |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| ChatGPT | 2 | 2 | 2 | 2 | 2 | 85 | 100% | point |
| Claude | 3 | 2 | 2 | 2 | 2 | 92.5 | 100% | point |
| Gemini | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | range |
| Microsoft Copilot | 4 | 2 | 2 | 0–2 | 0–2 | 65–100 | 65% | profile |
| Grok | 2–3 | 2 | 2 | 2 | 2 | 85–92.5 | 70% | profile |
| Perplexity | 2 | 2 | 2 | 1–2 | 1–2 | 67.5–85 | 65% | profile |
| Mistral Vibe | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | range |
| Meta AI | 0–4 | 1–2 | 2 | 0–2 | 1–2 | 32.5–100 | 15% | profile |
| DeepSeek | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72.5 | 20% | profile |
| Qwen | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72.5 | 20% | profile |

## Editorial revisions v1.0 → v1.1

- **Grok, T:** 2–3. Independent toggle confirmed; choice at sign-up not established; ordinary non-use for training is ruled out by the published policy.
- **Gemini, R:** 1–2. Mixed periods and deletion initiation confirmed; a 30-day numerical deadline for an ordinary individual deleted chat was not established.
- **Perplexity, R:** 1–2. The 30-day account deletion interval is confirmed; no equivalent deadline for an individual thread was established.
- **Mistral Vibe, R:** 1–2. Qualitative timing (a short grace period) confirmed, but no numerical deadline for an ordinary deleted chat.
- **DeepSeek, T:** 1–3. Opt-out on request, depending on jurisdiction, confirmed. Independent toggle or sign-up choice not established. Ordinary content is eligible for training under the policy, so non-use is not confirmed.
- **DeepSeek, E:** 1–2. Copying history/requesting a portable copy available; full self-service account data export not confirmed.
- **Qwen, T:** 1–3. Opt-out on request documented in the official Training Data Summary in the dossier. Complete exclusion of ordinary content (including de-identified derivatives) from training is not established; independent toggle and documented sign-up choice not confirmed.
- **Qwen, E:** 1–2. Original dossier documents access/portability on request; full self-service export unconfirmed. Final review on 29 December 2026 accessed the complete English policy effective 17 December: access/portability on request, self-service account deletion and qualitative retention without an ordinary numerical single-chat deletion deadline. Anchors unchanged.

The 50 original evidence rows were preserved. The machine-readable table retains the original evidence text, links and caveats; editorial_revision explains changes. Key policies were checked selectively, not all 50 cells anew. On 29 December 2026, the full English Privacy Policy effective 17 December and Training Data Summary were visually checked. Both support the existing v1.1 bounds; no score changes. Higher anchors remain unknown where not documented, and no interface test was performed. The Russian-language site displayed an older policy dated 7 September, so the English edition was used. Anchor uncertainty is not a penalty for opacity.

[Download the original evidence table (CSV; evidence in English, editorial revisions in Russian)](/research/ai-caver-cdci-2026/evidence.csv).

## Sensitivity to weights

T/D/E/R/P variants: baseline 30/20/15/20/15; equal 20/20/20/20/20; training priority 45/15/10/20/10; retention priority 20/15/10/40/15; user control priority 20/25/25/15/15. All variants use the same revised anchors.

| Product | Baseline | Equal | Training | Retention | User control |
|---|---:|---:|---:|---:|---:|
| ChatGPT | 85 | 90 | 77.5 | 90 | 90 |
| Claude | 92.5 | 95 | 88.75 | 95 | 95 |
| Gemini | 75–85 | 80–90 | 67.5–77.5 | 70–90 | 82.5–90 |
| Microsoft Copilot | 65–100 | 60–100 | 70–100 | 45–100 | 70–100 |
| Grok | 85–92.5 | 90–95 | 77.5–88.75 | 90–95 | 90–95 |
| Perplexity | 67.5–85 | 70–90 | 62.5–77.5 | 62.5–90 | 75–90 |
| Mistral Vibe | 75–85 | 80–90 | 67.5–77.5 | 70–90 | 82.5–90 |
| Meta AI | 32.5–100 | 40–100 | 22.5–100 | 25–100 | 45–100 |
| DeepSeek | 25–72.5 | 25–75 | 23.75–68.75 | 17.5–55 | 30–80 |
| Qwen | 25–72.5 | 25–75 | 23.75–68.75 | 17.5–55 | 30–80 |

The exact scores for Claude and ChatGPT keep their relative order across all five weighting profiles. That does not prove Claude's superiority in general safety or identify a leader among the ten products. The result is sensitive to the anchors themselves and how they are defined.

## Sources and comparison scope

### ChatGPT

Scope: personal Free/Plus/Pro; signed-in standard chat.

- **T (2–2)** — [source 1](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).
- **D (2–2)** — [source 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **E (2–2)** — [source 1](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data).
- **R (2–2)** — [source 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **P (2–2)** — [source 1](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt); [source 2](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).

### Claude

Scope: personal Free/Pro/Max ordinary chat.

- **T (3–3)** — [source 1](https://www.anthropic.com/news/updates-to-our-consumer-terms); [source 2](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training).
- **D (2–2)** — [source 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **E (2–2)** — [source 1](https://privacy.claude.com/en/articles/9450526-export-your-claude-data).
- **R (2–2)** — [source 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **P (2–2)** — [source 1](https://support.claude.com/en/articles/12260368-use-incognito-chats).

### Gemini

Scope: adult signed-in personal Google account, Gemini Apps ordinary text chat.

- **T (2–2)** — [source 1](https://support.google.com/gemini/answer/13278892?hl=en-UM); [source 2](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **D (2–2)** — [source 1](https://support.google.com/gemini/answer/13666746); [source 2](https://support.google.com/gemini/answer/13278892?hl=en-UM).
- **E (2–2)** — [source 1](https://support.google.com/gemini/answer/16920332?hl=en-CA).
- **R (1–2)** — [source 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **P (2–2)** — [source 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).

### Microsoft Copilot

Scope: updated consumer Copilot app/web from 18 Aug 2026; personal Microsoft account.

- **T (4–4)** — [source 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **D (2–2)** — [source 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **E (2–2)** — [source 1](https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard.); [source 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **R (0–2)** — [source 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history); [source 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **P (0–2)** — [source 1](https://support.microsoft.com/en-us/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers).

### Grok

Scope: grok.com / Grok mobile signed-in adult consumer; not X.

- **T (2–3)** — [source 1](https://spacexsi.com/legal/faq); [source 2](https://grok.com/safety).
- **D (2–2)** — [source 1](https://spacexsi.com/legal/faq).
- **E (2–2)** — [source 1](https://spacexsi.com/legal/faq).
- **R (2–2)** — [source 1](https://spacexsi.com/legal/faq); [source 2](https://grok.com/safety).
- **P (2–2)** — [source 1](https://spacexsi.com/legal/faq); [source 2](https://grok.com/safety); [source 3](https://spacexsi.com/legal/privacy-policy).

### Perplexity

Scope: Free/Pro/Max Search ordinary chat; not Computer/Comet/Enterprise.

- **T (2–2)** — [source 1](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity).
- **D (2–2)** — [source 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **E (2–2)** — [source 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **R (1–2)** — [source 1](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information); [source 2](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **P (1–2)** — [source 1](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting); [source 2](https://www.perplexity.ai/help-center/en/articles/10968016-memory).

### Mistral Vibe

Scope: consumer Vibe chat/work conversational surface, formerly Le Chat; no enterprise/CLI.

- **T (2–2)** — [source 1](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models).
- **D (2–2)** — [source 1](https://help.mistral.ai/en/articles/347613-can-i-delete-a-chat-conversation).
- **E (2–2)** — [source 1](https://help.mistral.ai/en/articles/347623-how-do-i-export-my-data-from-vibe).
- **R (1–2)** — [source 1](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr).
- **P (2–2)** — [source 1](https://docs.mistral.ai/vibe).

### Meta AI

Scope: standalone Meta AI mobile/web adult consumer; US controls not universally verified; not Muse or messenger.

- **T (0–4)** — [source 1](https://about.fb.com/news/2025/04/making-ai-work-harder-for-europeans/amp/).
- **D (1–2)** — [source 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **E (2–2)** — [source 1](https://www.meta.com/help/artificial-intelligence/1314808549771571/); [source 2](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **R (0–2)** — [source 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **P (1–2)** — [source 1](https://www.meta.com/help/artificial-intelligence/1152563063682644/).

### DeepSeek

Scope: DeepSeek consumer signed-in chat, English-US policy version accessed.

- **T (1–3)** — [source 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **D (1–2)** — [source 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **E (1–2)** — [source 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **R (0–0)** — [source 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **P (0–2)** — [source 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).

### Qwen

Scope: international Qwen App / qwen.ai; privacy policy 17 Dec 2026.

- **T (1–3)** — [source 1](https://qwen.ai/privacypolicy); [source 2](https://qwen.ai/training-data-summary).
- **D (1–2)** — [source 1](https://qwen.ai/privacypolicy).
- **E (1–2)** — [source 1](https://qwen.ai/privacypolicy).
- **R (0–0)** — [source 1](https://qwen.ai/privacypolicy).
- **P (0–2)** — [source 1](https://qwen.ai/privacypolicy).
