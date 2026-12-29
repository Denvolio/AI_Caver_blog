---
title: "AI Caver Consumer Data Controls Index 2026 — metodologia v1.1"
description: "Aneks redakcyjny do artykułu „Czy asystenci AI są bezpieczni? Co naprawdę mówią nam incydenty z 2026 roku”. Data graniczna badania: 28 grudnia 2026 r."
slug: "ai-caver-cdci-2026"
translationKey: "ai-caver-cdci-2026"
date: 2026-12-29T13:27:24+01:00
lastmod: 2026-12-29T13:27:24+01:00
draft: false
author: "Denys Voroshylov"
---
Aneks redakcyjny do artykułu „Czy asystenci AI są bezpieczni? Co naprawdę mówią nam incydenty z 2026 roku”. Data graniczna badania: 28 grudnia 2026 r.

## Co mierzy indeks

Udokumentowane mechanizmy kontroli danych użytkowników w dziesięciu konkretnych produktach konsumenckich, a nie bezpieczeństwo modelu ani prawdopodobieństwo szkody. Korzystamy z opublikowanych polityk dostawców i stron pomocy, nie z testów interfejsów, serwerów lub wykonywania zapytań. Porównanie nie rozciąga się automatycznie na API, produkty Enterprise, Education, agentów, niezalogowanych użytkowników, dzieci ani wszystkie kraje. Dostępność funkcji może zależeć od regionu, planu i etapu wdrożenia; tryb prywatny/tymczasowy oceniamy tam, gdzie jest udokumentowany jako dostępny.

## Kryteria i obliczenia

| Kod | Kryterium | Waga | Maksimum |
|---|---|---:|---:|
| T | Kontrola trenowania | 30% | 4 |
| D | Usuwanie historii | 20% | 2 |
| E | Eksport danych | 15% | 2 |
| R | Okres usuwania/przechowywania | 20% | 2 |
| P | Tryb poza zwykłą historią i trenowaniem | 15% | 2 |

- **T:** 4 — wyraźnie zadeklarowany brak wykorzystania zwykłych treści konsumenckich do trenowania modeli bazowych; 3 — udokumentowany wybór podczas rejestracji; 2 — samoobsługowa rezygnacja niezależna od przechowywania historii; 1 — rezygnacja na wniosek lub warunkowa albo wybór powiązany z utratą historii; 0 — wyraźnie niedostępna.
- **D:** 2 — samoobsługowe usuwanie pojedynczych rozmów; 1 — usuwanie zbiorcze, na poziomie konta lub na wniosek; 0 — wyraźny brak.
- **E:** 2 — samoobsługowy eksport historii/danych konta; 1 — kopiowanie lub wniosek o kopię; 0 — wyraźny brak.
- **R:** 2 — udokumentowane zwykłe ostateczne usunięcie pojedynczych skasowanych czatów w ciągu 30 dni; 1 — zróżnicowane terminy, termin jedynie na poziomie konta lub jakościowe określenie krótkiego okresu; 0 — opublikowana polityka bez zwykłej liczbowej górnej granicy przechowywania. Wyjątki związane z prawem, bezpieczeństwem, danymi przetworzonymi do trenowania i usuwaniem cech identyfikujących odnotowuje się osobno. Nieodnaleziona dokumentacja oznacza niewiadomą, nie zero.
- **P:** 2 — udokumentowany tryb poza zwykłą historią i trenowaniem; 1 — potwierdzone jedno zabezpieczenie; 0 — wyraźny brak trybu.

Każde kryterium ma dolny i górny poziom punktacji wynikający z dokumentacji. Potwierdzoną częściową funkcjonalność z możliwością istnienia bardziej zaawansowanej zapisuje się jako przedział. Wyklucza się poziomy sprzeczne z opublikowaną polityką. T=2, gdy wyraźnie określono domyślne włączenie w zwykłym trybie i niezależną rezygnację; T=3, gdy udokumentowano wybór podczas rejestracji. Jeśli rozwiązania przy rejestracji nie potwierdzono, stosuje się przedział. Nie należy zakładać 30-dniowej gwarancji dla R, ale gdy potwierdzono jedynie częściową gwarancję, a pełnej nie wykluczono, R=2 pozostaje możliwe. R=0 odnosi się do opublikowanej polityki bez określonej górnej granicy czasowej, a nie do niepowodzenia wyszukiwania.

CDCI = suma(waga × poziom punktacji / maksimum). Dolna granica wykorzystuje wszystkie dolne poziomy, górna — wszystkie górne. Pokrycie to łączna waga kryteriów, których dolne i górne poziomy są identyczne. Nie jest to ani przedział ufności, ani udział zweryfikowanych operacji. 100% pokrycia nie oznacza 100% udowodnionej funkcjonalności. Przy 100% pokazujemy dokładny wynik punktowy; przy 80–99% — przedział; poniżej 80% — profil bez miejsca w rankingu. Próg jest decyzją redakcyjną.

## Wyniki v1.1

| Produkt | T | D | E | R | P | CDCI, punkty | Pokrycie | Forma |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| ChatGPT | 2 | 2 | 2 | 2 | 2 | 85 | 100% | dokładny |
| Claude | 3 | 2 | 2 | 2 | 2 | 92,5 | 100% | dokładny |
| Gemini | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | przedział |
| Microsoft Copilot | 4 | 2 | 2 | 0–2 | 0–2 | 65–100 | 65% | profil |
| Grok | 2–3 | 2 | 2 | 2 | 2 | 85–92,5 | 70% | profil |
| Perplexity | 2 | 2 | 2 | 1–2 | 1–2 | 67,5–85 | 65% | profil |
| Mistral Vibe | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | przedział |
| Meta AI | 0–4 | 1–2 | 2 | 0–2 | 1–2 | 32,5–100 | 15% | profil |
| DeepSeek | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | profil |
| Qwen | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | profil |

## Zmiany redakcyjne v1.0 → v1.1

- **Grok, T:** 2–3. Potwierdzono niezależny przełącznik; nie ustalono wyboru podczas rejestracji; opublikowana polityka wyklucza brak wykorzystania zwykłych treści do trenowania.
- **Gemini, R:** 1–2. Potwierdzono zróżnicowane okresy i rozpoczęcie procesu usuwania; nie ustalono liczbowego 30-dniowego terminu ostatecznego usunięcia zwykłego pojedynczego skasowanego czatu.
- **Perplexity, R:** 1–2. Potwierdzono 30-dniowy termin usunięcia konta; nie ustalono równoważnego terminu odnoszącego się do pojedynczego wątku.
- **Mistral Vibe, R:** 1–2. Potwierdzono jakościowo określony czas (krótki okres karencji), ale nie termin liczbowy dla zwykłego usuniętego czatu.
- **DeepSeek, T:** 1–3. Potwierdzono rezygnację na wniosek, zależną od jurysdykcji. Nie ustalono niezależnego przełącznika ani wyboru podczas rejestracji. Zwykłe treści mogą być używane do trenowania zgodnie z polityką, więc nie potwierdzono ich niewykorzystywania.
- **DeepSeek, E:** 1–2. Dostępne kopiowanie historii/złożenie wniosku o kopię nadającą się do przeniesienia; nie potwierdzono pełnego samoobsługowego eksportu danych konta.
- **Qwen, T:** 1–3. Rezygnacja na wniosek udokumentowana w oficjalnym Training Data Summary w dossier. Nie ustalono całkowitego wykluczenia zwykłych treści (w tym pochodnych pozbawionych cech identyfikujących) z trenowania; nie potwierdzono niezależnego przełącznika ani udokumentowanego wyboru podczas rejestracji.
- **Qwen, E:** 1–2. Pierwotne dossier dokumentuje dostęp i przenoszenie danych na wniosek; pełnego samoobsługowego eksportu nie potwierdzono. Podczas końcowej weryfikacji 29 grudnia 2026 r. uzyskano dostęp do pełnej polityki anglojęzycznej obowiązującej od 17 grudnia: dostęp/przenoszenie na wniosek, samoobsługowe usunięcie konta i jakościowo określona retencja bez zwykłego liczbowego terminu usunięcia pojedynczego czatu. Poziomy punktacji bez zmian.

Zachowano 50 pierwotnych wierszy dowodowych. Tabela w formacie nadającym się do odczytu maszynowego zachowuje oryginalną treść dowodów, odnośniki i zastrzeżenia; kolumna editorial_revision wyjaśnia zmiany. Kluczowe polityki sprawdzono wybiórczo, a nie wszystkie 50 pozycji od nowa. 29 grudnia 2026 roku wizualnie zweryfikowano pełną anglojęzyczną politykę prywatności Qwen obowiązującą od 17 grudnia oraz Training Data Summary. Oba dokumenty potwierdzają dotychczasowe granice v1.1; nie zmieniono wyników. Wyższe poziomy pozostają nieznane, jeśli nie są udokumentowane; nie przeprowadzono testów interfejsu. Rosyjskojęzyczna witryna wyświetlała starszą politykę z 7 września, dlatego zastosowano wydanie anglojęzyczne. Niepewność poziomów punktacji nie jest karą za brak przejrzystości.

[Pobierz oryginalną tabelę dowodów (CSV; dowody po angielsku, zmiany redakcyjne po rosyjsku)](/research/ai-caver-cdci-2026/evidence.csv).

## Wrażliwość na wagi

Warianty T/D/E/R/P: podstawowy 30/20/15/20/15; równy 20/20/20/20/20; priorytet trenowania 45/15/10/20/10; priorytet przechowywania 20/15/10/40/15; priorytet kontroli użytkownika 20/25/25/15/15. Wszystkie warianty wykorzystują te same zaktualizowane poziomy punktacji.

| Produkt | Podstawowy | Równe | Trenowanie | Przechowywanie | Kontrola użytkownika |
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

Dokładne wyniki Claude'a i ChatGPT zachowują kolejność względną we wszystkich pięciu profilach wag. Nie dowodzi to wyższości Claude'a pod względem ogólnego bezpieczeństwa ani nie wskazuje lidera wśród dziesięciu produktów. Wynik jest wrażliwy na same poziomy punktacji i sposób ich zdefiniowania.

## Źródła i zakres porównania

### ChatGPT

Zakres: osobiste plany Free/Plus/Pro; standardowy czat zalogowanego użytkownika.

- **T (2–2)** — [źródło 1](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).
- **D (2–2)** — [źródło 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **E (2–2)** — [źródło 1](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data).
- **R (2–2)** — [źródło 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **P (2–2)** — [źródło 1](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt); [źródło 2](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).

### Claude

Zakres: osobiste plany Free/Pro/Max; zwykły czat.

- **T (3–3)** — [źródło 1](https://www.anthropic.com/news/updates-to-our-consumer-terms); [źródło 2](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training).
- **D (2–2)** — [źródło 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **E (2–2)** — [źródło 1](https://privacy.claude.com/en/articles/9450526-export-your-claude-data).
- **R (2–2)** — [źródło 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **P (2–2)** — [źródło 1](https://support.claude.com/en/articles/12260368-use-incognito-chats).

### Gemini

Zakres: osobiste konto Google zalogowanego dorosłego; zwykły czat tekstowy Gemini Apps.

- **T (2–2)** — [źródło 1](https://support.google.com/gemini/answer/13278892?hl=en-UM); [źródło 2](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **D (2–2)** — [źródło 1](https://support.google.com/gemini/answer/13666746); [źródło 2](https://support.google.com/gemini/answer/13278892?hl=en-UM).
- **E (2–2)** — [źródło 1](https://support.google.com/gemini/answer/16920332?hl=en-CA).
- **R (1–2)** — [źródło 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **P (2–2)** — [źródło 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).

### Microsoft Copilot

Zakres: zaktualizowana aplikacja/witryna konsumencka Copilot od 18 sierpnia 2026 r.; osobiste konto Microsoft.

- **T (4–4)** — [źródło 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **D (2–2)** — [źródło 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **E (2–2)** — [źródło 1](https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard.); [źródło 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **R (0–2)** — [źródło 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history); [źródło 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **P (0–2)** — [źródło 1](https://support.microsoft.com/en-us/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers).

### Grok

Zakres: grok.com / mobilny Grok dla zalogowanych dorosłych konsumentów; nie X.

- **T (2–3)** — [źródło 1](https://spacexsi.com/legal/faq); [źródło 2](https://grok.com/safety).
- **D (2–2)** — [źródło 1](https://spacexsi.com/legal/faq).
- **E (2–2)** — [źródło 1](https://spacexsi.com/legal/faq).
- **R (2–2)** — [źródło 1](https://spacexsi.com/legal/faq); [źródło 2](https://grok.com/safety).
- **P (2–2)** — [źródło 1](https://spacexsi.com/legal/faq); [źródło 2](https://grok.com/safety); [źródło 3](https://spacexsi.com/legal/privacy-policy).

### Perplexity

Zakres: zwykły czat Free/Pro/Max Search; nie Computer/Comet/Enterprise.

- **T (2–2)** — [źródło 1](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity).
- **D (2–2)** — [źródło 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **E (2–2)** — [źródło 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **R (1–2)** — [źródło 1](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information); [źródło 2](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **P (1–2)** — [źródło 1](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting); [źródło 2](https://www.perplexity.ai/help-center/en/articles/10968016-memory).

### Mistral Vibe

Zakres: konsumencki interfejs konwersacyjny Vibe do rozmów/pracy, dawniej Le Chat; bez enterprise/CLI.

- **T (2–2)** — [źródło 1](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models).
- **D (2–2)** — [źródło 1](https://help.mistral.ai/en/articles/347613-can-i-delete-a-chat-conversation).
- **E (2–2)** — [źródło 1](https://help.mistral.ai/en/articles/347623-how-do-i-export-my-data-from-vibe).
- **R (1–2)** — [źródło 1](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr).
- **P (2–2)** — [źródło 1](https://docs.mistral.ai/vibe).

### Meta AI

Zakres: samodzielna mobilna/webowa Meta AI dla dorosłych; nie potwierdzono powszechności mechanizmów USA w innych regionach; nie Muse ani komunikator.

- **T (0–4)** — [źródło 1](https://about.fb.com/news/2025/04/making-ai-work-harder-for-europeans/amp/).
- **D (1–2)** — [źródło 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **E (2–2)** — [źródło 1](https://www.meta.com/help/artificial-intelligence/1314808549771571/); [źródło 2](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **R (0–2)** — [źródło 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **P (1–2)** — [źródło 1](https://www.meta.com/help/artificial-intelligence/1152563063682644/).

### DeepSeek

Zakres: czat konsumencki DeepSeek zalogowanego użytkownika, dostęp do polityki w wersji angielskiej USA.

- **T (1–3)** — [źródło 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **D (1–2)** — [źródło 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **E (1–2)** — [źródło 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **R (0–0)** — [źródło 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **P (0–2)** — [źródło 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).

### Qwen

Zakres: międzynarodowy Qwen App / qwen.ai; polityka prywatności z 17 grudnia 2026 r.

- **T (1–3)** — [źródło 1](https://qwen.ai/privacypolicy); [źródło 2](https://qwen.ai/training-data-summary).
- **D (1–2)** — [źródło 1](https://qwen.ai/privacypolicy).
- **E (1–2)** — [źródło 1](https://qwen.ai/privacypolicy).
- **R (0–0)** — [źródło 1](https://qwen.ai/privacypolicy).
- **P (0–2)** — [źródło 1](https://qwen.ai/privacypolicy).
