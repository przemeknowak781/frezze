# Frezze — Atelier Frezowanych Paneli Ściennych

## Czym jest Frezze

Frezze to luksusowe atelier frezowanych paneli ściennych z amerykańskiego orzecha
(noce canaletto), inspirowane włoską szkołą detalu architektonicznego z lat 60.–70.
(Scarpa, Olivetti, Albini). Marka jest **cicha** — powierzchnia mówi pierwsza,
typografia ustępuje materiałowi. Siedziba: Warszawa · Mediolan. Rok: MMXXVI.

## Filary

| # | Filar | Sens |
|---|------|------|
| I | Precyzja | Mikrometryczna kontrola toru frezu. Rysunek nie zna przypadku. |
| II | Cisza | Powierzchnia mówi pierwsza. Typografia ustępuje materiałowi. |
| III | Rytm | Owalny moduł (Stadion) wraca jako bullet, dzielnik, znak. |
| IV | Włochy '70 | Detal architektoniczny, mosiądz na orzechu, proporcja zamiast ornamentu. |

## Tożsamość — szybkie odniesienia

- **Wordmark:** FREZZE — Marcellus 400, all caps, tracking `0.42em`.
- **Znak:** *Stadion* — pionowy owal, R = ½ szerokości. Jedyny znak graficzny marki.
- **Kolory** (patrz `brand-shared.jsx`):
  - Drewno: `#291810` Noce (korpus) · `#160d09` Noce Profondo · `#4a2a1a` Noce Caldo · `#070504` Onice (rowek)
  - Kamień: `#f2ece0` Calce · `#e8dfca` Calce Cool · `#d6c4a0` Travertino · `#f7f2e6` Parchment
  - Akcent: `#a37f30` Ottone · `#caa45a` Ottone Soft · `#e8c074` Ottone Chiaro · `#6a1f1a` Sangue
  - Proporcja: 60% drewno · 30% kamień · 8% onice · 2% mosiądz.
- **Typografia:**
  - Display / architektoniczna: **Marcellus** (Roman caps, tracking 0.04–0.42em)
  - Editorial: **Cormorant Garamond** (Italic 300, Roman 400)
  - UI caps: **Tenor Sans** (0.32–0.55em)
  - Tech: **JetBrains Mono** (9–11 px, etykiety, kody SKU)
- **Włoski / polski:** etykiety sekcyjne po włosku (§ Materia, § Composizione,
  § Modulo); body i nagłówki po polsku. Roman numeral + rok jako edition mark:
  `MMXXVI · Vol. I`.

## Kolekcje (ekosystem)

Siedem rodzin paneli, każda zbudowana wokół jednego gestu frezu:

1. **STADIO** — sygnaturowy owal. Filary, eklipsa, miniatura, kompozycja.
2. **ONDA** — pionowa fala. Wertykalne łuki nadają wysokość.
3. **MARE** — fala japońska (Kanagawa) — narracyjny, figuralny zestaw.
4. **ARCATA** — łuki, kolumnada, łuska — odniesienie do bazyliki.
5. **FOGLIA** — kropla, lotos — organika sprowadzona do linii.
6. **CONCAVO** — wstęga stadionów wijąca się w łuk wklęsły.
7. **GEOMETRIA** — diament, eklipsa, plaster miodu, splot — czysty rytm.

Każda kolekcja ma własną podstronę z dossier (rytm, głębokość frezu, R, SKU,
wymiary, oleje) i galerią paneli + zastosowań wnętrzarskich.

## Struktura katalogów

```
/                          repo root
  CLAUDE.md                ten plik
  index.html               homepage
  collezioni.html          spis kolekcji
  atelier.html             o atelier
  processo.html            proces produkcji
  contatto.html            kontakt
  collezioni/
    stadio.html
    onda.html
    mare.html
    arcata.html
    foglia.html
    concavo.html
    geometria.html
  css/frezze.css           wspólne tokeny, typografia, layout
  assets/
    collections/           labeled, hi-res panele i wnętrza
      stadio/  onda/  mare/  arcata/  foglia/  concavo/  geometria/  interni/
    interior-*.jpg         istniejące rendery wnętrz (loft, atrium, etc.)
    panel-*.jpg            istniejące close-upy panelowe
  brand-*.jsx              referencyjne artboardy brandbooka (NIE używać w produkcji)
  Frezze Brand.html        zewnętrzny harness do podglądu .jsx artboardów
  Unlabeled assets/        ORYGINAŁY — zostawione nienaruszone (źródło prawdy)
  uploads/                 surowe wgrania, ignoruj
```

## Konwencje pisania kodu

- **Strona** = jeden statyczny plik HTML + `css/frezze.css` + opcjonalny inline
  `<style>` na specyficzny layout. Brak buildu, brak frameworka.
- **Typografia z Google Fonts** — Marcellus, Cormorant Garamond, Tenor Sans,
  JetBrains Mono. Załadowane raz w `<head>`.
- **Tokeny CSS** w `css/frezze.css` jako `--fz-*` (mirroruje stałe z `brand-shared.jsx`).
- **Obrazy** — zawsze `loading="lazy"` poza heroem; każdy panel ma `alt` po polsku
  z nazwą kolekcji i wariantu.
- **Język UI:** polski. Włoskie tylko etykiety sekcyjne i nazwy kolekcji.
- **Hairline:** `0.5px` (lub `1px` przy retinie zachowuje walor). Brass = `#a37f30`,
  używany sparingly jako pojedyncza inkrustacja.
- **Brak emoji, brak ikon ozdobnych.** Stadion jako bullet, kropka, dzielnik.
- **Nie nadpisuj `Unlabeled assets/`** — to źródło. Pracuj na kopiach w
  `assets/collections/`.

## Tone & copy

- Mów **rzadziej i wolniej**. Krótkie zdania.
- Wymiary i materiały podaj jak na muzealnej kartce: `1200 × 2400 × 18 mm`,
  `Noce Canaletto · Olej Mat 5°`, `Frez R12 · 1.6 mm`.
- Nigdy hasła reklamowe w stylu „Odkryj!". Cytaty Scarpy są dozwolone:
  *„Detal jest sztuką współistnienia."*
