# Czarcia Łapa: Wyprawa przez Lubelskie

Interaktywna gra przygodowa 3D w przeglądarce. Województwo lubelskie unosi się jako wyspa, a każde z jedenastu miejsc na mapie to krótki poziom oparty na prawdziwej legendzie, zabytku, przyrodzie albo tradycji regionu.

**Zagraj:** https://czarcia-lapa.vercel.app

Gra działa na komputerze i na telefonie, bez instalacji, kont i kluczy API.

## Fabuła

W 1637 roku w lubelskim Trybunale Koronnym diabły miały wydać sprawiedliwszy wyrok niż ludzcy sędziowie i zostawić na stole ślad łapy. W grze diabeł wraca, porywa duszę regionu i ukrywa jej skarby w różnych zakątkach województwa. Przewodnikiem gracza jest Szaro, kozioł z herbu Lublina. Za każde odwiedzone miejsce gracz dostaje pieczęć do Paszportu Lubelskiego, a na końcu staje z diabłem do rozprawy przed Trybunałem.

## Jak grać

1. Zacznij od Zamościa. Po zdobyciu w nim pieczęci otworzą się kolejne miasta.
2. Odwiedzaj Kazimierz Dolny, Puławy, Włodawę, Poleski Park Narodowy, Roztocze, Zwierzyniec, Biłgoraj i Kock w dowolnej kolejności.
3. Po dziewięciu pieczęciach otworzą się Chełm i Lublin. Najpierw Chełm.
4. W Lublinie czeka finałowa rozprawa z diabłem i zakończenie wyprawy.

Każde miejsce ma od dwóch do trzech etapów z różnymi mechanikami: przeciąganie elementów, szukanie latarką, gry zręcznościowe, zagadki i quizy. Steruje się myszką albo dotykiem, a w grach zręcznościowych także spacją i strzałkami. Postęp zapisuje się w przeglądarce, więc można przerwać grę i wrócić później. Przycisk „Jak grać?” w górnym pasku przypomina zasady, a „⚙” otwiera ustawienia głośności muzyki i efektów, jakości grafiki oraz pozwala zacząć od nowa.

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
