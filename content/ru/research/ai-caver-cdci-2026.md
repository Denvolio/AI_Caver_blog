---
title: "AI Caver Consumer Data Controls Index 2026 — методология v1.1"
description: "Редакционное приложение к статье «Насколько безопасны ИИ-ассистенты? Что на самом деле показали инциденты 2026 года». Срез 28 декабря 2026 года.…"
slug: "ai-caver-cdci-2026"
translationKey: "ai-caver-cdci-2026"
date: 2026-12-29T13:27:24+01:00
lastmod: 2026-12-29T13:27:24+01:00
draft: false
author: "Denys Voroshylov"
---
Редакционное приложение к статье «Насколько безопасны ИИ-ассистенты? Что на самом деле показали инциденты 2026 года». Срез 28 декабря 2026 года. Редакционный документальный индекс, а не рейтинг общей безопасности. 

## Что измеряет индекс

Документированные механизмы управления пользовательскими данными в десяти конкретных потребительских продуктах, а не безопасность модели или вероятность ущерба. Использованы опубликованные политики и справка поставщиков, не тесты интерфейсов, серверов или исполнения запросов. Сравнение не распространяется автоматически на API, Enterprise, Education, агентные продукты, незалогиненных пользователей, детей и все страны. Доступность может отличаться по региону, тарифу и этапу развёртывания; private/temporary mode оценивается там, где он документирован как доступный.

## Рубрика и расчёт

| Код | Критерий | Вес | Максимум |
|---|---|---:|---:|
| T | Управление обучением | 30% | 4 |
| D | Удаление истории | 20% | 2 |
| E | Экспорт данных | 15% | 2 |
| R | Срок очистки/удержания | 20% | 2 |
| P | Режим вне обычной истории и обучения | 15% | 2 |

- **T:** 4 — явное неиспользование обычного потребительского контента для обучения фундаментальных моделей; 3 — документированный выбор при регистрации; 2 — самостоятельный отказ от обучения независимо от сохранения истории; 1 — ручной/условный запрос либо выбор связан с потерей истории; 0 — явно недоступно.
- **D:** 2 — самостоятельное индивидуальное удаление; 1 — пакетное, аккаунтное или удаление по запросу; 0 — явно отсутствует.
- **E:** 2 — самостоятельная выгрузка истории/данных аккаунта; 1 — копирование или запрос; 0 — явно отсутствует.
- **R:** 2 — задокументирован обычный срок очистки отдельного удалённого чата не позднее 30 дней; 1 — смешанные сроки, срок только для аккаунта или качественное указание короткого периода; 0 — опубликована открытая политика удержания без обычного числового предельного срока. Исключения по закону, безопасности, уже обработанным для обучения данным и деперсонализации указываются отдельно. Отсутствие найденной документации — неизвестность, не ноль.
- **P:** 2 — документирован режим вне обычной истории и обучения; 1 — подтверждена одна защита; 0 — режим явно отсутствует.

Для каждого критерия задаётся нижний и верхний документальный якорь. Установленная частичная возможность при неизвестности более совершенной кодируется диапазоном. Противоречащий опубликованной политике якорь не включается в диапазон. T=2 при явном стандартном default-on и самостоятельном opt-out, T=3 — когда подтверждён документированный выбор при регистрации; если схема начала использования не подтверждена, диапазон. Для R не предполагается существование 30-дневной гарантии, но когда подтверждена лишь частичная гарантия и отсутствие полной не установлено, верхняя граница допускает R=2. R=0 относится к опубликованной открытой политике, а не к отсутствию ответа поиска.

CDCI = сумма по критериям (вес × якорь / максимум). Нижняя граница — расчёт по всем нижним якорям, верхняя — по верхним. Покрытие — суммарный вес критериев, у которых нижний и верхний якоря совпадают. Это не доверительный интервал и не доля проверенных операций. 100% покрытия не означает 100% доказанную работоспособность. При 100% показывается точечный балл; 80–99% — диапазон; ниже 80% — профиль без ранжирования. Порог редакционный.

## Результаты v1.1

| Продукт | T | D | E | R | P | CDCI, баллы | Покрытие | Формат |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| ChatGPT | 2 | 2 | 2 | 2 | 2 | 85 | 100% | точечный |
| Claude | 3 | 2 | 2 | 2 | 2 | 92,5 | 100% | точечный |
| Gemini | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | диапазон |
| Microsoft Copilot | 4 | 2 | 2 | 0–2 | 0–2 | 65–100 | 65% | профиль |
| Grok | 2–3 | 2 | 2 | 2 | 2 | 85–92,5 | 70% | профиль |
| Perplexity | 2 | 2 | 2 | 1–2 | 1–2 | 67,5–85 | 65% | профиль |
| Mistral Vibe | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | диапазон |
| Meta AI | 0–4 | 1–2 | 2 | 0–2 | 1–2 | 32,5–100 | 15% | профиль |
| DeepSeek | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | профиль |
| Qwen | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | профиль |

## Журнал редакционных изменений v1.0 → v1.1

- **Grok, T:** 2–3. Независимый переключатель подтверждён; предусмотренный выбор непосредственно при регистрации не установлен, а обычное неиспользование контента для обучения исключено опубликованной политикой.
- **Gemini, R:** 1–2. Смешанные сроки и запуск удаления подтверждены; числовой 30-дневный предел для обычного отдельного удалённого чата не установлен проверенными документами.
- **Perplexity, R:** 1–2. Подтверждён 30-дневный срок для удаления аккаунта; отдельного треда — не установлен.
- **Mistral Vibe, R:** 1–2. Подтверждён качественный срок (короткий льготный период), не подтверждён числовой предел для обычного удалённого чата.
- **DeepSeek, T:** 1–3. Право на opt-out по запросу (в зависимости от юрисдикции) подтверждено; самостоятельный переключатель или документированный выбор при регистрации не установлен. Обычное неиспользование контента для обучения не подтверждается политикой, которая допускает такое использование.
- **DeepSeek, E:** 1–2. Доступно копирование истории/запрос переносимой копии; полноценная самостоятельная выгрузка данных аккаунта не подтверждена.
- **Qwen, T:** 1–3. Opt-out по запросу подтверждён официальным Training Data Summary. Полное исключение обучения обычным контентом (включая его деперсонализированные производные) не установлено; самостоятельный переключатель и документированный выбор при регистрации не подтверждены.
- **Qwen, E:** 1–2. В исходном досье зафиксированы права доступа/переносимости по запросу, самостоятельная полная выгрузка не подтверждена. В финальной сверке 29.12.2026 прочитан полный английский текст Privacy Policy от 17.12.2026: доступ/переносимость по запросу, самостоятельное удаление аккаунта, качественные сроки удержания без обычной числовой границы удаления отдельного чата. Якоря не меняются.

Исходные 50 строк не перезаписывались. Обновлённая машиночитаемая таблица сохраняет первоначальный текст доказательств, ссылки и оговорки; столбец editorial_revision объясняет изменения. На стадии черновика точечно перепроверены основные продуктовые политики, но не все 50 ячеек заново. Qwen: 29.12.2026 визуально проверены полный английский текст действующей Privacy Policy (редакция 17.12.2026) и Training Data Summary. Оба подтверждают документальные границы v1.1; значения не меняются. Отдельные более высокие якоря по-прежнему неизвестны; тест интерфейса не проводился. Русский перевод политики на сайте датирован 07.09.2026, поэтому использована английская редакция. Неопределённость якорей не является штрафом за непрозрачность.

[Скачать исходную таблицу доказательств (CSV; доказательства на английском, редакционные изменения на русском)](/research/ai-caver-cdci-2026/evidence.csv).

## Чувствительность к весам

Варианты T/D/E/R/P: базовый 30/20/15/20/15; равный 20/20/20/20/20; приоритет обучения 45/15/10/20/10; удержания 20/15/10/40/15; управления пользователем 20/25/25/15/15. Все варианты рассчитываются на одних и тех же переработанных якорях.

| Продукт | Базовый | Равные | Обучение | Удержание | Управление |
|---|---:|---:|---:|---:|---:|
| ChatGPT | 85 | 90 | 77,5 | 90 | 90 |
| Claude | 92,5 | 95 | 88,75 | 95 | 95 |
| Gemini | 75–85 | 80–90 | 67,5–77,5 | 70–90 | 82,5–90 |
| Microsoft Copilot | 65–100 | 60–100 | 70–100 | 45–100 | 70–100 |
| Grok | 85–92,5 | 90–95 | 77,5–88,75 | 90–95 | 90–95 |
| Perplexity | 67,5–85 | 70–90 | 62,5–77,5 | 62,5–90 | 75–90 |
| Mistral Vibe | 75–85 | 80–90 | 67,5–77,5 | 70–90 | 82,5–90 |
| Meta AI | 32,5–100 | 40–100 | 22,5–100 | 25–100 | 45–100 |
| DeepSeek | 25–72,5 | 25–75 | 23,75–68,75 | 17,5–55 | 30–80 |
| Qwen | 25–72,5 | 25–75 | 23,75–68,75 | 17,5–55 | 30–80 |

Точные оценки Claude и ChatGPT сохраняют порядок при всех пяти профилях весов; это не доказывает превосходства Claude по общей безопасности и не позволяет объявить лидера из десяти продуктов. Результат чувствителен к самим якорям и их определениям.

## Источники и области сравнения

### ChatGPT

Область: personal Free/Plus/Pro; signed-in standard chat.

- **T (2–2)** — [источник 1](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).
- **D (2–2)** — [источник 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **E (2–2)** — [источник 1](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data).
- **R (2–2)** — [источник 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **P (2–2)** — [источник 1](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt); [источник 2](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).

### Claude

Область: personal Free/Pro/Max ordinary chat.

- **T (3–3)** — [источник 1](https://www.anthropic.com/news/updates-to-our-consumer-terms); [источник 2](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training).
- **D (2–2)** — [источник 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **E (2–2)** — [источник 1](https://privacy.claude.com/en/articles/9450526-export-your-claude-data).
- **R (2–2)** — [источник 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **P (2–2)** — [источник 1](https://support.claude.com/en/articles/12260368-use-incognito-chats).

### Gemini

Область: adult signed-in personal Google account, Gemini Apps ordinary text chat.

- **T (2–2)** — [источник 1](https://support.google.com/gemini/answer/13278892?hl=en-UM); [источник 2](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **D (2–2)** — [источник 1](https://support.google.com/gemini/answer/13666746); [источник 2](https://support.google.com/gemini/answer/13278892?hl=en-UM).
- **E (2–2)** — [источник 1](https://support.google.com/gemini/answer/16920332?hl=en-CA).
- **R (1–2)** — [источник 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **P (2–2)** — [источник 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).

### Microsoft Copilot

Область: updated consumer Copilot app/web from 18 Aug 2026; personal Microsoft account.

- **T (4–4)** — [источник 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **D (2–2)** — [источник 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **E (2–2)** — [источник 1](https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard.); [источник 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **R (0–2)** — [источник 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history); [источник 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **P (0–2)** — [источник 1](https://support.microsoft.com/en-us/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers).

### Grok

Область: grok.com / Grok mobile signed-in adult consumer; not X.

- **T (2–3)** — [источник 1](https://spacexsi.com/legal/faq); [источник 2](https://grok.com/safety).
- **D (2–2)** — [источник 1](https://spacexsi.com/legal/faq).
- **E (2–2)** — [источник 1](https://spacexsi.com/legal/faq).
- **R (2–2)** — [источник 1](https://spacexsi.com/legal/faq); [источник 2](https://grok.com/safety).
- **P (2–2)** — [источник 1](https://spacexsi.com/legal/faq); [источник 2](https://grok.com/safety); [источник 3](https://spacexsi.com/legal/privacy-policy).

### Perplexity

Область: Free/Pro/Max Search ordinary chat; not Computer/Comet/Enterprise.

- **T (2–2)** — [источник 1](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity).
- **D (2–2)** — [источник 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **E (2–2)** — [источник 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **R (1–2)** — [источник 1](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information); [источник 2](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **P (1–2)** — [источник 1](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting); [источник 2](https://www.perplexity.ai/help-center/en/articles/10968016-memory).

### Mistral Vibe

Область: consumer Vibe chat/work conversational surface, formerly Le Chat; no enterprise/CLI.

- **T (2–2)** — [источник 1](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models).
- **D (2–2)** — [источник 1](https://help.mistral.ai/en/articles/347613-can-i-delete-a-chat-conversation).
- **E (2–2)** — [источник 1](https://help.mistral.ai/en/articles/347623-how-do-i-export-my-data-from-vibe).
- **R (1–2)** — [источник 1](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr).
- **P (2–2)** — [источник 1](https://docs.mistral.ai/vibe).

### Meta AI

Область: standalone Meta AI mobile/web adult consumer; US controls not universally verified; not Muse or messenger.

- **T (0–4)** — [источник 1](https://about.fb.com/news/2025/04/making-ai-work-harder-for-europeans/amp/).
- **D (1–2)** — [источник 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **E (2–2)** — [источник 1](https://www.meta.com/help/artificial-intelligence/1314808549771571/); [источник 2](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **R (0–2)** — [источник 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **P (1–2)** — [источник 1](https://www.meta.com/help/artificial-intelligence/1152563063682644/).

### DeepSeek

Область: DeepSeek consumer signed-in chat, English-US policy version accessed.

- **T (1–3)** — [источник 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **D (1–2)** — [источник 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **E (1–2)** — [источник 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **R (0–0)** — [источник 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **P (0–2)** — [источник 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).

### Qwen

Область: international Qwen App / qwen.ai; privacy policy 17 Dec 2026.

- **T (1–3)** — [источник 1](https://qwen.ai/privacypolicy); [источник 2](https://qwen.ai/training-data-summary).
- **D (1–2)** — [источник 1](https://qwen.ai/privacypolicy).
- **E (1–2)** — [источник 1](https://qwen.ai/privacypolicy).
- **R (0–0)** — [источник 1](https://qwen.ai/privacypolicy).
- **P (0–2)** — [источник 1](https://qwen.ai/privacypolicy).

