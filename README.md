# Portfolio

Moja strona z projektami i doświadczeniem.

**Strona na żywo:** https://igor-urbaniak.github.io/

## Jak zmieniać stronę

Nie musisz znać się na programowaniu. Otwórz ten folder w Claude Code (albo
Codex, Cursor) i napisz po polsku, co chcesz zmienić. Agent przeczyta plik
`AGENTS.md`, w którym jest opisane, jak działa strona i jak ją opublikować.

Przykładowe polecenia:

- „Wpisz moje imię: Jan Kowalski, a mail: jan@example.com.”
- „Dodaj do ZBOŻOWEJ, że sprzedałem 120 paczek w 3 miesiące.”
- „Dodaj nowy projekt: szkolna gazetka, byłem redaktorem w 2025, wydaliśmy 6 numerów.”
- „Dodaj to zdjęcie do projektu ZBOŻOWA” (i przeciągnij zdjęcie do okna).
- „Pokaż mi stronę przed publikacją.”
- „Opublikuj zmiany.”
- „Co jeszcze jest do uzupełnienia?” (agent znajdzie wszystkie TODO).

## Gdzie co jest

- `content.js` to cała treść strony. Możesz go też edytować sam, w zwykłym
  edytorze tekstu. Notatki zaczynające się od `// TODO:` pokazują, czego
  jeszcze brakuje.
- `assets/` to zdjęcia.
- `styles.css` to wygląd (kolory, czcionki).
- `AGENTS.md` to instrukcje dla agentów. `CLAUDE.md` tylko do niego odsyła.

## Podgląd

Kliknij dwa razy `index.html`, otworzy się w przeglądarce.

## Publikacja

Strona jest na GitHub Pages. Repo musi zostać publiczne, inaczej strona przestanie działać. Każda zmiana wypchnięta na gałąź `main` jest na
stronie po około minucie. Wystarczy poprosić agenta: „opublikuj zmiany”.

Strona ma ustawione `noindex`, więc nie pojawia się w Google. Widzi ją każdy,
kto ma link. Gdy będzie gotowa, poproś agenta, żeby to wyłączył.

