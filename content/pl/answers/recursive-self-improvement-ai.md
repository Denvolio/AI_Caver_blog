---
title: "Czy AI może doskonalić samą siebie? Czym jest rekurencyjne samodoskonalenie?"
seoTitle: "Czy AI może ulepszać samą siebie? Rekurencyjne samodoskonalenie"
description: "Czym samokontrola i dotrenowanie różnią się od rekurencyjnego samodoskonalenia, co AI już potrafi i które prognozy da się sprawdzić."
date: '2026-12-31T21:44:00+01:00'
lastmod: '2026-12-31T21:44:00+01:00'
slug: recursive-self-improvement-ai
translationKey: recursive-self-improvement-ai
author: Denys Voroshylov
draft: false
type: answers
answer_topic: future
tags:
- "rekurencyjne samodoskonalenie"
- "badania nad AI"
- "AGI"
categories:
- "AI w życiu codziennym"
images:
- /uploads/answer-recursive-self-improvement-ai-pl.webp
---

**Częściowo tak: AI już pomaga ulepszać kod, algorytmy i trenowanie nowych modeli. Pełnego rekurencyjnego samodoskonalenia, w którym system bez udziału ludzi tworzy zdolniejszego następcę, a ten powtarza cykl, publicznie nie potwierdzono.** Między tymi dwiema rzeczami jest kilka stopni i głośne nagłówki zwykle je przeskakują.

## Czym jest rekurencyjne samodoskonalenie?

Rekurencyjne samodoskonalenie (recursive self-improvement, RSI) to cykl, w którym AI tworzy ulepszoną wersję AI, a ta lepiej radzi sobie z tworzeniem kolejnej. Ważne są oba warunki: poprawiać się musi sama zdolność do ulepszania, a cykl musi się powtarzać. Jeden udany krok nic jeszcze nie mówi o drugim.

| Co się dzieje | Czy zmienia się sam model? | Czy to RSI? |
|---|---|---|
| Samokontrola: AI ponownie czyta odpowiedź i poprawia błąd | Nie, zmienia się tylko odpowiedź | Nie |
| Informacja zwrotna: system uwzględnia uwagi lub przechowuje notatki o dawnych zadaniach | Zwykle nie, zmienia się kontekst | Nie |
| Dotrenowanie: model uczy się na nowych danych lub ocenach | Tak, ale cel i proces wyznaczają ludzie | Nie |
| Automatyzacja części badań: AI pisze kod, prowadzi eksperymenty, szuka algorytmów | Pośrednio, przez następną wersję | Nie, ale to ważny składnik |
| Autonomiczne stworzenie nowego modelu: AI prowadzi cały cykl rozwoju | Pojawia się następca | Jeden obrót cyklu |
| Następca sam tworzy zdolniejszego następcę i tak dalej | Tak, z pokolenia na pokolenie | Tak |

*Klasyfikacja AI Caver. To nie harmonogram: stopnie mogą się mieszać, a dwa ostatnie mogą nigdy nie nastąpić.*

## Co AI potrafi już ulepszać?

Wyrazisty przykład to AlphaEvolve z Google DeepMind. System proponuje warianty programów, automatycznie je sprawdza i rozwija najlepsze. [Usprawnił między innymi trenowanie modeli](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/), na których sam jest oparty. Jedną z kluczowych operacji udało się przyspieszyć o 23%, a całe trenowanie Gemini [o około 1%](https://venturebeat.com/ai/meet-alphaevolve-the-google-ai-that-writes-its-own-code-and-just-saved-millions-in-computing-costs).

Pętla jest tu widoczna, ale domykają ją ludzie: wybrali zadanie, określili sposób sprawdzania i zdecydowali o użyciu wyniku. Poza tym jeden procent to oszczędność, a nie eksplozja inteligencji.

Współzałożyciel Anthropic Jack Clark [zebrał inne oznaki postępu](https://importai.substack.com/p/import-ai-455-automating-ai-research), a przy okazji pokazał lukę. W teście, w którym trzeba dotrenować model, najlepsze systemy osiągały na marzec 2026 roku 25–28%, a ludzie 51%.

## Czym asystent różni się od autonomicznego badacza?

Wyobraź sobie laboratorium. Najpierw naukowiec wymyśla eksperyment, a AI pisze kod i rysuje wykresy. Potem AI sama proponuje kilkanaście hipotez, ale dwie z nich wybiera człowiek. Na następnym stopniu maszyna decyduje, co sprawdzić, ile mocy obliczeniowej zużyć, kiedy porzucić nieudany pomysł i jaki wynik uznać za sukces.

To ostatnie jest najtrudniejsze. Badacze nazywają to smakiem: umiejętnością wyboru pytania, które warto zadać. Napisać setny wariant eksperymentu jest łatwiej, niż zrozumieć, że pierwszych dziewięćdziesiąt dziewięć odpowiadało na niewłaściwe pytanie.

![Gdzie przerywa się pętla samodoskonalenia. Kto dziś decyduje na każdym etapie. Hipoteza: Człowiek i AI; Eksperyment: AI pod kontrolą człowieka; Ocena: Człowiek i AI; Nowy model: Człowiek; Wybór celu: Człowiek.](/uploads/answer-recursive-self-improvement-ai-pl.webp)

*Pełne RSI wymaga, by to ogniwo domykało się bez ludzi, raz za razem. Źródła: schemat AI Caver, nie pomiar; State of AI Report 2026.*

Grupa AI Futures Project używa dla tego poziomu pojęcia SAR, „nadludzki badacz AI”: system w pełni automatyzuje programowanie w projekcie i wybiera kierunki nie gorzej niż najlepsi naukowcy. TED-AI oznacza u nich szerszy próg, przewagę nad czołowymi ekspertami niemal we wszystkich zadaniach. To różne zdarzenia i żadne z nich nie jest tożsame z RSI.

## Kiedy może do tego dojść?

[AI Futures](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the) uważa pojawienie się SAR w 2027 roku za prawdopodobne, a szanse na TED-AI przed 2028 rokiem ocenia na 35–65%. Prognoza obowiązuje pod warunkiem, że rozwój nie zostanie istotnie i celowo spowolniony. Autorzy przyznają też, że część danych ważnych dla oceny jest niedostępna publicznie.

Clark podał 4 maja 2026 roku dwa osobne szacunki. Prawdopodobieństwo, że czołowy model zdoła samodzielnie wytrenować następcę w 2027 roku: 30%. Do końca 2028 roku: około 60%. To różne horyzonty i nie wolno tych liczb dodawać ani podstawiać jednej za drugą.

Główny naukowiec OpenAI Jakub Pachocki [dopuszcza](https://openai.com/index/perplexity-and-intelligence/) już w 2027 roku falę fundamentalnych ulepszeń wstępnego trenowania z pomocą AI. Jednocześnie pełny cykl bez ludzkiego nadzoru opisuje jako coś, czego należy unikać, aby zachować kontrolę. Wszystkie trzy oceny pochodzą od ludzi głęboko zaangażowanych w temat i żadna nie jest wynikiem pomiaru.

## Czy przyspieszy to rozwój AI?

Może, ale nieskończone przyspieszanie nie jest gwarantowane. Eksperymenty wymagają układów scalonych, energii i czasu. Proste ulepszenia znajduje się najpierw, a kolejne kosztują więcej. A jeśli maszyna sama wymyśla sobie egzamin, może nauczyć się dobrze go zdawać, nie stając się mądrzejsza.

Sukces ma też drugą stronę. Im szybciej zmieniają się modele, tym mniej czasu mają ludzie, by zrozumieć, co właściwie się zmieniło. Za szybkość, dla której wszystko zaczęto, płaci się utratą możliwości sprawdzenia.

## Jak odróżnić prawdziwy przełom od głośnej deklaracji?

Zobacz, kto i co sprawdzał. Dziennikarz Casey Newton [przewiduje](https://www.platformer.news/7-predictions-for-2027/), że do końca 2027 roku co najmniej jedno czołowe laboratorium ogłosi: większość jego badań prowadzi AI, a ludzie tylko nadzorują. Aby ta prognoza się spełniła, wystarczy samo ogłoszenie.

[State of AI Report](https://www.stateof.ai/2026-explore/predictions) stawia poprzeczkę wyżej: autonomiczny zespół AI sam ustala program badań i wygrywa z zespołem kierowanym przez ludzi przy równym czasie i mocy obliczeniowej. Termin kontrolny to 8 października 2027 roku. Tu potrzebne są już protokół, warunki porównania i najlepiej niezależne powtórzenie.

Przekonujący dowód powinien odpowiadać na cztery pytania: kto wybrał cel, ile razy interweniowali ludzie, czy zasoby były równe i czy następca stał się lepszy w zadaniach, których twórcy wcześniej nie widzieli. W [AI Caver Forecast Tracker](/research/ai-caver-forecast-tracker-2027/pl.html) prognozy te zapisano jako F07, F09, F12, F13 i F14.

## Czy ChatGPT może uczyć się sam podczas rozmowy?

Potrafi uwzględniać to, co padło w rozmowie, a przy włączonej pamięci także niektóre wcześniejsze informacje. Poprawiona odpowiedź nie oznacza jednak, że model się przeuczył. Nowa wersja powstaje po osobnym trenowaniu, które organizuje twórca. Twój spór z chatbotem o przecinki na razie nie wywołuje więc eksplozji inteligencji.

**Zobacz też:** [AI w 2027 roku: o co spierają się eksperci](/pl/posts/ai-in-2027/) · [Czym ASI różni się od AGI?](/pl/answers/agi-vs-asi/) · [Jak blisko jesteśmy AGI?](/pl/answers/how-close-are-we-to-agi/)

*Stan badań: 30 grudnia 2026 roku.*
