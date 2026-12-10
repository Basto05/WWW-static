# ApexRent – wypożyczalnia samochodów sportowych

Projekt indywidualny z przedmiotu **Techniki WWW**.
Strona wypożyczalni aut sportowych (Toyota GR Supra, Porsche 911, Nissan GT-R, Chevrolet Corvette C8, Audi R8, Ford Mustang GT).

**Autor:** Bastian Can Haltof

## Technologie

HTML5, CSS3 (Flexbox, Grid), Bootstrap 5.3.8 (lokalnie w `css/` i `js/`), JavaScript (komponenty Bootstrapa i krótka walidacja formularza).

## Struktura projektu

```
.
├── index.html          # strona główna
├── flota.html          # lista aut
├── toyota-gr-supra.html  # szczegóły auta (po jednej stronie na auto)
├── porsche-911.html
├── nissan-gt-r.html
├── chevrolet-corvette-c8.html
├── audi-r8.html
├── ford-mustang-gt.html
├── kontakt.html        # formularz kontaktowy
├── css/
│   ├── bootstrap.min.css
│   ├── style.css
│   └── fonts/          # Oswald (nagłówki)
├── js/
│   ├── bootstrap.bundle.min.js
│   └── formularz.js
├── img/                # zdjęcia i grafiki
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

## Grafiki

Ilustracje aut to rendery z [Car Image API](https://carimage.dev) (plan Free, użycie niekomercyjne w projekcie zaliczeniowym). To nie są zdjęcia ani materiały producentów. Nazwy marek i modeli należą do ich właścicieli.

## Wymagania projektu i status realizacji

### Budowanie strony
- [x] Spójność, pragmatyczność i intuicyjność (min. 2 podstrony: strona główna, flota, szczegóły auta, kontakt)
- [x] Responsywność (desktop / mobile, media queries)
- [x] Flexbox lub Grid w CSS
- [ ] Dostępność (atrybuty `alt`, ARIA, kontrast, nawigacja klawiaturą, skip-link)

### HTML
- [x] Hierarchiczna struktura nagłówków (`h1`, `h2`, `h3`…)
- [x] Semantyczny HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)

### CSS
- [x] Dziedziczenie i różne połączenia selektorów
- [x] Zdjęcia i grafiki w odpowiednich miejscach (z atrybutem `alt`)
- [x] Spójna paleta kolorów (czerń, grafit, czerwony akcent `#e10600`)
- [x] Pseudoklasy (`:hover`, `:focus`) i płynne przejścia (`transition`)
- [x] Zróżnicowana stylizacja tekstu (czcionki, waga, rozmiar)

### Bootstrap
- [x] Formularz kontaktowy
- [x] Pop-up (modal) potwierdzenia wysłania formularza

### Dodatkowo
- [x] Pseudoelementy (`::before`, `::after`)

## Etapy prac

1. [x] Mockupy
2. [x] Struktura repozytorium i szkielet HTML (semantyka, nagłówki, podstrony)
3. [x] Paleta kolorów, typografia, style bazowe
4. [x] Layout (Flexbox / Grid) i nawigacja
5. [x] Zdjęcia, karty aut, `alt`
6. [x] Responsywność
7. [x] Bootstrap: formularz i modal
8. [x] Animacje, `:hover`, `transition`, pseudoelementy
9. [ ] Dostępność i dopracowanie README

## Uruchomienie

Projekt jest statyczny – wystarczy otworzyć `index.html` w przeglądarce.
