---
title: "Czym jest agentic commerce i jak agenci AI płacą za zakupy?"
seoTitle: "Agentic commerce: jak agenci AI płacą za zakupy"
description: "Jak agent AI szuka produktu, dostaje prawo do płatności i kupuje. Kto odpowiada za błąd, co mówią zasady Visa i jak odzyskać pieniądze."
date: '2026-12-31T21:44:00+01:00'
lastmod: '2026-12-31T21:44:00+01:00'
slug: what-is-agentic-commerce
translationKey: what-is-agentic-commerce
author: Denys Voroshylov
draft: false
type: answers
answer_topic: business
tags:
- "agenci AI"
- "płatności"
- "automatyzacja"
categories:
- "Biznes i AI"
images:
- /uploads/answer-what-is-agentic-commerce-pl.webp
---

**Handel agentowy (agentic commerce) to zakupy, w których agent AI na zlecenie człowieka szuka produktu, porównuje oferty i może sam dokonać płatności.** Własnych pieniędzy agent nie ma. Korzysta z uprawnienia płatniczego, którego udzielił posiadacz karty, w określonych granicach: na co, ile i do kiedy.

## Jak agent AI robi zakupy?

Załóżmy, że piszesz: „Kup młynek do kawy do 120 euro, z dostawą do piątku i możliwością zwrotu”. Dalej dzieje się mniej więcej to.

1. **Zlecenie.** Agent zamienia prośbę na warunki: produkt, limit ceny, termin, wymagania dotyczące zwrotu.
2. **Wyszukiwanie.** Porównuje oferty i odrzuca niepasujące, na przykład tani model z dostawą w poniedziałek.
3. **Uprawnienie.** Potwierdzasz, że agent może użyć karty na tych warunkach. Zamiast numeru karty stosuje się zwykle token, cyfrowy zamiennik danych płatniczych.
4. **Płatność.** Sklep otrzymuje zamówienie, a sieć płatnicza i bank sprawdzają transakcję. Bank może ją odrzucić.
5. **Sprawdzenie.** Agent zwraca numer zamówienia, kwotę i warunki. Pozostaje porównać je z pierwotną prośbą.

Ostatni krok łatwo pominąć, a szkoda. Udana płatność dowodzi, że pieniądze wyszły z konta. Nie dowodzi, że kupiono właściwy młynek.

Asystent, który znalazł produkt i odesłał cię na stronę sklepu, to łagodniejsza wersja tego samego pomysłu. Czym różni się system, który odpowiada, od systemu, który działa, wyjaśniamy [tutaj](/pl/answers/generative-ai-vs-agentic-ai/).

![Droga jednego zakupu agenta. Przykład: młynek do kawy do 120 euro. 1. Zlecenie: Produkt, cena, termin (Ty); 2. Szukanie: Porównuje i odrzuca oferty (Agent AI); 3. Zgoda: Kwota, ważność, warunki zwrotu (Ty); 4. Płatność: Zamówienie i kontrola transakcji (Agent, sieć płatnicza, bank); 5. Kontrola: Czy zamówienie zgadza się z prośbą? (Ty).](/uploads/answer-what-is-agentic-commerce-pl.webp)

*Udana płatność nie dowodzi, że kupiono właściwy produkt. Źródła: Visa Core Rules, 24 października 2026, sekcja 4.1.23; schemat AI Caver.*

## Kto daje agentowi prawo do płacenia?

Człowiek, a sieć płatnicza określa, jak to prawo ująć. W [zasadach Visa z 24 października 2026 roku](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) jest osobna sekcja 4.1.23. Dostawca agenta musi uzyskać zgodę posiadacza karty, kupować wyłącznie według jego kryteriów i jasno wskazać, kiedy zlecenie wygasa. Zakup u sprzedawcy z ograniczoną polityką zwrotów wymaga odrębnej zgody lub potwierdzenia, a dane o zamówieniu muszą być dostępne przez co najmniej 120 dni.

Mastercard rozwija [Agent Pay](https://www.mastercard.com/au/en/news-and-trends/stories/2025/agentic-commerce-framework.html): agenci są rejestrowani i weryfikowani, a płacą specjalnymi „agentowymi” tokenami, dzięki którym transakcję można prześledzić. Przedstawiciel firmy [mówił](https://www.bankinfosecurity.com/autonomous-payment-or-anarchy-ai-gets-purchasing-power-a-28556) o limitach, powiadomieniach i możliwości cofnięcia dostępu.

Wszystko to opisy zasad i produktów samych sieci płatniczych. Jak sprawnie działają w konkretnym banku, sklepie i u konkretnego agenta, trzeba sprawdzać osobno.

## Kto odpowiada, jeśli agent kupił nie to?

Tu kończy się wygoda. Punkt 4.1.23.10 zasad Visa nakłada odpowiedzialność za działania takiego agenta na posiadacza karty. Innymi słowy, zdanie „to nie ja, to moja AI” samo w sobie może nie pomóc.

Odpowiadać za zlecenie i stracić prawo do reklamacji to jednak dwie różne rzeczy. Towar mógł nie dotrzeć, sprzedawca mógł się pomylić, agent mógł wyjść poza twoje warunki, a kartą mogli posłużyć się oszuści. Według [analizy firmy Chargeflow](https://www.chargeflow.io/blog/agentic-commerce-regulation-what-merchants-need-to-know), która zajmuje się obciążeniami zwrotnymi, zasady Visa nie wprowadzają osobnej procedury sporu dla zakupów agentów i obowiązują zwykłe. Wynik zależy od przyczyny sporu, dowodów, banku i prawa twojego kraju.

Sprawa wyraźnie nie jest zamknięta. State of AI Report [oczekuje](https://www.stateof.ai/2026-explore/predictions), że do 8 października 2027 roku Visa lub Mastercard wprowadzi regułę przypisującą odpowiedzialność właśnie w sporach o zakupy dokonane przez agentów. Jest tam też prognoza, że jeden ze stanów USA zobowiąże firmy do przyjmowania od agentów AI konsumentów rezygnacji z usług i roszczeń. To prognozy, a nie obowiązujące przepisy. W naszym [rejestrze](/research/ai-caver-forecast-tracker-2027/pl.html) zapisano je jako F05 i F08.

## Czy można anulować zakup lub odzyskać pieniądze?

Zwykle obowiązują te same zasady co bez agenta: warunki sklepu, lokalne prawo i procedury banku. Cofnięcie dostępu zatrzyma kolejne zakupy, ale nie anuluje opłaconego już zamówienia. Dlatego warunki zwrotu lepiej wpisać w samo zlecenie, niż przypominać sobie o nich po dostawie.

I zachowaj trzy rzeczy: pierwotną prośbę, potwierdzone warunki i paragon. W razie sporu trzeba będzie pokazać różnicę między tym, na co pozwoliłeś, a tym, co zrobił agent.

## Czy AI może sama zarabiać i prowadzić firmę?

Umiejętność płacenia tego nie dowodzi. Agent może opłacać serwery z cudzego konta, tak jak karta firmowa opłaca taksówkę. Nie staje się przez to osobą, która zawiera umowy i odpowiada za długi.

Mustafa Suleyman [przewiduje](https://mustafa-suleyman.ai/15-predictions-for-ai-in-2027) na 2027 rok agentów, którzy kierują całymi firmami i sami opłacają potrzebne obliczenia. Uważa też, że takich agentów należy zakazać. W naszym rejestrze to F02, a potwierdzenie wymaga niezależnie opisanej firmy, w której AI podejmuje istotne decyzje, a przychody pokrywają koszty obliczeń. Nawet to nie jest jeszcze zyskiem: zostają reklama, zwroty, podatki i ludzie, o których zapomniano wspomnieć w prezentacji.

## Jak spróbować bez zbędnego ryzyka?

Zacznij od niedrogiego zakupu, który łatwo zwrócić. Ustal limit kwoty i termin zlecenia, zostaw potwierdzenie przed płatnością, włącz powiadomienia banku i w miarę możliwości użyj osobnej karty z limitem. Nie dawaj agentowi dostępu do poczty i wszystkich kont z powodu jednego młynka. O ryzyku takich uprawnień piszemy w analizie [Czy asystenci AI są bezpieczni?](/pl/posts/how-safe-are-ai-assistants/)

Dobry agent zaoszczędzi ci wieczór. Ale o tym, ile mu powierzyć, na razie lepiej decydować przed zakupem, a nie w korespondencji z działem obsługi klienta.

**Zobacz też:** [AI w 2027 roku: o co spierają się eksperci](/pl/posts/ai-in-2027/) · [Rzeczywiste przykłady agentów AI](/pl/answers/ai-agent-examples/) · [Generatywna AI a agentowa AI](/pl/answers/generative-ai-vs-agentic-ai/)

*Stan badań: 30 grudnia 2026 roku. Materiał nie stanowi porady prawnej ani finansowej.*
