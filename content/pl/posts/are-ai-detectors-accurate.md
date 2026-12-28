---
title: "Czy detektory AI są dokładne? Co naprawdę mówią badania"
seoTitle: "Czy detektory AI są dokładne? Badania, błędy i ograniczenia"
date: 2026-12-21T09:30:00+01:00
lastmod: 2026-12-21T09:30:00+01:00
slug: "are-ai-detectors-accurate"
featuredImage: "/uploads/ai-detector-accuracy-hero.webp"
images: ["/uploads/ai-detector-accuracy-og.webp", "/uploads/ai-detector-accuracy-hero.webp"]
translationKey: "are-ai-detectors-accurate"
draft: false
tags: ["detektory AI", "wykrywanie AI", "szkolnictwo wyższe", "uczciwość akademicka"]
categories: ["Edukacja i AI"]
author: "Denys Voroshylov"
description: "Jak dokładne są detektory AI? Badania o fałszywych alarmach, mieszanym autorstwie i wynikach procentowych oraz o tym, dlaczego detekcja nie dowodzi naruszenia."
---
Detektory AI nauczyły się całkiem dobrze rozpoznawać teksty wygenerowane przez sztuczną inteligencję — przynajmniej w niektórych kontrolowanych eksperymentach. Wciąż jednak potrafią wziąć tekst napisany przez człowieka za maszynowy, przeoczyć pracę w całości napisaną przez AI i wystawić temu samemu dokumentowi sprzeczne oceny. Szczególnie trudne jest dla nich mieszane autorstwo, gdy nad tekstem pracowali razem człowiek i system AI. A nawet bezbłędne wykrycie udziału AI nie oznacza jeszcze, że autor złamał jakiekolwiek zasady.

Na tym polega paradoks wykrywania AI. Im częściej korzystamy z modeli językowych, tym ważniejsze staje się pochodzenie tekstu. Coraz mniej oczywiste jest jednak, czy da się je ustalić, po prostu wgrywając gotowy dokument na stronę internetową i patrząc na wyświetlony procent.

W lipcu 2026 roku organizacja badawcza Epoch AI opublikowała test trzech komercyjnych detektorów AI. Dwa z nich nie popełniły ani jednego błędu na 495 fragmentach napisanych przez ludzi. W innym eksperymencie z tego samego roku trzy popularne systemy nie oszacowały poprawnie udziału AI w żadnej z czterdziestu prac akademickich w całości wygenerowanych przez AI. A we wrześniu badacz Victor Angelier pokazał, jak kilka detektorów przypisało temu samemu rękopisowi napisanemu przez człowieka skrajnie różne wyniki AI. [Epoch AI](https://epoch.ai/data-insights/ai-detectors-false-negatives) · [Van Vlasselaer et al.](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Angelier](https://link.springer.com/article/10.1007/s43681-026-01376-w)

Jak pogodzić te wyniki? Czy wykładowca, redaktor albo pracodawca może ufać detektorowi AI? I czego właściwie się dowiaduje, gdy widzi wynik 80%?

## Czy detektory AI są dokładne?

**Nie ma jednej liczby opisującej dokładność detektorów AI.** Ich skuteczność zależy od wersji narzędzia, języka, gatunku i długości tekstu, modelu, który go wygenerował, oraz późniejszej edycji. Niektóre nowoczesne systemy wypadają znakomicie na określonych zbiorach danych, ale znacznie gorzej poza nimi. Aby ocenić ich wiarygodność, lepiej zapytać, jakie błędy popełniają i w jakich warunkach, niż szukać jednego uniwersalnego odsetka trafności.

Na początku 2023 roku, gdy uczelnie dopiero zaczynały rozumieć skalę popularności ChatGPT, perspektywy były raczej ponure. W styczniu OpenAI udostępniło własny klasyfikator tekstów pisanych przez AI. Na anglojęzycznym zbiorze testowym rozpoznawał on zaledwie 26% tekstów napisanych przez AI i błędnie oznaczał 9% tekstów napisanych przez ludzi. 20 lipca firma wycofała narzędzie z powodu niskiej dokładności. Liczby te pochodziły z oceny przeprowadzonej przez samo OpenAI, a nie z niezależnego testu. [OpenAI, 2023](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)

W tym samym roku międzynarodowy zespół badaczy pod kierunkiem Debory Weber-Wulff porównał czternaście narzędzi do wykrywania AI. Badacze sprawdzali teksty napisane przez ludzi i wygenerowane maszynowo, tłumaczenia oraz materiały modyfikowane. Ich wniosek był sceptyczny: testowane narzędzia nie były wystarczająco wiarygodne, by z przekonaniem rozróżniać pochodzenie tekstu. W szczególności modyfikacje pierwotnego tekstu mogły osłabiać skuteczność klasyfikacji. [Weber-Wulff et al., 2023](https://link.springer.com/article/10.1007/s40979-023-00146-z)

Błędem byłoby jednak przenosić wnioski z 2023 roku na dzisiejszą branżę. W ciągu trzech lat rozwinęły się zarówno modele językowe, jak i techniki wykrywania. Pojawiły się bardziej zaawansowane klasyfikatory, a niektóre osiągnęły imponującą dokładność w określonych testach.

### Co zmieniło się do 2026 roku?

Widać to szczególnie wyraźnie w lipcowym badaniu Epoch AI. Badacze zebrali 495 fragmentów 99 autorów, których teksty powstały przed pojawieniem się ChatGPT, i wygenerowali kolejne 594 teksty maszynowe za pomocą trzech współczesnych modeli językowych. Przetestowali Pangram, GPTZero i Originality.ai. Co ważne, teksty ludzi obejmowały trzy gatunki: blogi, prozę literacką i teksty naukowe. Każdy fragment liczył około 500 słów.

| Narzędzie | Teksty ludzi błędnie oznaczone jako AI | Nierozpoznane teksty AI po bezpośrednim poleceniu | Nierozpoznane teksty AI naśladujące styl autora |
| --- | ---: | ---: | ---: |
| Pangram | 0 z 495 (0%) | 0 z 297 (0%) | 30 z 297 (10,10%) |
| GPTZero | 0 z 495 (0%) | 2 z 297 (0,67%) | 32 z 297 (10,77%) |
| Originality.ai | 19 z 495 (3,84%) | 1 z 297 (0,34%) | 53 z 297 (17,85%) |

*Źródło: [Epoch AI, 16 lipca 2026](https://epoch.ai/data-insights/ai-detectors-false-negatives). Wersje narzędzi były ustalone w chwili testu; w przypadku fragmentów w całości napisanych przez AI werdykt „mieszany” liczono jako błąd.*

![Test Epoch AI: fałszywe alarmy na tekstach ludzi oraz nierozpoznane teksty AI po bezpośrednim poleceniu i przy naśladowaniu stylu autora w Pangram, GPTZero i Originality.ai.](/uploads/ai-detector-error-rates-epoch-ai-2026-pl.webp "Źródło: <a href='https://epoch.ai/data-insights/ai-detectors-false-negatives'>Epoch AI, lipiec 2026</a>")

Spójrzmy na te liczby oczami kogoś, kto rozważa wdrożenie detektora AI w swojej organizacji. Pierwsza kolumna wygląda uspokajająco, druga jeszcze bardziej. Trzecia pokazuje jednak, jak bardzo skuteczność wykrywania zależy od rodzaju tekstu maszynowego. A nawet te wyniki niewiele mówią o tym, co stałoby się z tłumaczeniami, wspólną redakcją, krótkimi wiadomościami czy tekstami innej grupy zawodowej.

W badaniu opublikowanym latem 2026 roku przez Vrije Universiteit Brussel naukowcy przetestowali cztery narzędzia — Pangram, Turnitin, Copyleaks i GPTZero — na 160 dokumentach. Zbiór obejmował prace napisane przez ludzi, napisane przez AI oraz dwie kategorie prac hybrydowych. Wszystkie czterdzieści prac napisanych przez ludzi otrzymało wyniki mieszczące się w przedziale, który badacze wyznaczyli dla tekstów ludzkich. Skuteczność na pracach wygenerowanych przez AI była jednak znacznie mniej spójna. [Van Vlasselaer et al., 2026](https://link.springer.com/article/10.1007/s40979-026-00226-w)

Dlaczego więc detektor może błyszczeć w jednym badaniu, a zawieść w innym? Bo to nie są dwa pomiary tej samej wielkości fizycznej. Badacze używają różnych tekstów, różnych definicji poprawnej klasyfikacji i różnych sposobów interpretowania wyników. Często testują też różne generacje tego samego produktu.

Nie wykorzystywałbym tych dwóch eksperymentów do tworzenia rankingu detektorów AI. Bardziej interesujące wydaje mi się to, że postęp techniczny jest realny, ale nasze oczekiwania wyraźnie wykraczają poza to, co pokazują niezależne testy. Szukamy sposobu na ustalenie autorstwa. Mamy sposób na klasyfikowanie tekstu.

## Jak działają detektory AI?

**Większość detektorów AI analizuje wzorce statystyczne w gotowym tekście i ocenia, na ile przypomina on znane systemowi przykłady tekstów wygenerowanych maszynowo.** Nie obserwują, jak powstawał dokument. Nie wiedzą, które słowa wpisał autor, które zasugerowała AI, a które pochodzą od redaktora.

Weźmy dwa krótkie zdania: „W szybko zmieniającym się krajobrazie technologicznym firmy muszą dostosowywać się do zmieniającego się otoczenia” oraz „W poniedziałek otworzyliśmy raport sprzedaży i zrozumieliśmy, że od trzech miesięcy źle prognozowaliśmy popyt”. Pierwsze mogłoby się pojawić w setkach dokumentów firmowych, podręczników i wygenerowanych odpowiedzi. Drugie jest bardziej konkretne: opisuje określoną sytuację, ciąg zdarzeń i ich skutek. Każde z nich mógł jednak napisać zarówno człowiek, jak i model językowy.

Wczesne detektory często opierały się na pojęciu perpleksji (perplexity), czyli mierze tego, jak przewidywalny jest ciąg słów dla modelu językowego. Im łatwiej przewidzieć kolejny element tekstu, tym niższa perpleksja. Inne popularne pojęcie, „burstiness”, dotyczyło zmienności i nierównomierności tekstu. Nowoczesne klasyfikatory mogą korzystać ze znacznie bardziej złożonych, wyuczonych cech, choć zasady działania systemów komercyjnych są zwykle znane tylko w ogólnym zarysie.

Tu tkwi problem. Jeśli dobry tekst akademicki trzyma się pewnych konwencji, a tekst biznesowy używa znajomych konstrukcji, część wynikających z tego wzorców może przypominać te, których nauczył się model generatywny. Podobne cechy nie oznaczają wspólnego pochodzenia.

### Czym wykrywanie AI różni się od wykrywania plagiatu?

Przy sprawdzaniu podobieństwa tekstów komputer może pokazać fragment dokumentu obok publikacji, z którą się pokrywa. Samo to nie dowodzi plagiatu — zbieżność może być prawidłowo oznaczonym cytatem — ale osoba sprawdzająca ma coś konkretnego do zbadania.

Detektor AI zazwyczaj nie ma takiego źródła. Szacuje prawdopodobieństwo lub udział treści podejrzewanej o wygenerowanie przez AI. Tekst w całości napisany przez AI może też mieć zerowy wynik podobieństwa: model językowy nie musiał przecież kopiować cudzego dokumentu.

Umiejętność ustalenia autorstwa nie wynika automatycznie ze zdolności mierzenia statystycznych właściwości tekstu. Właśnie to rozróżnienie między widocznym tekstem a procesem jego powstania, który pozostaje dla detektora niewidoczny, podkreśla [badanie Victora Angeliera](https://link.springer.com/article/10.1007/s43681-026-01376-w) opublikowane we wrześniu 2026 roku w czasopiśmie AI & Ethics.

## Czy detektory AI mogą się mylić?

**Tak. Detektory AI popełniają dwa główne rodzaje błędów: mogą oznaczyć tekst napisany przez człowieka jako maszynowy (wynik fałszywie pozytywny) albo nie wykryć tekstu rzeczywiście wygenerowanego maszynowo (wynik fałszywie negatywny).** Nawet niewielki odsetek wyników fałszywie pozytywnych może stać się poważnym problemem, gdy detektor stosuje się na dużą skalę.

W 2023 roku Vanderbilt University zdecydował się wyłączyć funkcję wykrywania tekstów AI w Turnitinie. Jednym z argumentów nie był szacunek, jak często studenci korzystają ze sztucznej inteligencji, lecz prosta arytmetyka. W 2022 roku uczelnia przesłała do Turnitina około 75 000 prac. Przy deklarowanym w chwili premiery funkcji odsetku wyników fałszywie pozytywnych na poziomie 1% taka liczba sprawdzeń mogła dać około 750 błędnych oznaczeń, przy założeniu, że wszystkie prace napisali ludzie. Nie była to liczba udokumentowanych fałszywych oskarżeń; uczelnia posłużyła się hipotetycznym wyliczeniem, by zilustrować potencjalną skalę problemu. [Vanderbilt University, 16 sierpnia 2023](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/)

Ten przykład jest ważny, bo intuicyjnie traktujemy niski odsetek błędów jako niskie prawdopodobieństwo, że detektor myli się w naszym konkretnym przypadku. To dwie różne wielkości.

### Dlaczego 1% wyników fałszywie pozytywnych nie oznacza, że 99% oskarżeń jest uzasadnionych

Wyobraźmy sobie uczelnię, która sprawdza 10 000 prac. Załóżmy, że 5% z nich rzeczywiście napisała AI, a pozostałe 95% ludzie. Dla uproszczenia przyjmijmy, że autorstwo jest zero-jedynkowe, a detektor wychwytuje 80% tekstów napisanych przez AI i błędnie oznacza 1% tekstów napisanych przez ludzi.

Oto wynik:

| Wynik sprawdzenia | Liczba prac |
| --- | ---: |
| Prace AI prawidłowo rozpoznane | 400 |
| Prace AI przeoczone | 100 |
| Prace ludzi błędnie oznaczone jako AI | 95 |
| Prace ludzi prawidłowo rozpoznane | 9405 |
| Łącznie prac oznaczonych jako napisane przez AI | 495 |

Wśród oznaczonych dokumentów prawie co piąty napisał w rzeczywistości człowiek: 95 z 495, czyli 19,2%. A jednak w naszym hipotetycznym modelu detektor prawidłowo sklasyfikował 98,05% wszystkich prac. Te dwie liczby — 98% ogólnej dokładności i około 19% błędnych oznaczeń wśród podejrzanych prac — są w pełni ze sobą zgodne.

Gdyby tylko 1% prac był wygenerowany maszynowo, ten sam detektor prawidłowo oznaczyłby 80 prac AI i błędnie oznaczyłby 99 prac ludzi. Innymi słowy, większość oznaczonych dokumentów napisaliby ludzie.

*To własny, poglądowy przykład matematyczny AI Caver, a nie dane empiryczne o konkretnym produkcie czy uczelni. Żadne z oznaczeń samo w sobie nie dowodzi naruszenia zasad.*

![W hipotetycznym sprawdzeniu 10 000 prac 400 prac AI oznaczono prawidłowo, a 95 prac ludzi błędnie, więc 19,2% wszystkich oznaczeń jest fałszywych.](/uploads/ai-detector-false-positive-paradox-pl.webp "Hipotetyczny przykład wyliczony przez AI Caver, a nie wynik pomiaru.")

Jest tu ważny niuans dla nauczycieli i pracodawców. Aby zrozumieć, co oznacza wynik pozytywny, potrzebujemy przynajmniej przybliżonego wyobrażenia o tym, jak częste jest zjawisko, którego szukamy, i jak dobrze narzędzie radzi sobie z konkretnym rodzajem badanych tekstów. Sama znajomość odsetka wyników fałszywie pozytywnych nie wystarczy.

Tych warunków często brakuje w materiałach reklamowych. Kupujący widzi procent dokładności, ale nie zawsze może z niego wyprowadzić ryzyko błędu wśród oznaczonych dokumentów. A to właśnie oznaczone dokumenty, a nie cała próba, najpewniej staną się przedmiotem dalszego postępowania.

## Dlaczego detektory AI oznaczają teksty napisane przez ludzi?

**Tekst napisany przez człowieka może mieć te same właściwości statystyczne, które klasyfikator wiąże z tekstem maszynowym.** Dotyczy to zwłaszcza gatunków formalnych, pisania w języku, który nie jest językiem ojczystym, oraz tekstów profesjonalnie redagowanych. Nie możemy jednak zakładać, że każdy nowoczesny detektor dyskryminuje określoną grupę autorów ani że konkretny styl pisania nieuchronnie prowadzi do wyników fałszywie pozytywnych.

Jako autora anglojęzycznej publikacji, której redaktor nie jest rodzimym użytkownikiem angielskiego, szczególnie interesuje mnie to pytanie. W którym momencie próba pisania jaśniej, precyzyjniej i bardziej poprawnie gramatycznie staje się dla algorytmu sygnałem maszynowego autorstwa?

### Co wiemy o uprzedzeniach wobec osób, dla których angielski nie jest językiem ojczystym?

W 2023 roku zespół badaczy pod kierunkiem Weixina Lianga przetestował siedem detektorów na 91 esejach z egzaminu TOEFL i 88 esejach amerykańskich uczniów ósmej klasy. Średni odsetek wyników fałszywie pozytywnych dla pierwszej grupy wyniósł 61,3%. Wszystkie siedem narzędzi jednocześnie błędnie sklasyfikowało prawie jedną piątą esejów TOEFL. Badacze stwierdzili związek między tymi wynikami a większą przewidywalnością słownictwa w tych pracach. [Liang et al., Patterns, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)

To mocny dowód na istnienie problemu w badanej próbie. Wyniku nie należy jednak uogólniać na wszystkie osoby piszące w języku obcym, a tym bardziej na obecne wersje siedmiu komercyjnych narzędzi. Grupy różniły się nie tylko językiem ojczystym. Same detektory od tamtej pory znacznie się zmieniły.

Dla porównania w badaniu Van Vlasselaera z 2026 roku żadne z czterech narzędzi nie sklasyfikowało jako wygenerowanej przez AI żadnej z czterdziestu kontrolnych prac napisanych przez ludzi, przy zastosowaniu przedziałów wyników wyznaczonych w badaniu. Nie unieważnia to ustaleń z 2023 roku. Pokazuje natomiast, że skala uprzedzenia nie jest stała, a próba, gatunek, kryteria klasyfikacji i generacja detektora mają duże znaczenie.

### Co się dzieje, gdy tekst napisany przez człowieka redaguje profesjonalista?

W 2026 roku Hyeonchu Park i współpracownicy przedstawili na konferencji EMNLP pracę, która moim zdaniem zasługuje na szczególną uwagę. Dysponowali wyjątkowo dużym zbiorem 135 389 par rękopisów naukowych: oryginalnych dokumentów i ich profesjonalnie zredagowanych wersji angielskich. Pozwoliło im to porównać teksty o tym samym autorstwie i treści, ale różnych cechach językowych.

Badacze ocenili trzynaście detektorów. Niektóre po poprawkach redakcyjnych przypisywały wyższe wyniki AI, inne niższe. Kluczowy wniosek brzmi: zmiany redakcyjne mogą wpływać na wyniki wykrywania AI niezależnie od tego, czy zmienia się autorstwo. Nie jest to ranking obecnych wersji GPTZero, Turnitina czy innych komercyjnych produktów; badanie obejmowało konkretne klasyfikatory, a jego wniosków nie można automatycznie rozciągać na każdą usługę. [Park, Jeong & Kim, EMNLP Industry Track, 2026](https://aclanthology.org/2026.emnlp-industry.109/)

Wyobraźmy sobie badaczkę z Polski, która pisze artykuł po angielsku, a potem wysyła go do serwisu redakcji naukowej. Redaktor poprawia gramatykę, ujednolica terminologię i wygładza stylistyczne niezręczności. Potem dokument, którego autorstwo się nie zmieniło, może otrzymać inny wynik statystyczny. Jeśli uczelnia lub czasopismo opiera się wyłącznie na tym wyniku, co właściwie mierzy: użycie AI czy zmianę stylu językowego?

W przypadku Grammarly, tłumaczenia maszynowego i innych narzędzi do redakcji pytanie staje się jeszcze bardziej złożone. Tu pomoc maszyny może rzeczywiście występować, ale przybiera bardzo różne formy. Poprawienie literówki, przetłumaczenie zdania, które samemu się napisało, i wygenerowanie całego rozdziału jednym poleceniem to różne czynności. Detektor nie zawsze potrafi je rozróżnić na podstawie efektu końcowego. Ocena ryzyka wymaga też uwzględnienia zasad obowiązujących w danej organizacji: te czynności nie wszędzie są dozwolone w tym samym zakresie.

## Czy detektory AI wykrywają teksty częściowo napisane przez AI?

**Niektóre detektory potrafią oszacować udział materiału wygenerowanego maszynowo w mieszanym dokumencie, ale dokładność tych szacunków bardzo się różni.** Nawet gdy system wykryje udział AI, niekoniecznie ustala jego zakres, charakter czy znaczenie dla autorstwa. Porównywanie wyników jest szczególnie trudne, gdy narzędzia używają różnych skal.

Wiele rozmów o detektorach AI wciąż opiera się na dość uproszczonym obrazie świata. Jest student, który pisze pracę samodzielnie, i student, który naciska przycisk w ChatGPT i oddaje wynik. Dla tych dwóch scenariuszy można sobie wyobrazić klasyfikator z dwiema etykietami: człowiek i AI. W praktyce między nimi rozciąga się jednak całe spektrum.

Jedna studentka prosi model o wyjaśnienie trudnej teorii, sporządza plan i samodzielnie pisze pracę. Inny prosi model językowy o sprawdzenie logicznego porządku swoich argumentów. Trzecia tłumaczy własną pracę na angielski. Czwarty przekazuje AI do redakcji akapity napisane odręcznie. Piąta prosi AI o wstępny szkic i samodzielnie przerabia cały rozdział. Szósty oddaje wygenerowany dokument niemal bez zmian.

Niektóre z tych czynności wykładowca może dopuszczać, a inne zakazywać. Wszystkie sześć to jednak różne formy pomocy AI, których jeden procent niewiele wyjaśnia.

W eksperymencie ze 160 pracami badacze z Vrije Universiteit Brussel podzielili teksty akademickie na cztery grupy: w całości napisane przez ludzi, w całości wygenerowane maszynowo, hybrydowe oraz hybrydowe z dodatkowymi poprawkami stylistycznymi wykonanymi przez AI. Każda grupa liczyła czterdzieści dokumentów. Ważny szczegół: prace w całości wygenerowane maszynowo powstały w trybie Deep Research w ChatGPT w maju 2025 roku, natomiast do prac hybrydowych użyto GPT-4o. Autorzy doprecyzowali opis modelu w sprostowaniu opublikowanym w październiku 2026 roku. [Badanie](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Sprostowanie](https://link.springer.com/article/10.1007/s40979-026-00236-8)

| Narzędzie | W całości AI | Hybrydowe | Hybrydowe z dodatkowymi poprawkami AI |
| --- | ---: | ---: | ---: |
| Pangram | 65% | 92,5% | 92,5% |
| Turnitin | 0% | 60% | 50% |
| Copyleaks | 0% | 30% | 22,5% |
| GPTZero | 0% | 0% | 2,5% |

*Ścisła dokładność w rozumieniu tego badania, a nie standardowa miara wykrywania jakiegokolwiek udziału AI. Wynik uznawano za ściśle poprawny, gdy mieścił się w przedziale wyznaczonym dla rzeczywistego udziału treści AI. Zero nie oznacza, że narzędzie nie oznaczyło ani jednego fragmentu wygenerowanego przez AI.*

![Ścisła dokładność czterech detektorów na pracach akademickich w całości napisanych przez AI, hybrydowych i hybrydowych poprawionych przez AI w badaniu Van Vlasselaera z 2026 roku.](/uploads/ai-detectors-mixed-authorship-accuracy-pl.webp "Źródło: <a href='https://link.springer.com/article/10.1007/s40979-026-00226-w'>Van Vlasselaer et al., 2026</a>")

Co ciekawe, w tym eksperymencie Pangram lepiej klasyfikował prace hybrydowe niż te w całości napisane przez AI. Może się to wydawać zaskakujące, ale obie kategorie różniły się nie tylko ilością treści maszynowej: do ich wytworzenia użyto różnych modeli. Z tej tabeli nie można wnioskować, że dokumenty mieszane są na ogół łatwiejsze do rozpoznania.

Inne badanie z 2026 roku, autorstwa Jonathana Karra i współpracowników, stawia odrębne pytanie: czy detektory potrafią odróżnić pomoc AI w redakcji językowej od wygenerowania całego tekstu? W kontrolowanym eksperymencie na streszczeniach naukowych badacze stwierdzili, że detektory często oznaczały prace już po ograniczonej edycji maszynowej. Zaobserwowali też znacznie niższe wskaźniki wykrywalności na innych modyfikowanych materiałach. To preprint wykorzystujący eksperymentalne przybliżenia dozwolonej pomocy, a nie statystyki rzeczywistych naruszeń przez studentów. Mimo to pokazuje, dlaczego udziału AI i nieuczciwości akademickiej nie da się sprowadzić do jednego wskaźnika. [Karr et al., 2026](https://arxiv.org/abs/2608.11256)

### Co się dzieje, gdy pojawia się nowa generacja modeli językowych?

Detektor wytrenowany na rozpoznawanie określonych zbiorów tekstów staje przed nowym wyzwaniem, gdy zmieniają się cechy tekstu maszynowego. W październikowym przeglądzie brytyjska organizacja Jisc przytoczyła przykład z badań Rena i współpracowników: wkrótce po premierze GPT-5.4 w marcu 2026 roku Pangram wykrywał w danym eksperymencie tylko 34% tekstów tego modelu. Aktualizacja detektora w maju rozwiązała problem. [Jisc, październik 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Wyobraźmy sobie uczelnię, która od miesięcy korzysta z tej samej usługi, ufając znakomitym wynikom testów z poprzedniego roku. Potem pojawia się nowa wersja popularnego modelu językowego, ale nikt nie zmienia utartej procedury sprawdzania. Wykładowca wciąż widzi w interfejsie znajomą liczbę, choć właściwości statystyczne nowych tekstów mogły się zmienić. Może nie dostać żadnego ostrzeżenia, że skuteczność narzędzia na takich tekstach nie jest jeszcze znana.

Pytanie nie brzmi już, który detektor jest dziś najdokładniejszy. Brzmi raczej: jak szybko organizacja odkryje, że jej dotychczasowe dowody dokładności przestały pasować do nowej sytuacji.

## Co oznacza wynik detektora AI?

**Procent w detektorze AI może oznaczać szacowany udział materiału wygenerowanego maszynowo albo pewność klasyfikatora co do dokumentu jako całości. To różne wielkości i żadnej z nich nie można automatycznie traktować jako prawdopodobieństwa, że autor naruszył zasady.** Definicja zależy od usługi i wersji jej modelu.

Na przykład gdy praca otrzymuje w Turnitinie 60%, oznacza to szacowany udział kwalifikującej się do analizy prozy, który narzędzie uznało za prawdopodobnie wygenerowany maszynowo. Niekoniecznie jest to dosłownie 60% całej pracy, bo nie każdy element trafia do analizowanej treści. GPTZero natomiast opisuje w dokumentacji swój ogólny wynik jako szacunek prawdopodobieństwa maszynowego autorstwa, a nie jako odsetek słów napisanych przez maszynę. [Turnitin: interpretacja raportu](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report) · [GPTZero: interpretacja wyników](https://support.gptzero.me/articles/4965048546-How-do-I-interpret-a-GPTZero-result)

Szczególnie ciekawym przykładem jest Originality.ai. We wcześniejszych wersjach jego ogólny wynik odzwierciedlał pewność modelu co do klasyfikacji. W wersji 5.0, publicznie zaprezentowanej w grudniu 2026 roku, firma przeszła na szacowanie składu dokumentu: treści ludzkiej, wygenerowanej maszynowo i mieszanej. Sam producent podkreśla, że stare i nowe wyniki należy interpretować inaczej. [Originality.ai: wprowadzenie wersji 5.0](https://originality.ai/blog/introducing-originality-5-0-and-max)

A teraz zastanówmy się, co się dzieje, gdy otwieramy kilka usług naraz. We wrześniu 2026 roku artykuł w AI & Ethics opisał niewielki audyt eksploracyjny, w którym ten sam rękopis napisany przez człowieka sprawdzono kilkoma detektorami. Oto niektóre z zapisanych wyników:

| Narzędzie | Wyświetlony wynik |
| --- | --- |
| Winston AI | 0% ludzki |
| GPTZero | 42% AI; ogólna etykieta „Human Generated” |
| Narzędzie E (bez nazwy) | 34% AI |
| Copyleaks | 80,4% AI |
| Originality.ai | 81% Likely AI |

*Źródło: [Angelier, 2026, tabela 3 i audyt z 30 sierpnia](https://link.springer.com/article/10.1007/s43681-026-01376-w). Historyczne wyniki z konkretnych interfejsów; procenty nie mają wspólnej definicji i nie należy ich uśredniać.*

![Pięć różnych wyników detektorów AI dla jednego rękopisu napisanego przez człowieka, w tym werdykt GPTZero „Human Generated”; wyniki mają różne definicje.](/uploads/ai-detectors-one-text-five-scores-pl.webp "Źródło: <a href='https://link.springer.com/article/10.1007/s43681-026-01376-w'>Angelier, 2026</a>")

Ten audyt nie może służyć za rozstrzygający test pięciu produktów. Jest o wiele za mały. Dobrze jednak pokazuje, dlaczego zgodnych lub sprzecznych liczb z pięciu detektorów nie należy traktować jak pięciu niezależnych dowodów autorstwa. Klasyfikatory mogą opierać się na podobnych właściwościach tekstu i popełniać skorelowane błędy. Co więcej, ich wyniki mogą mierzyć różne rzeczy.

Czy możemy uznać pracę za napisaną przez AI, jeśli narzędzie pokazuje 20%, 40% albo 90%? Najpierw trzeba ustalić, co ten procent oznacza w danym produkcie, jak wiarygodny jest szacunek i z jakich form pomocy autor mógł korzystać. Żaden z tych wyników nie wyznacza uniwersalnego progu, powyżej którego autorstwo staje się udowodnionym faktem.

## Czy wynik detektora AI może być dowodem?

**Wynik detektora AI może być jednym z sygnałów do dalszego sprawdzenia, ale nie jest na tyle wiarygodny, by stanowić jedyną podstawę zarzutu niedozwolonego użycia AI.** Rzetelne postępowanie powinno uwzględniać zasady obowiązujące w czasie powstawania pracy, sam materiał, zapisy z procesu jego przygotowania oraz możliwość wyjaśnienia przez autora, co się wydarzyło.

W lutym 2026 roku Washington State University zrezygnował z funkcji wykrywania AI w Turnitinie, zachowując sprawdzanie podobieństwa. W oficjalnym wyjaśnieniu uczelnia opisała skalę korzystania z narzędzia i wyraziła zaniepokojenie wynikami fałszywie pozytywnymi. Tylko jesienią 2024 roku Turnitin przeanalizował 148 547 prac. Gdyby wszystkie napisali ludzie, odsetek wyników fałszywie pozytywnych na poziomie 1% dałby około 1485 błędnych oznaczeń. To ilustracja skali, a nie zmierzona liczba niewinnych studentów. [Washington State University](https://provost.wsu.edu/policies/artificial_intelligence/detecting-and-reporting-misconduct/)

Podobne rozróżnienie zalecają sami twórcy narzędzi. Turnitin zaznacza, że wynik nie ma być samodzielną, ostateczną odpowiedzią: nauczyciele powinni rozpatrywać go razem z innymi informacjami o pracy. W tej ważnej kwestii komercyjny dostawca i krytycy narzędzia są zgodni, nawet jeśli inaczej oceniają sam algorytm. [Turnitin](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report)

### Gdy wynik detektora staje się decyzją dyscyplinarną

W listopadzie 2024 roku wykładowca Adelphi University zarzucił studentowi Orionowi Newby'emu niedozwolone użycie AI, powołując się m.in. na wynik 100% w Turnitinie. Student zakwestionował zarzut i skierował sprawę do sądu. 28 stycznia 2026 roku sąd stanu Nowy Jork uchylił decyzję uczelni i związaną z nią sankcję, nakazując uczelni usunięcie odpowiedniego wpisu z jego dokumentacji przebiegu studiów.

Ważne jest, by dokładnie zrozumieć, o czym sąd orzekł. Zbadał uzasadnienie decyzji uczelni i to, czy przestrzegała ona własnych procedur; nie przeprowadził niezależnej technicznej oceny wszystkich detektorów tekstów AI. Był to konkretny przypadek, a nie ogólny zakaz korzystania z takich narzędzi. [Matter of Newby v. Adelphi University, 2026](https://www.nycourts.gov/reporter/3dseries/2026/2026_26021.htm)

Ten spór ma znaczenie nie tylko dla studentów. Autorzy, dziennikarze, badacze czy pracownicy mogą zetknąć się z podobnym rozumowaniem, jeśli wynik detektora AI podważy ich zawodową uczciwość. Obecnie brakuje jednak wiarygodnych danych, by oszacować, jak często na świecie dochodzi do fałszywych oskarżeń w każdej z tych dziedzin. Kilku udokumentowanych przypadków nie da się przełożyć na statystykę całego zjawiska.

![Schemat: detektor AI bada wzorce w tekście i podaje szacunek, a oceniający potrzebuje zasad, szkiców, informacji o źródłach, historii wersji i wyjaśnień autora.](/uploads/ai-detection-is-not-proof-of-authorship-pl.webp "Schemat: AI Caver.")

### Jak jeszcze można ocenić autorstwo?

Żadna z alternatyw sama w sobie nie daje gwarancji. Połączenie kilku niezależnych źródeł informacji może jednak znacząco poprawić jakość decyzji:

- Historia wersji dokumentu może pokazać, jak rozwijał się materiał.
- Szkice, notatki z badań i obliczenia pośrednie odsłaniają część procesu pracy.
- Sprawdzenie bibliografii i danych źródłowych może pomóc ustalić pochodzenie i trafność argumentów niezależnie od tego, jak przygotowano tekst.
- Merytoryczna rozmowa z autorem może pokazać, jak rozumie temat, choć jej jakość zależy od języka, stresu i dostępności procedury.
- Jasne zasady ujawniania użycia AI określają, jakie rodzaje pomocy są dozwolone i kiedy trzeba je zgłosić.

Każde źródło ma swoje ograniczenia. Nie każdy korzysta z edytora z automatyczną historią wersji, prowadzi papierowe notatki czy równie dobrze wypada w ustnej obronie. Brak jednego konkretnego rodzaju dowodu nie powinien być automatycznie traktowany jako potwierdzenie, że autorem był ktoś inny.

To także okazja, by na nowo przemyśleć samo ocenianie. Jeśli kurs wymaga od studentów nie tylko oddania gotowej pracy, ale też wyjaśnienia metodologii, weryfikacji źródeł i poprawiania wniosków w odpowiedzi na uwagi, wykładowca znacznie lepiej widzi, czego student się nauczył. Wydaje mi się to sensowniejszym celem szkolnictwa wyższego niż liczenie odsetka znaków, które mogła podsunąć sieć neuronowa.

Praktyczne spojrzenie na to, jak uczelnie sprawdzają podejrzenie użycia AI poza samym wynikiem detektora, znajdziesz w tekście [Czy uczelnie potrafią wykryć tekst napisany przez AI?](/pl/answers/can-universities-detect-ai-written-work/).

## Czy detektory AI kiedykolwiek będą wiarygodne?

**Narzędzia do wykrywania będą się dalej rozwijać, ale badania wciąż nie dają uniwersalnego sposobu, by bezbłędnie ustalić pochodzenie tekstu wyłącznie na podstawie gotowego dokumentu.** Gdy teksty ludzi i maszyn stają się statystycznie coraz bardziej podobne, klasyfikacja robi się trudniejsza. W pewnych warunkach ich rozróżnienie może pozostać możliwe, jeśli jest wystarczająco dużo danych, a istotne różnice między obiema populacjami się utrzymują.

Ten problem ma fundamentalny wymiar. Vinu Sankar Sadasivan i współpracownicy badali teoretyczne granice wykrywania tekstu wygenerowanego maszynowo. Ich wnioski zależą od tego, jak bardzo różnią się rozkłady prawdopodobieństwa tekstów ludzkich i maszynowych: im bliższe są te rozkłady, tym niższa górna granica jakości klasyfikacji. [Sadasivan et al.](https://arxiv.org/abs/2303.11156)

Na konferencji ICML 2024 inny zespół badaczy, pod kierunkiem Souradipa Chakraborty'ego, przyjrzał się drugiej stronie problemu: jeśli rozkłady nie są identyczne, przy wystarczającej ilości danych może być możliwe ich rozróżnienie. Nie jest to obietnica bezbłędnego sprawdzania konkretnego eseju studenckiego. Wyjaśnia to jednak, dlaczego fundamentalne granice nie wykluczają użytecznych, wyspecjalizowanych detektorów. [Chakraborty et al., ICML 2024](https://proceedings.mlr.press/v235/chakraborty24a.html)

Alternatywne podejście polega na tym, by nie zgadywać po fakcie, jak powstał dokument, lecz rejestrować część jego pochodzenia już w trakcie tworzenia. Do takich technologii należą generatywne znaki wodne, które model językowy osadza w tekście, oraz kryptograficzne zapisy pochodzenia materiałów cyfrowych. W odpowiednich warunkach mogą one dostarczać weryfikowalnych sygnałów. Znak wodny występuje jednak tylko tam, gdzie wprowadza go generator, a jego brak nie dowodzi ludzkiego autorstwa. Metadanych również może brakować, a ich obecność nie gwarantuje, że twierdzenia zawarte w dokumencie są prawdziwe. [Jisc, 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Być może z czasem weryfikacja pochodzenia stanie się częścią infrastruktury tworzenia treści cyfrowych, a nie osobną usługą, do której ktoś wgrywa gotowy tekst. Ale nawet jeśli nauczymy się wiarygodnie rejestrować każdą ingerencję redakcyjną, pozostanie pytanie: które ingerencje są dopuszczalne i w jakim stopniu zmieniają autorstwo? To nie tylko kwestia inżynierii, ale też tego, co wspólnie uznamy za dopuszczalne.

Sztuczna inteligencja staje się zwykłym narzędziem pracy intelektualnej. Coraz częściej teksty, z którymi się stykamy, nie są ani w całości ludzkie, ani w całości maszynowe, lecz powstają ze współpracy jednych i drugich. Dlatego uważam, że najważniejsze pytanie, przed którym stoją uczelnie, wydawcy i pracodawcy, nie dotyczy ostatecznie tego, czy potrafimy ustalić odsetek słów zasugerowanych przez sieć neuronową.

Dotyczy tego, czy potrafimy ustalić, kto bierze odpowiedzialność za idee, wnioski i konsekwencje opublikowanej pracy. A to problem znacznie bardziej złożony niż ten, który potrafi rozwiązać współczesny detektor AI.

**Warto przeczytać:** czego prace studentów nadal dowodzą, gdy AI może pomóc je tworzyć — w tekście [Punkt zwrotny w szkolnictwie wyższym: prace studentów są coraz lepsze. Nauka niekoniecznie.](/pl/posts/higher-education-ai-breaking-point/)

## Praktyczne odpowiedzi o wykrywaniu AI

- [Dlaczego mój tekst jest oznaczany jako AI, choć napisałem go sam?](/pl/answers/why-does-my-writing-get-flagged-as-ai/)
- [Jaki wynik detektora AI jest akceptowalny?](/pl/answers/what-percentage-of-ai-detection-is-acceptable/)
- [Niesłusznie oskarżono cię o użycie AI? Co zrobić](/pl/answers/falsely-accused-of-using-ai/)
- [Czy Turnitin wykrywa tekst napisany przez AI?](/pl/answers/can-turnitin-detect-ai-writing/)
