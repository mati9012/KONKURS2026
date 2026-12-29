# Czarcia Łapa: Wyprawa przez Lubelskie

Interaktywna gra przygodowa 3D w przeglądarce. Województwo lubelskie unosi się jako wyspa, a każde z jedenastu miejsc na mapie to krótki poziom oparty na prawdziwej legendzie, zabytku, przyrodzie albo tradycji regionu.

**Zagraj:** https://czarcia-lapa.vercel.app

**Film z prezentacją:** https://youtu.be/QoJ47TVxAr8

**Opis działania (1 strona A4):** [docs/opis-dzialania.pdf](docs/opis-dzialania.pdf)

Gra działa na komputerze i na telefonie, bez instalacji, kont i kluczy API.

![Mapa wyspy](docs/screenshots/01-mapa.jpg)

## Fabuła

W 1637 roku w lubelskim Trybunale Koronnym diabły miały wydać sprawiedliwszy wyrok niż ludzcy sędziowie i zostawić na stole ślad łapy. W grze diabeł wraca, porywa duszę regionu i ukrywa jej skarby w różnych zakątkach województwa. Przewodnikiem gracza jest Szaro, kozioł z herbu Lublina. Za każde odwiedzone miejsce gracz dostaje pieczęć do Paszportu Lubelskiego, a na końcu staje z diabłem do rozprawy przed Trybunałem.

## Moje miejsce

Mieszkam koło Kocka, dlatego Kock dostał w grze rozbudowany poziom: fasadę pałacu Anny Jabłonowskiej, izbę pamięci o bitwie pod Kockiem z 1939 roku i jazdę konną z meldunkiem do szwadronu. Szaro wita gracza w Kocku słowami, że to rodzinne strony autora gry.

## Jak grać

1. Zacznij od Zamościa. Po zdobyciu w nim pieczęci otworzą się kolejne miasta.
2. Odwiedzaj Kazimierz Dolny, Puławy, Włodawę, Poleski Park Narodowy, Roztocze, Zwierzyniec, Biłgoraj i Kock w dowolnej kolejności.
3. Po dziewięciu pieczęciach otworzą się Chełm i Lublin. Najpierw Chełm.
4. W Lublinie czeka finałowa rozprawa z diabłem i zakończenie wyprawy.

Każde miejsce ma od dwóch do trzech etapów z różnymi mechanikami: przeciąganie elementów, szukanie latarką, gry zręcznościowe, zagadki i quizy. Steruje się myszką albo dotykiem, a w grach zręcznościowych także spacją i strzałkami. Postęp zapisuje się w przeglądarce, więc można przerwać grę i wrócić później. Przycisk „Jak grać?” w górnym pasku przypomina zasady, a „⚙” otwiera ustawienia głośności muzyki i efektów, jakości grafiki oraz pozwala zacząć od nowa.

## Zrzuty ekranu

| Rozmowa z Szaro w Kocku                                     | Zamość: budowa miasta idealnego                     |
| ----------------------------------------------------------- | --------------------------------------------------- |
| ![Szaro w Kocku](docs/screenshots/02-szaro-w-kocku.jpg)     | ![Zamość](docs/screenshots/03-zamosc.jpg)           |
| **Kazimierz Dolny: załadunek zboża**                        | **Poleski Park Narodowy: żółwie błotne**            |
| ![Kazimierz Dolny](docs/screenshots/04-kazimierz-dolny.jpg) | ![Poleski PN](docs/screenshots/05-poleski-park.jpg) |
| **Biłgoraj: krojs sitarski**                                | **Lublin: pościg za diabłem**                       |
| ![Biłgoraj](docs/screenshots/06-bilgoraj.jpg)               | ![Lublin](docs/screenshots/07-lublin-poscig.jpg)    |
| **Paszport Lubelski**                                       | **Koniec wyprawy**                                  |
| ![Paszport](docs/screenshots/08-paszport.jpg)               | ![Zakończenie](docs/screenshots/09-zakonczenie.jpg) |

## Uruchomienie

Wymagany Node.js 24 (wersja w `.nvmrc`) i pnpm (`corepack enable pnpm`).

```bash
pnpm install
pnpm dev
```

Gra będzie pod adresem http://localhost:3000.

Statyczny build trafia do `out/` i można go wystawić na dowolnym serwerze plików:

```bash
pnpm start
```

Dla GitHub Pages ustaw `NEXT_PUBLIC_BASE_PATH=/KONKURS2026` przed buildem.

## Technologie

| Warstwa      | Narzędzie                                                         |
| ------------ | ----------------------------------------------------------------- |
| Język        | TypeScript                                                        |
| Aplikacja    | Next.js 16 (statyczny eksport), React 19                          |
| Grafika 3D   | three.js, React Three Fiber, drei, postprocessing                 |
| Mapa         | d3-geo, dane GeoJSON (GUGiK, OpenStreetMap)                       |
| Stan i zapis | Zustand z zapisem w localStorage                                  |
| Interfejs    | Tailwind CSS, Motion                                              |
| Dźwięk       | Howler.js, Web Audio API                                          |
| Treści       | pliki TypeScript walidowane schematem Zod                         |
| Assety       | Blender (skrypty Python), gltf-transform, ffmpeg                  |
| Jakość       | ESLint, Prettier, Playwright (testy e2e na komputer i na telefon) |

## Struktura projektu

```
src/app/           strona Next.js
src/components/    scena 3D (scene/) i interfejs (ui/)
src/levels/<id>/   mini-gry, jeden folder na miejsce
src/content/       dialogi, ciekawostki i źródła, walidowane przez Zod
src/store/         stan gry i zapis postępu
scripts/           budowa wyspy, modeli, animacji i nagrań głosu
e2e/               testy Playwright
```

## Dane mapy

| Dane                                                                   | Źródło                                                                                                                                                       | Licencja                        |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| Granica województwa lubelskiego                                        | Państwowy Rejestr Granic (GUGiK), plik GeoJSON z repozytorium [ppatrzyk/polska-geojson](https://github.com/ppatrzyk/polska-geojson), uproszczony w mapshaper | dane PRG udostępniane bez opłat |
| Rzeki: Wisła, Wieprz, Bystrzyca, Tanew, Krzna, Huczwa, Tyśmienica, Por | © autorzy [OpenStreetMap](https://www.openstreetmap.org/copyright)                                                                                           | ODbL                            |
| Bug                                                                    | wyznaczony z granicy województwa, która biegnie nurtem rzeki                                                                                                 | jak granica                     |

Rzeźba terenu, lasy i jeziora są przybliżone ręcznie na podstawie głównych krain (Roztocze, Wyżyna Lubelska, Polesie).

## Jak użyłem AI

| Obszar                         | Narzędzie                                | Zakres                                                                                                           |
| ------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Kod                            | Claude Code                              | pisanie i przegląd kodu gry, skryptów Blendera i testów według mojej koncepcji, wyboru miejsc i mechanik         |
| Modele 3D                      | Tripo (text-to-3D, v3.1)                 | zabytki, postacie, drzewa i zwierzęta wygenerowane z opisów, zoptymalizowane skryptem `pnpm models:optimize`     |
| Animacje postaci               | Claude Code + Blender                    | szkielety i animacje Szaro i diabła budowane skryptami `pnpm koziol:build` i `pnpm devil:build`                  |
| Ilustracje i chmury            | Claude Code + Blender                    | akwarelowe sceny poziomów rysowane w SVG z kodu, chmury renderowane skryptem `scripts/blender/render-clouds.py`  |
| Głos Szaro i diabła            | ElevenLabs (Eleven v3)                   | nagrania wszystkich kwestii z tekstu dialogów (`pnpm voice:build`), z filtrem ffmpeg łagodzącym głoski wybuchowe |
| Muzyka i efekty dźwiękowe      | ElevenLabs (Eleven Music, Sound Effects) | trzy utwory w stylu ludowym (mapa, rozprawa, zakończenie) i efekty: pieczęć, klik, przelot, odpowiedzi, pergamin |
| Kontrola nagrań                | ElevenLabs Scribe                        | transkrypcja nagrań, żeby wyłapać zająknięcia i błędną wymowę                                                    |
| Pomysły, dialogi i ciekawostki | Claude                                   | pomoc w pisaniu dialogów i wyszukiwaniu źródeł; fakty sprawdzam u źródła, zanim trafią do gry                    |

## Weryfikacja faktów

Każda ciekawostka i każde pytanie w grze ma co najmniej jedno źródło z adresem URL i datą dostępu (pole `sources` w plikach `src/content/*.ts`). Wymusza to schemat Zod w `src/content/schema.ts`, więc ciekawostka bez źródła nie przejdzie builda. Źródła mają też te kwestie dialogów, w których Szaro podaje fakty.

## Licencje i zasoby

| Zasób                                                                                                                   | Pochodzenie                                                       | Licencja                                       |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------- |
| Kod gry, skrypty, ilustracje w SVG                                                                                      | napisane na potrzeby gry                                          | własne, [wszystkie prawa zastrzeżone](LICENSE) |
| Biblioteki (React, Next.js, three.js, React Three Fiber, drei, Zustand, Motion, Zod, Howler.js, d3-geo, postprocessing) | npm, lista w `package.json`                                       | MIT, ISC, Zlib                                 |
| Czcionki Alegreya i Nunito                                                                                              | Google Fonts                                                      | SIL Open Font License 1.1                      |
| Modele 3D zabytków, postaci, drzew i zwierząt                                                                           | wygenerowane przeze mnie w Tripo z moich opisów na płatnym planie | na warunkach Tripo                             |
| Głosy Szaro i diabła, muzyka, efekty dźwiękowe                                                                          | wygenerowane przeze mnie w ElevenLabs na płatnym planie           | na warunkach ElevenLabs                        |
| Granica województwa i rzeki                                                                                             | GUGiK (PRG) i OpenStreetMap, szczegóły w sekcji „Dane mapy”       | dane PRG, ODbL                                 |

W grze nie ma cudzych zdjęć, grafik ani nagrań pobranych z internetu.

## Źródła faktów

Źródła ciekawostek, pytań i faktów, które podaje Szaro, pogrupowane według miejsc w grze (razem 93 źródła). To zestawienie pól `sources` z plików `src/content/*.ts`, gdzie każde źródło jest przypisane do konkretnej ciekawostki. W Lublinie finałowa rozprawa wraca do faktów z całej wyprawy, stąd źródła z innych miejsc.

| Miejsce               | Źródło                                                                                                                                                                     | Wydawca                      | Dostęp     |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ---------- |
| Fabuła                | [Historia Lublina](https://lublin.eu/turystyka/poznaj-lublin)                                                                                                              | lublin.eu                    | 7.11.2026  |
| Fabuła                | [Lublin legends](https://lublin.eu/en/lublin/about-the-city/lublin-legends)                                                                                                | lublin.eu                    | 7.11.2026  |
| Zamość                | [Zamość Town Hall](https://en.wikipedia.org/wiki/Zamo%C5%9B%C4%87_Town_Hall)                                                                                               | Wikipedia                    | 8.11.2026  |
| Zamość                | [Zamość: historia miasta, najlepsze atrakcje i ciekawostki](https://www.national-geographic.pl/traveler/kierunki/zamosc-historia-miasta-najlepsze-atrakcje-i-ciekawostki/) | National Geographic Polska   | 8.11.2026  |
| Zamość                | [Old City of Zamość](https://whc.unesco.org/en/list/564/)                                                                                                                  | UNESCO World Heritage Centre | 8.11.2026  |
| Zamość                | [Zamość Cathedral](https://en.wikipedia.org/wiki/Zamo%C5%9B%C4%87_Cathedral)                                                                                               | Wikipedia                    | 8.11.2026  |
| Zamość                | [Zamoyski Academy](https://en.wikipedia.org/wiki/Zamoyski_Academy)                                                                                                         | Wikipedia                    | 8.11.2026  |
| Zamość                | [Zamość Fortress](https://en.wikipedia.org/wiki/Zamo%C5%9B%C4%87_Fortress)                                                                                                 | Wikipedia                    | 8.11.2026  |
| Kazimierz Dolny       | [Kazimierz Dolny](https://pl.wikipedia.org/wiki/Kazimierz_Dolny)                                                                                                           | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Spichlerz](https://pl.wikipedia.org/wiki/Spichlerz)                                                                                                                       | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Flisactwo](https://pl.wikipedia.org/wiki/Flisactwo)                                                                                                                       | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Kamienice Przybyłów](https://pl.wikipedia.org/wiki/Kamienice_Przyby%C5%82%C3%B3w)                                                                                         | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Less](https://pl.wikipedia.org/wiki/Less)                                                                                                                                 | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Wąwóz](https://pl.wikipedia.org/wiki/W%C4%85w%C3%B3z)                                                                                                                     | Wikipedia                    | 10.11.2026 |
| Kazimierz Dolny       | [Zmarł Cezary Sarzyński](https://www.kazimierzdolny.pl/amp/zmarl-cezary-sarzynski.html)                                                                                    | KazimierzDolny.pl            | 10.11.2026 |
| Puławy                | [Puławy](https://pl.wikipedia.org/wiki/Pu%C5%82awy)                                                                                                                        | Wikipedia                    | 10.11.2026 |
| Puławy                | [Nawożenie](https://pl.wikipedia.org/wiki/Nawo%C5%BCenie)                                                                                                                  | Wikipedia                    | 10.11.2026 |
| Puławy                | [Instytut Uprawy, Nawożenia i Gleboznawstwa w Puławach](https://pl.wikipedia.org/wiki/Instytut_Uprawy%2C_Nawo%C5%BCenia_i_Gleboznawstwa_w_Pu%C5%82awach)                   | Wikipedia                    | 10.11.2026 |
| Puławy                | [Pszczoła miodna](https://pl.wikipedia.org/wiki/Pszczo%C5%82a_miodna)                                                                                                      | Wikipedia                    | 10.11.2026 |
| Puławy                | [Pałac Czartoryskich w Puławach](https://pl.wikipedia.org/wiki/Pa%C5%82ac_Czartoryskich_w_Pu%C5%82awach)                                                                   | Wikipedia                    | 10.11.2026 |
| Puławy                | [Świątynia Sybilli w Puławach](https://pl.wikipedia.org/wiki/%C5%9Awi%C4%85tynia_Sybilli_w_Pu%C5%82awach)                                                                  | Wikipedia                    | 10.11.2026 |
| Puławy                | [Izabela Czartoryska](https://pl.wikipedia.org/wiki/Izabela_Czartoryska)                                                                                                   | Wikipedia                    | 10.11.2026 |
| Włodawa               | [Włodawa](https://pl.wikipedia.org/wiki/W%C5%82odawa)                                                                                                                      | Wikipedia                    | 10.11.2026 |
| Włodawa               | [Bug](https://pl.wikipedia.org/wiki/Bug)                                                                                                                                   | Wikipedia                    | 10.11.2026 |
| Włodawa               | [Wielka Synagoga we Włodawie](https://pl.wikipedia.org/wiki/Wielka_Synagoga_we_W%C5%82odawie)                                                                              | Wikipedia                    | 10.11.2026 |
| Włodawa               | [Cerkiew Narodzenia Najświętszej Maryi Panny we Włodawie](https://pl.wikipedia.org/wiki/Cerkiew_Narodzenia_Naj%C5%9Bwi%C4%99tszej_Maryi_Panny_we_W%C5%82odawie)            | Wikipedia                    | 10.11.2026 |
| Włodawa               | [Kościół św. Ludwika we Włodawie](https://pl.wikipedia.org/wiki/Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Ludwika_we_W%C5%82odawie)                                                  | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Poleski Park Narodowy](https://pl.wikipedia.org/wiki/Poleski_Park_Narodowy)                                                                                               | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Rosiczka okrągłolistna](https://pl.wikipedia.org/wiki/Rosiczka_okr%C4%85g%C5%82olistna)                                                                                   | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Żurawina błotna](https://pl.wikipedia.org/wiki/%C5%BBurawina_b%C5%82otna)                                                                                                 | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Torfowiec](https://pl.wikipedia.org/wiki/Torfowiec)                                                                                                                       | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Brzoza niska](https://pl.wikipedia.org/wiki/Brzoza_niska)                                                                                                                 | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Żółw błotny](https://pl.wikipedia.org/wiki/%C5%BB%C3%B3%C5%82w_b%C5%82otny)                                                                                               | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Bąk (ptak)](<https://pl.wikipedia.org/wiki/B%C4%85k_(ptak)>)                                                                                                              | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Wodniczka (ptak)](<https://pl.wikipedia.org/wiki/Wodniczka_(ptak)>)                                                                                                       | Wikipedia                    | 10.11.2026 |
| Poleski Park Narodowy | [Żuraw zwyczajny](https://pl.wikipedia.org/wiki/%C5%BBuraw_zwyczajny)                                                                                                      | Wikipedia                    | 10.11.2026 |
| Roztocze              | [Buk zwyczajny](https://pl.wikipedia.org/wiki/Buk_zwyczajny)                                                                                                               | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Jodła pospolita](https://pl.wikipedia.org/wiki/Jod%C5%82a_pospolita)                                                                                                      | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Klon jawor](https://pl.wikipedia.org/wiki/Klon_jawor)                                                                                                                     | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Cis pospolity](https://pl.wikipedia.org/wiki/Cis_pospolity)                                                                                                               | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Świerk pospolity](https://pl.wikipedia.org/wiki/%C5%9Awierk_pospolity)                                                                                                    | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Roztoczański Park Narodowy](https://pl.wikipedia.org/wiki/Roztocza%C5%84ski_Park_Narodowy)                                                                                | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Bukowa Góra (Roztocze)](<https://pl.wikipedia.org/wiki/Bukowa_G%C3%B3ra_(Roztocze)>)                                                                                      | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Rezerwat przyrody Czartowe Pole](https://pl.wikipedia.org/wiki/Czartowe_Pole)                                                                                             | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Roztocze (kraina)](<https://pl.wikipedia.org/wiki/Roztocze_(kraina)>)                                                                                                     | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Siedliska (powiat tomaszowski)](<https://pl.wikipedia.org/wiki/Siedliska_(powiat_tomaszowski)>)                                                                           | Wikipedia                    | 9.11.2026  |
| Roztocze              | [The Polish Forest Where the Trees Have Turned to Stone](https://3seaseurope.com/stone-forest-siedliska/)                                                                  | 3 Seas Europe                | 9.11.2026  |
| Roztocze              | [Wilk szary](https://pl.wikipedia.org/wiki/Wilk_szary)                                                                                                                     | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Coraz mniej rysi na Roztoczu, liczba wilków bez zmian](https://radio.lublin.pl/2024/02/coraz-mniej-rysi-na-roztoczu-liczba-wilkow-bez-zmian)                              | Radio Lublin                 | 9.11.2026  |
| Roztocze              | [Jeleń szlachetny](https://pl.wikipedia.org/wiki/Jele%C5%84_szlachetny)                                                                                                    | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Dzik euroazjatycki](https://pl.wikipedia.org/wiki/Dzik_euroazjatycki)                                                                                                     | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Bóbr europejski](https://pl.wikipedia.org/wiki/B%C3%B3br_europejski)                                                                                                      | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Puszczyk uralski](https://pl.wikipedia.org/wiki/Puszczyk_uralski)                                                                                                         | Wikipedia                    | 9.11.2026  |
| Roztocze              | [Trop (łowiectwo)](<https://pl.wikipedia.org/wiki/Trop_(%C5%82owiectwo)>)                                                                                                  | Wikipedia                    | 9.11.2026  |
| Zwierzyniec           | [Kościół św. Jana Nepomucena w Zwierzyńcu](https://pl.wikipedia.org/wiki/Ko%C5%9Bci%C3%B3%C5%82_%C5%9Bw._Jana_Nepomucena_w_Zwierzy%C5%84cu)                                | Wikipedia                    | 9.11.2026  |
| Zwierzyniec           | [Jan Nepomucen](https://pl.wikipedia.org/wiki/Jan_Nepomucen)                                                                                                               | Wikipedia                    | 9.11.2026  |
| Zwierzyniec           | [Zwierzyniec (miasto)](<https://pl.wikipedia.org/wiki/Zwierzyniec_(miasto)>)                                                                                               | Wikipedia                    | 9.11.2026  |
| Zwierzyniec           | [Roztoczański Park Narodowy](https://pl.wikipedia.org/wiki/Roztocza%C5%84ski_Park_Narodowy)                                                                                | Wikipedia                    | 9.11.2026  |
| Zwierzyniec           | [Konik polski](https://pl.wikipedia.org/wiki/Konik_polski)                                                                                                                 | Wikipedia                    | 9.11.2026  |
| Biłgoraj              | [Biłgoraj](https://pl.wikipedia.org/wiki/Bi%C5%82goraj)                                                                                                                    | Wikipedia                    | 9.11.2026  |
| Biłgoraj              | [Pieróg biłgorajski](https://www.bilgoraj.pl/page/247/pierog-bilgorajski.html)                                                                                             | Urząd Miasta Biłgoraj        | 9.11.2026  |
| Biłgoraj              | [Pieróg biłgorajski](https://pl.wikipedia.org/wiki/Pier%C3%B3g_bi%C5%82gorajski)                                                                                           | Wikipedia                    | 9.11.2026  |
| Biłgoraj              | [Sito](https://pl.wikipedia.org/wiki/Sito)                                                                                                                                 | Wikipedia                    | 9.11.2026  |
| Biłgoraj              | [Sitarstwo](https://pl.wikipedia.org/wiki/Sitarstwo)                                                                                                                       | Wikipedia                    | 9.11.2026  |
| Kock                  | [Kock](https://pl.wikipedia.org/wiki/Kock)                                                                                                                                 | Wikipedia                    | 10.11.2026 |
| Kock                  | [Pałac w Kocku](https://pl.wikipedia.org/wiki/Pa%C5%82ac_w_Kocku)                                                                                                          | Wikipedia                    | 10.11.2026 |
| Kock                  | [Berek Joselewicz](https://pl.wikipedia.org/wiki/Berek_Joselewicz)                                                                                                         | Wikipedia                    | 10.11.2026 |
| Kock                  | [Kampania wrześniowa](https://pl.wikipedia.org/wiki/Kampania_wrze%C5%9Bniowa)                                                                                              | Wikipedia                    | 10.11.2026 |
| Kock                  | [Obrona Westerplatte](https://pl.wikipedia.org/wiki/Obrona_Westerplatte)                                                                                                   | Wikipedia                    | 10.11.2026 |
| Kock                  | [Bitwa nad Bzurą](https://pl.wikipedia.org/wiki/Bitwa_nad_Bzur%C4%85)                                                                                                      | Wikipedia                    | 10.11.2026 |
| Kock                  | [Agresja ZSRR na Polskę](https://pl.wikipedia.org/wiki/Agresja_ZSRR_na_Polsk%C4%99)                                                                                        | Wikipedia                    | 10.11.2026 |
| Kock                  | [Obrona Warszawy (1939)](<https://pl.wikipedia.org/wiki/Obrona_Warszawy_(1939)>)                                                                                           | Wikipedia                    | 10.11.2026 |
| Kock                  | [Samodzielna Grupa Operacyjna „Polesie”](https://pl.wikipedia.org/wiki/Samodzielna_Grupa_Operacyjna_%E2%80%9EPolesie%E2%80%9D)                                             | Wikipedia                    | 10.11.2026 |
| Kock                  | [Bitwa pod Kockiem (1939)](<https://pl.wikipedia.org/wiki/Bitwa_pod_Kockiem_(1939)>)                                                                                       | Wikipedia                    | 10.11.2026 |
| Kock                  | [Franciszek Kleeberg](https://pl.wikipedia.org/wiki/Franciszek_Kleeberg)                                                                                                   | Wikipedia                    | 10.11.2026 |
| Kock                  | [Anna Jabłonowska](https://pl.wikipedia.org/wiki/Anna_Jab%C5%82onowska)                                                                                                    | Wikipedia                    | 10.11.2026 |
| Kock                  | [Portyk](https://pl.wikipedia.org/wiki/Portyk)                                                                                                                             | Wikipedia                    | 10.11.2026 |
| Kock                  | [Porządek joński](https://pl.wikipedia.org/wiki/Porz%C4%85dek_jo%C5%84ski)                                                                                                 | Wikipedia                    | 10.11.2026 |
| Kock                  | [Porządek toskański](https://pl.wikipedia.org/wiki/Porz%C4%85dek_toska%C5%84ski)                                                                                           | Wikipedia                    | 10.11.2026 |
| Kock                  | [Menachem Mendel Morgenstern](https://pl.wikipedia.org/wiki/Menachem_Mendel_Morgenstern)                                                                                   | Wikipedia                    | 10.11.2026 |
| Kock                  | [Mogiła Berka Joselewicza](https://pl.wikipedia.org/wiki/Mogi%C5%82a_Berka_Joselewicza)                                                                                    | Wikipedia                    | 10.11.2026 |
| Chełm                 | [Chełm](https://pl.wikipedia.org/wiki/Che%C5%82m)                                                                                                                          | Wikipedia                    | 11.11.2026 |
| Chełm                 | [Herb Chełma](https://pl.wikipedia.org/wiki/Herb_Che%C5%82ma)                                                                                                              | Wikipedia                    | 11.11.2026 |
| Chełm                 | [Bazylika Narodzenia Najświętszej Maryi Panny w Chełmie](https://pl.wikipedia.org/wiki/Bazylika_Narodzenia_Naj%C5%9Bwi%C4%99tszej_Maryi_Panny_w_Che%C5%82mie)              | Wikipedia                    | 11.11.2026 |
| Chełm                 | [Chełmskie Podziemia Kredowe](https://pl.wikipedia.org/wiki/Che%C5%82mskie_Podziemia_Kredowe)                                                                              | Wikipedia                    | 11.11.2026 |
| Chełm                 | [Biały duch białych podziemi](https://www.national-geographic.pl/traveler/kierunki/bialy-duch-bialych-podziemi/)                                                           | National Geographic Polska   | 11.11.2026 |
| Lublin                | [Brama Krakowska w Lublinie](https://pl.wikipedia.org/wiki/Brama_Krakowska_w_Lublinie)                                                                                     | Wikipedia                    | 11.11.2026 |
| Lublin                | [Wieża Trynitarska w Lublinie](https://pl.wikipedia.org/wiki/Wie%C5%BCa_Trynitarska_w_Lublinie)                                                                            | Wikipedia                    | 11.11.2026 |
| Lublin                | [Rynek w Lublinie](https://pl.wikipedia.org/wiki/Rynek_w_Lublinie)                                                                                                         | Wikipedia                    | 11.11.2026 |
| Lublin                | [Trybunał Główny Koronny w Lublinie](https://pl.wikipedia.org/wiki/Trybuna%C5%82_G%C5%82%C3%B3wny_Koronny_w_Lublinie)                                                      | Wikipedia                    | 11.11.2026 |
| Lublin                | [Brama Grodzka w Lublinie](https://pl.wikipedia.org/wiki/Brama_Grodzka_w_Lublinie)                                                                                         | Wikipedia                    | 11.11.2026 |
| Lublin                | [Kaplica Trójcy Świętej w Lublinie](https://pl.wikipedia.org/wiki/Kaplica_Tr%C3%B3jcy_%C5%9Awi%C4%99tej_w_Lublinie)                                                        | Wikipedia                    | 11.11.2026 |
| Lublin                | [Herb Lublina](https://pl.wikipedia.org/wiki/Herb_Lublina)                                                                                                                 | Wikipedia                    | 11.11.2026 |
| Lublin                | [Czarcia Łapa](https://pl.wikipedia.org/wiki/Czarcia_%C5%81apa)                                                                                                            | Wikipedia                    | 11.11.2026 |
| Lublin                | [Old City of Zamość](https://whc.unesco.org/en/list/564/)                                                                                                                  | UNESCO World Heritage Centre | 8.11.2026  |
| Lublin                | [Sitarstwo](https://pl.wikipedia.org/wiki/Sitarstwo)                                                                                                                       | Wikipedia                    | 9.11.2026  |
| Lublin                | [Chełm](https://pl.wikipedia.org/wiki/Che%C5%82m)                                                                                                                          | Wikipedia                    | 11.11.2026 |
| Lublin                | [Puławy](https://pl.wikipedia.org/wiki/Pu%C5%82awy)                                                                                                                        | Wikipedia                    | 10.11.2026 |
| Lublin                | [Włodawa](https://pl.wikipedia.org/wiki/W%C5%82odawa)                                                                                                                      | Wikipedia                    | 10.11.2026 |
| Lublin                | [Żółw błotny](https://pl.wikipedia.org/wiki/%C5%BB%C3%B3%C5%82w_b%C5%82otny)                                                                                               | Wikipedia                    | 10.11.2026 |
