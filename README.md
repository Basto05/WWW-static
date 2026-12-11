# ApexRent – wypożyczalnia samochodów sportowych

Projekt indywidualny z przedmiotu **Techniki WWW**.
Strona wypożyczalni aut sportowych: Toyota GR Supra, Porsche 911 Carrera S, Nissan GT-R, Chevrolet Corvette C8, Audi R8 V10, Ford Mustang GT.

**Autor:** Bastian Can Haltof

## Technologie

HTML5, CSS3 (Flexbox, Grid), Bootstrap 5.3.8 (lokalnie w `css/` i `js/`), JavaScript (komponenty Bootstrapa i krótka walidacja formularza).

## Uruchomienie

Projekt jest statyczny – wystarczy otworzyć `index.html` w przeglądarce. Nie wymaga instalacji ani internetu.

## Strony

| Plik | Zawartość |
|---|---|
| `index.html` | strona główna: hero, wyróżnione auta, „Jak to działa” |
| `flota.html` | lista wszystkich 6 aut |
| `toyota-gr-supra.html`, `porsche-911.html`, `nissan-gt-r.html`, `chevrolet-corvette-c8.html`, `audi-r8.html`, `ford-mustang-gt.html` | szczegóły auta: galeria, dane techniczne, cena |
| `kontakt.html` | formularz rezerwacji (Bootstrap) i modal potwierdzenia |

## Struktura projektu

```
.
├── *.html
├── css/
│   ├── bootstrap.min.css
│   ├── style.css
│   └── fonts/          # Oswald (nagłówki)
├── js/
│   ├── bootstrap.bundle.min.js
│   └── formularz.js    # walidacja formularza i modal
├── img/                # ilustracje aut (przód i bok)
├── mockups/            # mockupy (desktop i mobile)
└── README.md
```

## Mockupy

Wykonane przed implementacją strony, w dwóch wersjach: desktop (1280 px) i mobile (390 px).

| Desktop | Mobile |
|---|---|
| ![Strona główna](mockups/desktop-01-strona-glowna.png) | ![Strona główna](mockups/mobile-01-strona-glowna.png) |
| ![Flota](mockups/desktop-02-flota.png) | ![Flota](mockups/mobile-02-flota.png) |
| ![Szczegóły auta](mockups/desktop-03-szczegoly-auta.png) | ![Szczegóły auta](mockups/mobile-03-szczegoly-auta.png) |
| ![Kontakt](mockups/desktop-04-kontakt.png) | ![Kontakt](mockups/mobile-04-kontakt.png) |
| ![Pop-up](mockups/desktop-05-popup.png) | |

## Wymagania projektu i ich realizacja

### Budowanie strony
- [x] Spójność, pragmatyczność i intuicyjność – wspólny nagłówek, nawigacja, stopka, karty i przyciski na wszystkich stronach; 9 podstron
- [x] Responsywność – media queries dla tabletu (do 1024 px) i telefonu (do 768 px), menu zwijane na telefonie
- [x] Flexbox i Grid – Flexbox: nagłówek, hero, karty, stopka; Grid: siatka kart, kroki, galeria, kontakt, dane techniczne
- [x] Dostępność – opis poniżej

### HTML
- [x] Hierarchiczna struktura nagłówków – jedno `h1` na stronę, dalej `h2`, `h3` bez przeskoków
- [x] Semantyczny HTML – `header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `dl`, `form`

### CSS
- [x] Dziedziczenie i różne selektory – potomka, dziecka, sąsiedztwa, atrybutu, grupowania, pseudoklasy strukturalne
- [x] Zdjęcia i grafiki z atrybutem `alt` – ilustracje aut na kartach i w galeriach
- [x] Spójna paleta kolorów – zmienne CSS: czerń, grafit, czerwony akcent `#e10600`
- [x] Pseudoklasy i płynne przejścia – `:hover`, `:focus-visible`, `transition`, animacja `@keyframes` w hero
- [x] Zróżnicowana stylizacja tekstu – Oswald na nagłówki, Arial na treść; różne wagi, rozmiary, wersaliki, odstępy liter

### Bootstrap
- [x] Formularz kontaktowy – `form-control`, `form-select`, `form-check`, siatka `row`/`col`, walidacja
- [x] Pop-up – modal potwierdzenia wysłania formularza; dodatkowo komponent Collapse (menu na telefonie)

### Dodatkowo
- [x] Pseudoelementy – `::before` i `::after`: podkreślenia w nawigacji, pasek na karcie, numery kroków (licznik CSS), linia pod nagłówkiem, ikona burgera

## Dostępność

- tekst alternatywny (`alt`) dla wszystkich obrazów, różny dla każdego ujęcia
- link „Przejdź do treści” (skip-link) widoczny po naciśnięciu Tab
- `lang="pl"`, unikalny `title` na każdej stronie, landmarki (`header`, `nav`, `main`, `footer`)
- `aria-current="page"` w nawigacji, `aria-label` na nawigacji i przycisku menu (`aria-expanded` obsługuje Bootstrap)
- linki „Szczegóły” mają pełną nazwę dla czytników ekranu (np. „Szczegóły: Audi R8 V10”)
- formularz: każde pole ma `label`, komunikaty błędów są powiązane z polami (`aria-describedby`), atrybuty `autocomplete`
- widoczny fokus przy nawigacji klawiaturą (`:focus-visible`)
- kontrast kolorów min. 4,5:1 (jaśniejszy czerwony `#ff4d45` dla tekstu na ciemnym tle)
- `prefers-reduced-motion` wyłącza animacje dla osób, które tego sobie życzą
- audyt automatyczny axe-core (WCAG 2.1 AA): brak naruszeń na wszystkich stronach

## Grafiki i czcionki

Ilustracje aut to rendery z [Car Image API](https://carimage.dev) (plan Free, użycie niekomercyjne w projekcie zaliczeniowym). To nie są zdjęcia ani materiały producentów. Nazwy marek i modeli należą do ich właścicieli.

Czcionka nagłówków: [Oswald](https://fonts.google.com/specimen/Oswald) (licencja SIL OFL), pliki lokalne w `css/fonts/`. Bootstrap: licencja MIT.

## Uwagi

Strona jest statyczna, więc formularz nie wysyła danych na serwer, po poprawnym wypełnieniu pokazuje tylko okno potwierdzenia. Dane aut (kaucje, skrzynie biegów) i ceny są przykładowe.
