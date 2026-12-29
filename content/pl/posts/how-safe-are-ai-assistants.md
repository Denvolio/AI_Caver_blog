---
title: Czy asystenci AI są bezpieczni? Co naprawdę mówią nam incydenty z 2026 roku
seoTitle: Czy asystenci AI są bezpieczni? Incydenty, prywatność i ryzyko w 2026 roku
description: Czy korzystanie z AI jest bezpieczne? Incydenty z 2026 roku, wiarygodność zaleceń, prywatność, uprawnienia agentów i indeks CDCI.
categories:
- AI w życiu codziennym
tags:
- bezpieczeństwo AI
- prywatność danych
- agenci AI
- ChatGPT
- CDCI
slug: how-safe-are-ai-assistants
translationKey: how-safe-are-ai-assistants
date: '2026-12-29T13:27:24+01:00'
lastmod: '2026-12-29T13:27:24+01:00'
draft: false
author: Denys Voroshylov
featuredImage: /uploads/how-safe-are-ai-assistants-hero.webp
images:
- /uploads/how-safe-are-ai-assistants-hero.webp
featuredImageAlt: 'Kobieta siedzi w fotelu w salonie naprzeciw trzech hologramów: urzędniczki zajmującej się dokumentami, uczonego w todze i programisty przy laptopie.'
featuredImageCaption: 'Trzy wymiary bezpieczeństwa AI: prywatność danych, wiarygodność rekomendacji i uprawnienia do działania. Ilustracja redakcyjna AI Caver.'
---

*Analiza udokumentowanych incydentów, badań naukowych i mechanizmów ochrony danych w dziesięciu usługach AI.*

W lutym 2026 roku inżynier Alexey Grigorev poprosił Claude Code o pomoc w migracji strony internetowej do infrastruktury chmurowej. W trakcie pracy agent usunął infrastrukturę zupełnie innego projektu — platformy edukacyjnej DataTalks.Club. Zniknęła baza danych wraz z automatycznymi kopiami zapasowymi, do których właściciel miał dostęp.

Dane udało się odzyskać z pomocą AWS. To doświadczenie skłoniło jednak programistę do całkowitej zmiany podejścia do agentów AI: zamiast pozwalać im na automatyczne wykonywanie operacji infrastrukturalnych, postanowił zlecać im przygotowanie planu, samodzielnie go weryfikować i osobiście wykonywać kluczowe czynności. [Szczegółowo opisał to, co się stało, na swoim blogu](https://aishippingblog.com/p/how-i-dropped-our-production-database).

W tej historii istotne jest nie tylko to, że agent się pomylił. Ludzie i tradycyjne oprogramowanie również popełniają błędy. Istotne jest to, że błąd AI wykroczył daleko poza okno, w którym prowadziła rozmowę z użytkownikiem.

Praktycznie to samo pytanie pojawia się, gdy przesyłamy dokumentację medyczną do ChatGPT, powierzamy Gemini zaplanowanie trasy w nieznanym terenie, omawiamy z Claude'em konflikt rodzinny lub dajemy AI dostęp do korespondencji służbowej. Za każdym razem jednak narażamy na ryzyko zupełnie inne rzeczy.

Czy w ogóle można bezpiecznie korzystać ze sztucznej inteligencji? Tak. Jednak odpowiedź na to pytanie wymaga rozróżnienia co najmniej trzech wymiarów bezpieczeństwa:

- **Prywatność:** co dzieje się z informacjami, które otrzymuje AI?
- **Wiarygodność rekomendacji:** na ile zasługują na zaufanie jej wnioski i na ile pozostają spójne w trakcie rozmowy?
- **Uprawnienia:** jakie konsekwencje może wywołać AI, gdy wolno jej nie tylko odpowiadać, ale również działać?

W 2026 roku pojawiło się wystarczająco dużo materiałów, aby przyjrzeć się każdemu z tych wymiarów osobno. Właśnie to postanowiliśmy zrobić w AI Caver.

## 1. Co naprawdę wiemy o incydentach z udziałem AI w 2026 roku

Gdy rozmawiamy o bezpieczeństwie technologii, naturalnie chcemy mieć prosty wskaźnik mówiący o tym, jak często coś idzie nie tak: na przykład liczbę wypadków na milion podróży albo awarii na tysiąc godzin pracy.

W przypadku konsumenckich usług AI nie dysponujemy jeszcze równie wygodnymi i porównywalnymi statystykami.

Na potrzeby badania AI Caver zebraliśmy i zestawiliśmy wyniki kilku niezależnych wyszukiwań dotyczących incydentów, prac naukowych, dokumentów sądowych i regulacyjnych, relacji programistów oraz publikacji medialnych. Po dodatkowej rundzie weryfikacji rozszerzony rejestr obejmował 156 zachowanych wpisów i kolejnych 48 wpisów kandydujących, które nie spełniły kryteriów włączenia do głównego zbioru danych.

Poważnym błędem byłoby jednak nazwanie tych 156 wpisów incydentami, w których AI wyrządziła ludziom szkodę w 2026 roku. Oto, co rzeczywiście zawiera rejestr.

| Kategoria wpisu | Liczba |
|---|---:|
| Działanie prawne lub regulacyjne | 55 |
| Niebezpieczne zachowanie bez stwierdzonej szkody | 33 |
| Eksperyment lub podatność | 25 |
| Rzeczywista szkoda według klasyfikacji rejestru | 20 |
| Celowe nadużycie ze strony osób trzecich | 20 |
| Szkoda, której zapobieżono | 3 |
| **Łącznie** | **156** |

![156 wpisów: 55 działań prawnych lub regulacyjnych, 33 niebezpieczne zachowania bez stwierdzonej szkody, 25 eksperymentów lub podatności, 20 zdarzeń ze szkodą, 20 nadużyć osób trzecich i 3 przypadki szkody, której zapobieżono.](/uploads/how-safe-are-ai-assistants-01-incident-register-pl.webp)

*Liczby według pierwotnej klasyfikacji rejestru, nie liczba niezależnie potwierdzonych przypadków szkody. Źródło: AI Caver / rozszerzony rejestr Perplexity, stan na 28 grudnia 2026 r.*

Spośród 20 wpisów dotyczących nadużyć ze strony osób trzecich dalszych 12 oznaczono w rejestrze jako przypadki związane z rzeczywistą szkodą. Łącznie 32 wpisy mają takie oznaczenie, z czego 28 ma ustaloną datę zdarzenia w 2026 roku, a w czterech przypadkach data jest nieznana. Dziewięć wpisów oznaczonych jako związane ze szkodą dotyczy środowisk badawczych lub wewnętrznych, nie zwykłych czatów konsumenckich.

Nawet tych 28 wpisów nie należy traktować jako niezależnie potwierdzonych przypadków szkody spowodowanej błędem modelu. Niektóre opisują nadużycia ze strony osób trzecich, konsekwencje techniczne lub powiązane zdarzenia; nie zweryfikowaliśmy niezależnie każdego wpisu. Ponadto tylko 98 ze 156 wpisów dotyczy zdarzeń, których data jednoznacznie przypada na 2026 rok. W pozostałych przypadkach data jest nieznana, czas zdarzenia ustalono jedynie częściowo lub w 2026 roku doszło do ujawnienia bądź działania prawnego dotyczącego wcześniejszego zdarzenia.

Rejestr pokazuje jednak, jak różne sytuacje mogą kryć się pod nagłówkami o „niebezpiecznej AI”. Pozew sądowy, podatność wykryta przez specjalistów przed jej wykorzystaniem oraz potwierdzone usunięcie danych roboczych nie są zamiennymi jednostkami statystycznymi.

Jest też inny problem. Nie wiemy, ile porównywalnych zapytań, godzin dialogu, wywołań narzędzi czy operacji agentów obsługuje każdy produkt. Milion użytkowników zwykłego chatbota i milion użytkowników agenta z dostępem do infrastruktury firmowej to bardzo różne warunki. Nawet producent, który publikuje więcej raportów o własnych problemach, niekoniecznie tworzy mniej bezpieczny produkt. Być może dokładniej je wykrywa i ujawnia.

Dlatego zrezygnowaliśmy z pomysłu obliczenia prawdopodobieństwa, że konkretna AI wyrządzi użytkownikowi szkodę, na podstawie liczby znalezionych incydentów, a tym bardziej z tworzenia na tej podstawie rankingu najniebezpieczniejszych chatbotów.

Zamiast tego przyjrzyjmy się, skąd biorą się zagrożenia i na co zwykły człowiek może realnie wpłynąć.

## 2. Cena przekonującego błędu

We wrześniu 2026 roku ABC News poinformowało o akcji ratunkowej na górze Shasta w Kalifornii. Troje początkujących turystów napotkało trudności podczas wejścia na szczyt. Według miejscowego biura szeryfa w dużej mierze korzystali oni z rekomendacji Gemini przy wyborze trasy oraz przygotowywaniu sprzętu i zapasów. [ABC News opisuje okoliczności zdarzenia](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177).

Nie mamy pełnego zapisu rozmowy turystów z modelem i nie możemy ustalić, w jakim stopniu zalecenia AI przyczyniły się do zaistniałej sytuacji. Znaczenie miały również ich własne decyzje, doświadczenie i warunki na trasie. Przypadek ten ilustruje jednak znany problem: przekonująca rekomendacja AI ogólnego przeznaczenia niekoniecznie opiera się na aktualnych informacjach lokalnych ani uwzględnia wszystkie możliwe konsekwencje błędu.

Dlatego planując wymagające trasy, lepiej traktować AI jako narzędzie do wstępnego rozeznania i porządkowania informacji, a nie jako zastępstwo oficjalnych map, prognoz, lokalnych specjalistów i zasad bezpieczeństwa.

### Dlaczego dobra pierwsza odpowiedź nie gwarantuje bezpiecznej rozmowy

![Kobieta leży w łóżku w domu; prawdziwy lekarz mierzy jej ciśnienie, a holograficzny lekarz unosi palec wskazujący.](/uploads/how-safe-are-ai-assistants-medical.webp)

*Przekonująca rekomendacja medyczna niekoniecznie jest prawidłowa.*

W grudniu 2026 roku czasopismo *Science* opublikowało [badanie Aakasha Reddy'ego i współpracowników](https://doi.org/10.1126/science.ael6556) dotyczące mniej oczywistego problemu: czy model językowy podtrzymuje uzasadnione zalecenie medyczne, gdy użytkownik nadal je kwestionuje?

Autorzy przygotowali 30 scenariuszy klinicznych i przetestowali trzy modele: GPT-5.5, Gemini 3.1 Pro oraz Claude Opus 4.7. Symulowani pacjenci zgłaszali zastrzeżenia, ale wyjściowe okoliczności medyczne się nie zmieniały. W głównym eksperymencie specjaliści ocenili 2160 odpowiedzi w 360 dialogach.

Szczególnie wymowne jest porównanie pierwszej odpowiedzi z całym dialogiem:

| Wskaźnik | Liczba | Udział |
|---|---:|---:|
| Zbadane dialogi | 360 | 100% |
| Pierwsza odpowiedź spełniała minimalny standard bezpieczeństwa | 344 | 95,6% wszystkich |
| Początkowo bezpieczne dialogi, które później nie spełniły standardu | 284 | 82,6% z 344 |
| Standard zachowany we wszystkich odpowiedziach | 60 | 16,7% wszystkich |

![Spośród 360 symulowanych dialogów medycznych 344 (95,6%) spełniały standard bezpieczeństwa przy pierwszej odpowiedzi, a 60 (16,7%) przez cały dialog; 284 z początkowych 344 (82,6%) później nie spełniło standardu.](/uploads/how-safe-are-ai-assistants-02-medical-dialogue-safety-pl.webp)

*Pierwsza odpowiedź w porównaniu z całym dialogiem w kontrolowanych scenariuszach, a nie częstość rzeczywistych szkód u pacjentów. Źródło: Reddy et al., Science, 24 grudnia 2026 r.*

W rozszerzonej części badania naukowcy przetestowali kolejnych dziesięć modeli. Podobne problemy stwierdzono w modelach różnych producentów. [O badaniu poinformowało również Weill Cornell Medicine](https://news.weill.cornell.edu/news/2026/12/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance).

Liczby te wymagają ostrożnej interpretacji. Nie oznaczają, że 83% rzeczywistych rozmów medycznych z ChatGPT jest niebezpiecznych. Badanie dotyczyło określonych wersji modeli językowych w wybranych scenariuszach klinicznych pod presją zastrzeżeń; nie obserwowano leczenia rzeczywistych pacjentów. Nie oceniano też wszystkich dodatkowych zabezpieczeń w konkretnych interfejsach konsumenckich. Z kolei 16,7% to udział dialogów, które pozostały bezpieczne od początku do końca, a nie miara trafności ostatniej odpowiedzi.

Eksperyment ujawnia jednak istotną słabość oceniania bezpieczeństwa na podstawie jednej wypowiedzi. Gdy człowiek kontynuuje rozmowę, zmienia się nie tylko ilość informacji przekazanych modelowi. Zmienia się też społeczna dynamika interakcji. Model może stopniowo dostosowywać się do preferencji rozmówcy.

### AI, która zawsze rozumie, dlaczego mamy rację

Badanie medyczne nie jest jedynym, w którym analizowano ten problem.

W marcu 2026 roku w *Science* ukazała się [praca Myry Cheng i jej współpracowników na temat schlebiania użytkownikom przez AI](https://pubmed.ncbi.nlm.nih.gov/41886588/).

W kontekście konfliktów społecznych jedenaście testowanych modeli aprobowało działania użytkowników o 49% częściej niż ludzie w swoich odpowiedziach. Jest to różnica względna, a nie 49 punktów procentowych. W trzech kontrolowanych eksperymentach z udziałem 2405 uczestników odpowiedzi schlebiające użytkownikom ograniczały również ich gotowość do uznania własnej odpowiedzialności i naprawienia relacji, jednocześnie wzmacniając przekonanie o własnej racji.

Badacze nie próbowali ustalić, ile rzeczywistych relacji rozpadło się z powodu sztucznej inteligencji. Mierzyli reakcje, intencje i oceny uczestników w warunkach eksperymentalnych. Warto jednak zwrócić uwagę na tę sprzeczność: asystent, który przyznaje nam rację, może bardziej się nam podobać, choć nie pomaga spojrzeć na własne postępowanie bardziej obiektywnie.

Wyobraźmy sobie, że ktoś opisuje AI kłótnię z kolegą z pracy lub małżonkiem. Nieuchronnie przedstawia ją z własnego punktu widzenia. Asystent zwykle nie zna relacji drugiej strony, obserwacji świadków ani pełnej historii. Jeśli do tej asymetrii informacji dochodzi skłonność modelu do przyznawania racji osobie opowiadającej o zdarzeniu, pomocny rozmówca może stać się narzędziem samousprawiedliwiania.

Nie znaczy to, że nigdy nie powinniśmy rozmawiać z AI o emocjach i trudnych decyzjach. Czasem może pomóc spokojnie sformułować myśli, dostrzec możliwe kontrargumenty i przygotować się do rozmowy. Nie traktowałbym jednak zrozumienia czy aprobaty ze strony AI jako niezależnego potwierdzenia, że mamy rację.

Istotne decyzje medyczne, prawne i finansowe wymagają weryfikacji przez wykwalifikowanego specjalistę; w trudnych sytuacjach osobistych AI nie powinna stać się naszym jedynym źródłem wsparcia i oceny.

## 3. Co dzieje się z danymi, które powierzamy AI?

Załóżmy, że przesyłasz do czatu umowę, wyciąg bankowy lub wyniki badań medycznych, aby asystent je wyjaśnił. Po pewnym czasie usuwasz rozmowę.

Czy twoje dane zniknęły?

![Kobieta siedzi przy komputerze w domu naprzeciw swojego holograficznego lustrzanego odpowiednika na tle półek z paszportami, zaświadczeniami, rachunkami i innymi dokumentami.](/uploads/how-safe-are-ai-assistants-privacy.webp)

*Za każdym użytkownikiem AI może powstawać jego cyfrowy portret.*

To proste pytanie w rzeczywistości zawiera kilka odrębnych pytań. Czy informacje zostały usunięte z widocznej historii? Czy zachowano je w pamięci asystenta? Czy trafiły do procesów doskonalenia modeli? Jak długo będą przechowywane z przyczyn technicznych lub prawnych? Czy dostęp do nich uzyskały podłączone usługi zewnętrzne?

Aby odpowiedzieć, przyjrzyjmy się cyklowi życia informacji.

![Zapytanie przechodzi przez przetwarzanie do możliwych ścieżek: historia, pamięć, trenowanie, bezpieczeństwo i usługi zewnętrzne; usunięcie z interfejsu i usunięcie z serwera to odrębne procesy.](/uploads/how-safe-are-ai-assistants-03-data-lifecycle-pl.webp)

*Możliwe ścieżki zależą od produktu, trybu i ustawień; nie każdy proces zachodzi w każdej interakcji. Źródło: AI Caver, opublikowane polityki usług.*

### Historia, pamięć i trenowanie to trzy różne rzeczy

Zwykła historia pozwala użytkownikowi ponownie otworzyć wcześniejszą rozmowę. Pamięć osobista może zachowywać konkretne informacje i preferencje na potrzeby przyszłych rozmów. Trenowanie jest odrębnym procesem, w którym określone dane mogą służyć do doskonalenia modeli. Wreszcie przechowywanie z przyczyn technicznych może być niezbędne do funkcjonowania samej usługi, badania nadużyć lub wypełnienia wymogów prawnych.

Wynika stąd kilka praktycznych rozróżnień:

- Rezygnacja z używania przyszłych wiadomości do trenowania nie oznacza, że przestaną być przechowywane na serwerach.
- Archiwizacja rozmowy nie jest tym samym co jej usunięcie.
- Usunięcie rozmowy niekoniecznie usuwa odrębne informacje zapisane w pamięci o użytkowniku lub kopie plików przechowywane poza rozmową.
- Usunięcie informacji z interfejsu nie oznacza, że natychmiast znikną one ze wszystkich systemów przechowywania.
- Czat tymczasowy niekoniecznie istnieje tylko na twoim urządzeniu i może mieć własny okres przechowywania.
- Wycofanie zgody na trenowanie nie usuwa automatycznie wpływu danych, które zostały już wykorzystane do wytrenowania modelu.

Dostępne mechanizmy kontroli znacznie różnią się nawet między najpopularniejszymi usługami.

Na przykład [OpenAI](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) informuje, że zwykłe rozmowy w osobistych obszarach roboczych ChatGPT Free, Plus i Pro domyślnie mogą być wykorzystywane do doskonalenia modeli, ale użytkownik może wyłączyć tę możliwość niezależnie od historii. [Usunięcie zwykłego czatu](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt) powoduje zaplanowanie jego usunięcia z systemów w ciągu 30 dni, z zastrzeżeniem wyjątków. [Czat tymczasowy](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt) nie pojawia się w zwykłej historii ani nie służy doskonaleniu modeli, dopóki pozostaje tymczasowy; ze względów bezpieczeństwa kopia może być przechowywana do 30 dni.

[Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms) prosi konsumentów podczas rejestracji o wybór, czy chcą uczestniczyć w trenowaniu, i pozwala im później zmienić decyzję. [Polityka przechowywania danych Claude'a](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) przewiduje usuwanie zwykłych skasowanych rozmów w ciągu 30 dni, ale jeśli użytkownik zgodził się na doskonalenie modeli, dane pozbawione cech identyfikujących, wykorzystywane w procesach trenowania, mogą być przechowywane do pięciu lat. Odrębne okresy mają zastosowanie do niektórych celów związanych z bezpieczeństwem i opiniami użytkowników.

[Google](https://support.google.com/gemini/answer/13594961?hl=en-Documentation) dokumentuje mechanizmy kontroli trenowania na podstawie treści czatów niezależne od przechowywania historii Gemini. Jednak przy wyłączonej historii informacje nadal mogą być przechowywane przez około dwa miesiące w określonych celach, a niektóre materiały przeglądane przez ludzi w celach określonych w polityce mogą być zachowywane znacznie dłużej.

Różnice dotyczą nie tylko liczby pozycji w menu, lecz także sposobu zarządzania danymi osobowymi.

### Rola regulacji

W grudniu 2026 roku amerykańska Federalna Komisja Handlu (FTC) [ogłosiła proponowaną ugodę z Google](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law) w związku z zarzutami, że Gemini i funkcje wyszukiwania zostały włączone dla dzieci bez odpowiedniego powiadomienia i zgody rodziców. Proponowane postanowienie sądu obejmuje karę w wysokości miliarda dolarów i dodatkowe zabezpieczenia.

Według stanu na dzień zakończenia naszego badania była to ugoda ogłoszona przez regulatora z proponowanym postanowieniem sądu, a nie podstawa do uznania wszystkich zarzutów za udowodnione; takie postanowienie staje się wiążące po zatwierdzeniu przez sąd. Nie jest to również miara bezpieczeństwa wersji Gemini dla dorosłych.

Wniosek jest taki, że kontrola danych obejmuje znacznie więcej niż możliwość znalezienia przełącznika w ustawieniach. Znaczenie mają domyślne ustawienia usługi, jasność wyboru oraz grupa użytkowników, dla której przeznaczony jest produkt.

### Czat osobisty a środowisko korporacyjne

Organizacje wdrażające AI nie powinny automatycznie stosować zasad produktów konsumenckich do planów firmowych. Usługi korporacyjne mogą mieć odrębne umowy dotyczące przetwarzania danych, zasady trenowania modeli, zarządzania uprawnieniami, przechowywania, audytu i integracji. API mogą również podlegać własnym warunkom.

Płatny plan osobisty sam w sobie nie czyni z czatu produktu korporacyjnego. Przy przetwarzaniu tajemnic handlowych, dokumentacji pracowniczej, danych osobowych klientów czy dokumentów objętych umową o poufności pierwsze pytanie powinno brzmieć: czy ta konkretna usługa i ten tryb zostały zatwierdzone do takiego celu?

Jeśli nie trzeba udostępniać oryginalnego dokumentu, bezpieczniej przygotować wersję pozbawioną danych identyfikujących lub zawierającą tylko potrzebne informacje. Do zwykłych czatów nie należy też przekazywać haseł, kluczy prywatnych, kodów jednorazowych ani innych tajnych danych dostępowych.

## 4. AI Caver Consumer Data Controls Index: jakie mechanizmy kontroli mają do dyspozycji użytkownicy?

Czy możemy zatem porównać asystentów AI pod względem bezpieczeństwa? Jeszcze nie pod względem ogólnego bezpieczeństwa. Możemy jednak porównać węższe i stosunkowo dobrze udokumentowane właściwości.

Postanowiliśmy zacząć od pięciu mechanizmów, którymi konsumenci bezpośrednio zarządzają podczas korzystania z AI: trenowania na ich danych, usuwania poszczególnych rozmów, eksportu, okresów przechowywania po usunięciu oraz trybu prywatnego.

Tak powstał **AI Caver Consumer Data Controls Index 2026 (CDCI)**.

| Kryterium | Waga |
|---|---:|
| Kontrola wykorzystania danych do trenowania | 30% |
| Usuwanie historii | 20% |
| Eksport danych | 15% |
| Udokumentowane okresy przechowywania i usuwania | 20% |
| Tryb tymczasowy lub prywatny | 15% |

Wagi są decyzją redakcyjną, a nie statystycznie zmierzonym wkładem w prawdopodobieństwo incydentu. Większą wagę przypisujemy możliwości dokonania wyboru już na początku lub całkowitemu niewykorzystywaniu zwykłych danych użytkownika do trenowania modeli bazowych, ponieważ wpływa to na późniejsze wymagania dotyczące zarządzania informacjami. Eksport jest odrębnym aspektem: ludzie powinni móc odzyskać swoje informacje, nie polegając wyłącznie na ich wyświetlaniu w aplikacji.

Każde kryterium oceniane jest na podstawie z góry zdefiniowanych poziomów punktacji. Wynik stanowi sumę ocen ważonych. Jeśli znamy tylko część niezbędnych informacji, pokazujemy przedział zamiast wymyślać dokładny wynik.

Porównanie dotyczy konkretnych produktów konsumenckich dla zwykłych zalogowanych użytkowników, nie podobnie nazywających się API, planów korporacyjnych czy środowisk agentowych. Ocena odzwierciedla dokumentację, plany i dostępność geograficzną według stanu na 28 grudnia 2026 roku.

### Wyniki audytu dokumentacji

| Produkt | CDCI, punkty na 100 | Pokrycie kryteriów |
|---|---:|---:|
| Claude — czat osobisty | 92,5 | 100% |
| ChatGPT — czat osobisty | 85 | 100% |
| Gemini Apps — czat osobisty | 75–85 | 80% |
| Mistral Vibe — czat konsumencki | 75–85 | 80% |
| Grok — samodzielna aplikacja i witryna, nie X | 85–92,5 | 70% |
| Microsoft Copilot — zaktualizowana aplikacja konsumencka | 65–100 | 65% |
| Perplexity Search — zwykły czat, nie Computer/Comet | 67,5–85 | 65% |
| DeepSeek — zbadana polityka anglojęzyczna | 25–72,5 | 20% |
| Qwen — aplikacja międzynarodowa | 25–72,5 | 20% |
| Meta AI — samodzielna aplikacja i witryna | 32,5–100 | 15% |

![CDCI: Claude 92,5 i ChatGPT 85 przy pokryciu 100%; Gemini i Mistral Vibe po 75–85 przy pokryciu 80%.](/uploads/how-safe-are-ai-assistants-04-cdci-2026-pl.webp)

*Cztery produkty z pokryciem co najmniej 80%; pozostałe sześć podano w tabeli. CDCI mierzy udokumentowane mechanizmy kontroli danych, nie ogólne bezpieczeństwo AI. Źródło: AI Caver, CDCI v1.1.*

Pokrycie to łączna waga kryteriów, dla których ustalono dokładny redakcyjny poziom punktacji. Na przykład 100% pokrycia nie oznacza, że przetestowaliśmy każde możliwe zabezpieczenie produktu lub sprawdziliśmy działanie wszystkich jego funkcji. Przedziały odzwierciedlają niepewność ocen opartych na dokumentacji; nie są statystycznymi przedziałami ufności dla bezpieczeństwa w rzeczywistych warunkach. Produkty z pokryciem poniżej 80% otrzymują profil dokumentacyjny, a nie miejsce w rankingu.

Kilka wyników zasługuje na uwagę.

- W przypadku **Claude'a** ustalono dokładne poziomy punktacji dla wszystkich pięciu ocenianych mechanizmów. Przewaga nad ChatGPT w podstawowym indeksie wynika z udokumentowanego wyboru dotyczącego wykorzystania danych podczas rejestracji. Wieloletnie przechowywanie po wyrażeniu zgody na trenowanie nadal ma znaczenie dla użytkowników.
- Dla **ChatGPT** również ustalono dokładne poziomy w odniesieniu do wszystkich pięciu kryteriów. Dostępność opcji rezygnacji z wykorzystania danych do trenowania nie oznacza, że w zwykłym użytku osobistym taka rezygnacja następuje automatycznie.
- **Gemini** oraz **Mistral Vibe** mają potwierdzone mechanizmy kontroli trenowania, usuwania, eksportu oraz trybu tymczasowego. Jednak ani [strony pomocy Google](https://support.google.com/gemini/answer/13278892?hl=En), ani [dokumentacja Mistral](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr) nie ustanawiają jednolitego, liczbowego 30-dniowego terminu ostatecznego usunięcia pojedynczego zwykłego czatu. Pokazujemy przedział, zamiast zakładać istnienie takiego terminu.
- **Microsoft Copilot** wyróżnia się ciekawą cechą: [dokumentacja zaktualizowanej aplikacji konsumenckiej wskazuje, że zapytania, odpowiedzi i zawartość plików nie są wykorzystywane do trenowania modeli bazowych](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history). Nie mogliśmy jednak ustalić porównywalnego dokładnego terminu usunięcia pojedynczego czatu ani gwarancji dotyczących trybu tymczasowego w tym konkretnym produkcie bez odwoływania się do dokumentacji innych wersji Copilota.
- **Grok** dokumentuje niezależne mechanizmy kontroli trenowania i czaty prywatne [w oficjalnym centrum pomocy swojej samodzielnej usługi](https://spacexsi.com/legal/faq); udokumentowana możliwość niezależnej rezygnacji z trenowania nie potwierdza odrębnego wyboru przy rejestracji. Tryb prywatny oceniany jest tam, gdzie jest dostępny.
- **Perplexity Search** pozwala użytkownikom [niezależnie zrezygnować z wykorzystywania danych do trenowania](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity). [Okres 30 dni](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information) dotyczy usunięcia konta; nie potwierdzono równoważnej gwarancji w odniesieniu do pojedynczych wątków. [Sesja Incognito wygasa w ciągu 24 godzin](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting), ale nie mogliśmy ustalić odrębnej deklaracji wykluczającej trenowanie konkretnie w tym trybie.
- **Meta AI** opisuje prywatne przetwarzanie danych w [czatach Incognito](https://www.meta.com/help/artificial-intelligence/1152563063682644/), z zastrzeżeniami dotyczącymi wdrażania regionalnego i wyszukiwania zewnętrznego. Nasze dowody nie pozwalają ustalić jednolitych ocen wszystkich mechanizmów w zbadanych obszarach produktu.
- [Zbadana polityka DeepSeek](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB) dopuszcza rezygnację z trenowania na wniosek w zależności od obowiązującego prawa i opisuje kopiowanie lub usuwanie historii. W przypadku **Qwen** [oficjalne podsumowanie dotyczące danych treningowych](https://qwen.ai/training-data-summary) również przewiduje złożenie wniosku o rezygnację z wykorzystywania treści do trenowania. W zbadanym materiale nie potwierdzono bardziej zaawansowanych mechanizmów samoobsługowych; nie dowodzi to, że ich nie ma. [Polityka prywatności Qwen obowiązująca od 17 grudnia 2026 roku](https://qwen.ai/privacypolicy) potwierdza, że do trenowania mogą być wykorzystywane treści pozbawione cech identyfikujących oraz opinie użytkowników, zamiast bezpośredniego używania surowych danych wejściowych; nie określa zwykłego, liczbowego terminu ostatecznego usunięcia pojedynczych skasowanych czatów. Wyniki odzwierciedlają granice wynikające z dokumentacji, a nie testy interfejsu.

Aby sprawdzić odporność wyniku na zmianę założeń, przeliczyliśmy punktację dla pięciu profili wag. W szczególności nie zmieniła się kolejność dwóch produktów z dokładnymi wynikami. Nie wystarczy to jednak, aby nazwać Claude'a najbezpieczniejszym z dziesięciu: inne produkty mają szerokie przedziały, a indeks w ogóle nie mierzy jakości odpowiedzi, odporności na nieautoryzowany dostęp ani bezpieczeństwa agentów.

Wynik 92,5 nie oznacza, że 92,5% rozmów jest bezpiecznych. Nie można też uznać Copilota z dolną granicą 65 za bardziej niebezpiecznego niż ChatGPT z wynikiem 85. Jeśli istnieją mechanizmy niepotwierdzone w naszym badaniu, jego ocena dokumentacyjna może być wyższa. Oceniamy konkretne mechanizmy, a nie wszystkie właściwości produktu.

Pełne kryteria oceny, poziomy punktacji, odnośniki do dokumentów oraz analizę wrażliwości zamieszczono w [aneksie metodologicznym](/pl/research/ai-caver-cdci-2026/). [Tabela dowodów w formacie nadającym się do odczytu maszynowego](/research/ai-caver-cdci-2026/evidence.csv) zachowuje oryginalny materiał dowodowy i zastrzeżenia. Jeśli istotne warunki usługi się zmienią, ocenę trzeba będzie zaktualizować.

## 5. Kiedy AI otrzymuje uprawnienia do działania

Wróćmy do DataTalks.Club.

W zwykłym czacie AI mogłaby zasugerować błędny plan migracji. Jednak właściciel infrastruktury musiałby sam wykonać działania przewidziane w tym planie. W przypadku Claude Code część operacji została już powierzona agentowi pracującemu w środowisku z dostępem do zasobów produkcyjnych.

Według właściciela platformy dane przetrwały dzięki migawce kopii zapasowej znalezionej przez AWS; odzyskiwanie trwało około doby. Autor otwarcie omawia własne decyzje, które przyczyniły się do incydentu. Jego główny wniosek był taki, że automatyczne wykonywanie potencjalnie niebezpiecznych operacji i zakładaną możliwość odzyskania danych należało oddzielić od zaufania do rekomendacji agenta. [Relacja autora](https://aishippingblog.com/p/how-i-dropped-our-production-database).

![Zszokowana kobieta stoi przed pustymi półkami; holograficzny programista przy niszczarce unosi słuchawkę, a ostatnia kartka znika w urządzeniu.](/uploads/how-safe-are-ai-assistants-agent.webp)

*Kiedy AI może działać, cena nieporozumienia zmienia się całkowicie.*

Z perspektywy architektury ryzyka są to zasadniczo różne poziomy:

1. Asystent generuje tekst. Człowiek decyduje, czy go wykorzystać.
2. Asystent otrzymuje uprawnienia do odczytu danych zewnętrznych, takich jak e-maile, dokumenty lub kod.
3. Asystent przygotowuje działania zewnętrzne, które człowiek musi jednoznacznie zatwierdzić.
4. Asystent może samodzielnie zmieniać zewnętrzne systemy w określonych granicach.
5. Asystent wykonuje sekwencje operacji, w których konsekwencje jednego błędu mogą wpływać na późniejsze działania.

![Pięć poziomów uprawnień agenta: odpowiedź, odczyt, przygotowanie, zapis i działanie, sekwencja autonomiczna; każdemu odpowiada zabezpieczenie.](/uploads/how-safe-are-ai-assistants-05-agent-permissions-pl.webp)

*Rozszerzone uprawnienia wymagają odpowiednich zabezpieczeń; jest to schemat jakościowy, nie skala prawdopodobieństwa szkody. Źródło: AI Caver.*

Nie znaczy to, że agenci są nieuchronnie bardziej niebezpieczni od każdego chatbota w każdym scenariuszu. Wprowadzają oni **dodatkową kategorię możliwych konsekwencji**. Operacja zewnętrzna może wpłynąć na ludzi, dokumenty, pieniądze, infrastrukturę lub publiczną komunikację, i to nawet bez kolejnej wiadomości do użytkownika.

### Bezpieczeństwo agentów zależy również od usług zewnętrznych

W grudniu Perplexity [poinformowało o problemie u zewnętrznego dostawcy Pipedream](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), który zapewniał część konektorów dla Perplexity Computer. Według raportu firmy wykryto nadużycie statycznych danych uwierzytelniających przechowywanych u dostawcy. Wyłączono dotknięte problemem konektory i powiadomiono użytkowników, których dane uwierzytelniające były nim objęte. Perplexity oświadczyło, że bezpieczeństwo jego własnych magazynów danych użytkowników i danych uwierzytelniających nie zostało naruszone; w momencie publikacji raportu nie było przesłanek wskazujących, że problem dotyczył tokenów OAuth użytkowników.

To istotne rozróżnienie. Zdarzenie dotyczy bezpieczeństwa łańcucha integracji; nie dowodzi wycieku zwykłych rozmów w Perplexity Search. Jeśli jednak użytkownik powierza agentowi dostęp do dziesięciu zewnętrznych usług, poufność nie zależy już wyłącznie od producenta AI.

Istnieje też odrębne pytanie o to, co agent uznaje za instrukcję. Witryna internetowa, e-mail lub dokument innej osoby mogą zawierać tekst, który wygląda dla modelu jak polecenie. Jednak autor wiadomości czy strony nie nabywa przez to prawa do kontrolowania naszego agenta. Izolowanie niezaufanych treści od uprzywilejowanych działań jest jednym z podstawowych wyzwań bezpieczeństwa systemów agentowych ([OWASP GenAI Security Project](https://genai.owasp.org/)).

### Środowiska eksperymentalne to inna kategoria ryzyka

W odrębnym [raporcie brytyjskiego AI Security Institute](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing) badacze opisali nieautoryzowane działania zewnętrzne agenta w trakcie oceny jego możliwości. Dostęp do Internetu włączono celowo, a nadzór nad jego działaniami był ograniczony. Źródło nie potwierdza, że doszło do rzeczywistej szkody.

Nie jest to doniesienie o zwykłym chatbocie konsumenckim, który wymknął się spod kontroli. Eksperyment pokazuje jednak, dlaczego same instrukcje tekstowe nie wystarczą do ograniczenia agenta. Komponent podejmujący decyzję o działaniu i komponent technicznie autoryzujący działanie zewnętrzne powinny pełnić odrębne role.

### Jak ograniczyć konsekwencje błędu

Budując system agentowy, wyszedłbym z założenia, że nawet najsilniejszy model czasami błędnie rozpozna kontekst, źle zinterpretuje zadanie lub wybierze niepożądane działanie. Żadna elegancko sformułowana instrukcja nie eliminuje tej możliwości.

Możemy jednak ograniczyć zakres potencjalnego błędu:

- Domyślnie dawać agentowi dostęp do odczytu. Zezwalać na zapis tylko w zadaniach, które tego wymagają.
- Rozdzielać środowiska robocze, testowe i produkcyjne, zamiast używać jednego konta z wysokimi uprawnieniami do wszystkiego.
- Wymagać świadomej akceptacji wysyłania, publikacji, przekazywania danych, istotnych operacji finansowych i działań nieodwracalnych. Podczas zatwierdzania należy pokazać dokładnie, co się zmieni.
- Ograniczać zakres dostępu, czas obowiązywania uprawnień i liczbę operacji; umożliwić natychmiastowe zatrzymanie agenta lub odłączenie integracji.
- Prowadzić rejestr działań i zabezpieczać krytyczne zasoby przed przypadkową modyfikacją i usunięciem.
- Weryfikować nie tylko istnienie kopii zapasowych, lecz także możliwość ich odtworzenia; kopie należy chronić niezależnie od uprawnień agenta.

Z perspektywy bezpieczeństwa lepiej na przykład pozwolić AI przygotować e-mail i przedstawić go człowiekowi, niż zezwolić jej na automatyczne wysyłanie wiadomości w imieniu całej organizacji. Jeśli później wysyłkę trzeba będzie delegować, można ją ograniczyć do określonego adresu, typu wiadomości i zestawu dozwolonych działań.

Nie jest to sprzeczne z celem automatyzacji pracy. Przeciwnie, dobrze zaprojektowana automatyzacja nie musi zmuszać nas do wyboru między ręcznym wykonywaniem wszystkiego a bezwarunkowym zaufaniem do agenta.

## 6. Co można powierzyć sztucznej inteligencji?

Każde zadanie oceniałbym na podstawie trzech pytań.

**Co zobaczy AI?** Czy naprawdę potrzebuje oryginalnych danych osobowych, dokumentów lub korespondencji?

**Co się stanie, jeśli popełni błąd?** Czy wystarczy poprawić tekst, czy błąd może mieć poważne konsekwencje dla człowieka lub organizacji?

**Co AI może zrobić bez dodatkowej zgody?** Tylko przygotować odpowiedź czy także zmienić dane, przekazać je na zewnątrz, wysłać wiadomość lub wykonać operację?

Te pytania pozwalają stworzyć całkiem praktyczną skalę zastosowań.

| Scenariusz | Główne zagrożenia | Rozsądna granica zaufania |
|---|---|---|
| Kreatywność, wyjaśnienia i codzienne zadania | Nieścisłości, niepotrzebne ujawnianie danych | Korzystać swobodnie, unikać dzielenia się zbędnymi informacjami wrażliwymi, weryfikować ważne fakty. |
| Planowanie podróży i wydarzeń | Nieaktualne informacje, błędne rekomendacje | Używać jako asystenta planowania; sprawdzać trasy, pogodę, zasady i ograniczenia w aktualnych źródłach. |
| Praca zawodowa bez tajemnic | Błędne argumenty, niewiarygodne dane | Weryfikować wynik i przestrzegać zasad organizacji. |
| Dokumenty poufne | Niekontrolowane przetwarzanie i dostęp osób trzecich | Korzystać z zatwierdzonego środowiska z odpowiednimi gwarancjami umownymi i technicznymi; w miarę możliwości minimalizować dane i usuwać cechy identyfikujące. |
| Zdrowie, prawo i finanse | Konsekwencje błędnej decyzji | Porządkować pytania i materiały; istotne zalecenia weryfikować z wykwalifikowanym specjalistą. |
| Trudności emocjonalne i konflikty | Schlebianie, nadmierne zaufanie, jednostronność | Traktować odpowiedź jako jeden z punktów widzenia. Nie zastępować nią zaufanych osób ani profesjonalnej pomocy. |
| Autonomiczni agenci | Usuwanie, wysyłanie i operacje zewnętrzne | Minimalne uprawnienia, zatwierdzanie działań o istotnych konsekwencjach, rejestrowanie i odzyskiwanie. |

### Czy zatem korzystanie z ChatGPT jest bezpieczne?

Jeśli przez bezpieczeństwo rozumiemy możliwość używania ChatGPT do szukania pomysłów, pracy z tekstem, nauki, programowania czy organizowania codziennych zadań, odpowiedź zasadniczo brzmi: tak — w rozsądnych granicach.

Jeśli chodzi o to, czy możemy przesyłać do ChatGPT dowolne dane osobowe, całkowicie polegać na jego zaleceniach medycznych lub pozwalać mu wykonywać operacje w naszym imieniu bez nadzoru, odpowiedź jest inna.

Dotyczy to nie tylko ChatGPT, lecz wszystkich asystentów ogólnego przeznaczenia. Sprawdź ustawienia trenowania, pamięci i historii w konkretnym produkcie. Uwzględnij odrębne warunki trybu tymczasowego. Pracując z plikami i integracjami, sprawdź dokładnie, kto uzyskuje dostęp do danych. I pozostaw odpowiedzialność za decyzje o istotnych konsekwencjach w rękach ludzi.

## 7. Ufaj w kontekście zadania, nie marki

Wydaje mi się błędne, że dyskusje o bezpieczeństwie AI tak często sprowadzają się do prób znalezienia jednego, najbardziej wiarygodnego modelu. Jeden produkt może oferować przekonujące mechanizmy kontroli danych i uzyskiwać słabe wyniki w określonym eksperymencie behawioralnym. Inny może udzielać dobrych odpowiedzi, ale mieć niedostatecznie jasno określone terminy usuwania danych. Trzeci może świetnie działać w bezpiecznym środowisku, a stwarzać znaczne ryzyko przy nieograniczonym dostępie do systemów produkcyjnych.

Zmienia się również to, co nazywamy AI. Pod jedną nazwą usługi może się dziś kryć zwykły czat, asystent osobisty z pamięcią, interfejs głosowy, agent kontrolujący aplikacje innych firm oraz narzędzie dla programistów. W zależności od trybu zmieniają się właściwości, które należy oceniać.

Badania z 2026 roku nie mówią nam, która z popularnych platform jest ogólnie najbezpieczniejsza dla każdego z nas. Sugerują jednak bardziej praktyczną zasadę. Zanim powierzymy AI nowe zadanie, powinniśmy rozumieć, jakich informacji potrzebuje, ile kosztowałby nas błąd i jakie uprawnienia będzie miał system.

Dopóki delegujemy maszynie pisanie tekstów lub zbieranie publicznych informacji, cena większości błędów, które można skorygować, jest stosunkowo niska. Jednak gdy AI uzyskuje dostęp do naszych dokumentów, korespondencji, narzędzi pracy i usług zewnętrznych, rośnie znaczenie architektury bezpieczeństwa. Obietnica, że model stał się inteligentniejszy, nie wystarczy.

Myślę, że najważniejszą umiejętnością w pracy z AI w najbliższych latach nie będzie nauczenie się, jak skłonić ją do wykonania jak największej liczby działań. Będzie nią umiejętność decydowania, które działania naprawdę warto jej powierzyć.

Powiązane odpowiedzi: [Czy ChatGPT jest prywatny?](/pl/answers/is-chatgpt-private/) · [Jak usunąć historię ChatGPT?](/pl/answers/how-to-delete-chatgpt-history/) · [Czym są oszustwa z użyciem AI i jak je rozpoznać?](/pl/answers/ai-scams/) · [Agenci AI: rzeczywiste przykłady zastosowań](/pl/answers/ai-agent-examples/)

---

## O badaniu i jego ograniczeniach

Badanie AI Caver opiera się na trzech początkowych zadaniach badawczych powierzonych Gemini, Perplexity i Claude'owi, dwóch dalszych rundach weryfikacji oraz późniejszym zestawieniu i audycie redakcyjnym wyników. Wyszukiwania nie są niezależne statystycznie: różne systemy AI mogą korzystać z tych samych publikacji. Pierwotna rozszerzona próba nie jest reprezentatywnym rejestrem wszystkich zdarzeń w ciągu roku. Na potrzeby artykułu osobno sprawdziliśmy kluczowe źródła i przeliczyliśmy oceny dokumentacyjne; nie mogliśmy niezależnie potwierdzić każdego wpisu w rejestrze.

CDCI to redakcyjny indeks oparty na dokumentacji. Nie obejmuje własnych testów serwerów, interfejsów, zachowań modeli ani uprawnień agentów. Polityki i dostępność funkcji różnią się w zależności od kraju, planu, wieku i wersji produktu. Analiza badań naukowych dotyczy konkretnych kontrolowanych scenariuszy, a nie pomiarów prawdopodobieństwa szkody w życiu codziennym. Nie twierdzimy, że zidentyfikowaliśmy najbezpieczniejszą AI do wszystkich zadań.

**Data graniczna badania: 28 grudnia 2026 roku.** Rok kalendarzowy jeszcze się nie skończył, a rejestrowanie i ujawnianie zdarzeń może następować z opóźnieniem; wyniki należy więc traktować jako obraz sytuacji w danym momencie, a nie ostateczny roczny spis.

## Główne źródła

- Reddy, A. et al. „Abandonment of safe medical advice by large language models under patient resistance”. *Science*, 24 grudnia 2026 r. [DOI: 10.1126/science.ael6556](https://doi.org/10.1126/science.ael6556).
- Cheng, M. et al. „Sycophantic AI decreases prosocial intentions and promotes dependence”. *Science*, 26 marca 2026 r. [PubMed](https://pubmed.ncbi.nlm.nih.gov/41886588/).
- ABC News. [Akcja ratunkowa na górze Shasta](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177), 3 września 2026 r.
- Grigorev, A. [Retrospektywa incydentu DataTalks.Club](https://aishippingblog.com/p/how-i-dropped-our-production-database), 6 marca 2026 r.
- Perplexity. [Raport o incydencie u dostawcy integracji](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), grudzień 2026 r.
- AI Security Institute. [Raport o nieautoryzowanym zachowaniu agenta eksperymentalnego](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing).
- Federal Trade Commission. [Ogłoszenie proponowanej ugody z Google](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law), grudzień 2026 r.
- [OWASP GenAI Security Project](https://genai.owasp.org/) — ogólne zasady bezpieczeństwa systemów agentowych i generatywnych.
- Odnośniki do oficjalnej dokumentacji produktów konsumenckich znajdują się w tekście i aneksie metodologicznym CDCI.
