---
title: Polityka prywatności
description: >-
  Co zapisuje Rubik A4, z jakimi usługami zewnętrznymi może łączyć się strona i
  jakie masz prawa.
summary: >-
  Bez kont. Google Analytics używa ciasteczek do liczenia odwiedzin. Twoje czasy, postępy, motyw i język zostają w Twojej przeglądarce.
updatedDate: 2026-12-23
i18n:
  source: en
  sourceHash: 5cc7cb683e1ead82
  machine: true
  reviewed: false
  translatedAt: '2026-12-23'
  model: claude-opus-5-6
---

To wzór przygotowany dla małej, niekomercyjnej strony statycznej. Nie jest to porada prawna; jeśli prowadzisz kopię Rubik A4 dla organizacji, poproś prawnika o sprawdzenie.

## Kto prowadzi tę stronę

Rubik A4 to hobbystyczny projekt publikowany na GitHub Pages z repozytorium [cva4com/Rubik](https://github.com/cva4com/Rubik). Nie stoi za nim żadna firma i nie ma bazy użytkowników. Jak się z nami skontaktować — patrz [Kontakt](../../contact/).

## Dane zapisane w Twojej przeglądarce

Strona nie ma kont ani własnego serwera. Wszystko poniżej zapisuje się tylko w Twojej przeglądarce (localStorage i pamięć podręczna service workera). Nic nie jest do nas wysyłane.

| Co                                          | Po co                                        | Klucz                      |
| ------------------------------------------- | -------------------------------------------- | -------------------------- |
| Jasny lub ciemny motyw                      | Zapamiętanie wyboru                          | `rubik-a4:theme`           |
| Język                                       | Otwieranie strony w Twoim języku             | `rubik-a4:locale`          |
| Sesje i czasy stopera                       | Statystyki (ao5, ao12, najlepszy)            | `rubik-a4:timer`           |
| Poradniki i algorytmy oznaczone jako nauczone | Pokazywanie postępów                       | `rubik-a4:learned`         |
| Region sklepu                               | Pokazywanie najpierw sklepów z Twojego regionu | `rubik-a4:shop-region`   |
| Otwarte strony i pliki, Graj i Stoper       | Działanie offline (tryb aplikacji)           | Cache Storage `rubik-a4-*` |

Możesz je usunąć w każdej chwili: na stronie stopera jest przycisk usuwania sesji, a w ustawieniach przeglądarki można wyczyścić wszystkie dane tej strony.

## Usługi zewnętrzne

Niektóre funkcje wczytują treści innych firm. Otrzymują one wtedy Twój adres IP i zwykłe informacje o przeglądarce, a obowiązują ich własne polityki prywatności.

- **Hosting — GitHub Pages (GitHub, Inc.).** Każdą wizytę obsługuje GitHub, który może przechowywać logi techniczne, w tym adresy IP, ze względów bezpieczeństwa.
- **Filmy — YouTube (Google).** Strony Filmy i Strona główna pokazują miniatury z `i.ytimg.com`. Odtwarzacz (tryb rozszerzonej prywatności, `youtube-nocookie.com`) wczytuje się dopiero po naciśnięciu odtwarzania; od tej chwili YouTube może zapisywać dane w Twojej przeglądarce.
- **Komentarze — giscus i GitHub Discussions.** Pole komentarzy na końcu poradnika lub artykułu wczytuje się z `giscus.app`, gdy do niego przewiniesz. Czytanie nie wymaga konta; aby pisać, logujesz się do GitHuba w tym polu.
- **Licznik osób online — Cloudflare Workers.** Gdy licznik jest widoczny w nagłówku, przeglądarka utrzymuje jedno połączenie WebSocket z naszym małym licznikiem działającym w Cloudflare Workers (Cloudflare, Inc.). Liczy on tylko otwarte połączenia i odsyła tę liczbę. Nic nie jest zapisywane i nie są ustawiane żadne pliki cookie ani identyfikatory. Jak przy każdym żądaniu sieciowym Cloudflare widzi twój adres IP, aby obsłużyć połączenie. Połączenie zamyka się po opuszczeniu strony lub po 5 minutach w karcie w tle.
- **Statystyki — Google Analytics (Google).** Każda strona zgłasza odwiedziny do Google Analytics, abyśmy wiedzieli, które strony są czytane. Google otrzymuje Twój adres IP, adres strony i zwykłe informacje o przeglądarce oraz ustawia ciasteczka (patrz niżej). My widzimy tylko zbiorcze raporty.

Rubik A4 nie używa sieci reklamowych ani pikseli śledzących. Czcionki i wszystkie pozostałe skrypty pochodzą z tej strony, a nie z zewnętrznego CDN.

## Sklep i linki afiliacyjne

Linki do produktów otwierają stronę zewnętrznego sklepu. Niektóre mogą zawierać kod afiliacyjny; sklep wie wtedy, że wizyta pochodzi z Rubik A4. To, co robisz na stronie sklepu, podlega jego polityce. Zobacz [Informację o afiliacji](../affiliate/).

## Ciasteczka

Google Analytics ustawia ciasteczka `_ga` i `_ga_*`, przechowywane do 2 lat, aby odróżniać odwiedziny. Możesz je zablokować lub usunąć w ustawieniach przeglądarki; strona działa bez nich tak samo. Pozostałe wymienione usługi zewnętrzne mogą używać ciasteczek lub podobnego zapisu dopiero po tym, jak je uruchomisz (odtworzysz film, zalogujesz się, by komentować).

## Twoje prawa

Ponieważ nie zbieramy danych osobowych po naszej stronie, zwykle nie ma nic, co moglibyśmy Ci pokazać, poprawić lub usunąć — dane wymienione wyżej są na Twoim urządzeniu i to Ty nimi zarządzasz. W zależności od miejsca zamieszkania prawa takie jak RODO (UE/Wielka Brytania), singapurska PDPA czy wietnamska ustawa o ochronie danych osobowych (ustawa nr 91/2025/QH15) wraz z dekretem nr 356/2025/NĐ-CP dają Ci prawa do Twoich danych; w sprawie danych przechowywanych przez GitHub, Google lub sklep zwróć się do tej firmy. Pytania o tę stronę: patrz [Kontakt](../../contact/).

## Dzieci

Strona jest odpowiednia dla każdego wieku i nie prosi o dane osobowe. Komentowanie wymaga konta GitHub, które ma własny minimalny wiek.

## Zmiany

Gdy polityka się zmienia, zmienia się też data u góry strony. Pełna historia jest publiczna w repozytorium.
