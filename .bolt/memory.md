# Project memory

## Product intent & audience

- French-language website for a home/maison collection brand
- Product collection page (`Collection maison`) with plaid/home textile items
- Configurators for made-to-measure products: Stores (window blinds) and Rideaux (curtains, `RideauxConfigurator.tsx` on the Rideaux page), both with appointment booking ("Prendre rendez-vous") modal
- Audience: French-speaking customers browsing home décor/textiles

## Brand personality & voice

- All visible UI text is in French (must be preserved)
- Refined, editorial tone; not generic/cookie-cutter
- Detail-oriented: precise dimension formatting matters

## Visual design & UX direction

- Custom fonts: `MaisonNeue` (primary/headings), `DM_Sans` (secondary)
- CSS tokens: `--warm` warm accent text (~`#7B514A`), `--linen` section background
- Product card layout: image + name + size/sub line (`NNNxNN cm`, lowercase `x`)
- Configurator pattern (Stores & Rideaux share it): `bg-[var(--linen)]` section, 2 columns on desktop (photo left, white card right), photo hidden on mobile; rows "<LABEL> :" + value; "Récapitulatif de votre sélection" box; 3-column line "Conseils à domicile | Prise de mesures | Confection et pose"; AppointmentModal + Google Apps Script form submission via hidden iframe target
- Interactive controls: text buttons (min-h-[40px] px-4, MaisonNeue light 13px; selected = Sienna `#A0716B` + white, else white + `#D9CFC4` border), thin divider `w-px h-7 bg-[#D9CFC4] mx-1.5`, round colour swatches (w-8 h-8, ring 1.5px `#A0716B` when selected), `<select>` dropdowns (min-w-[200px]) with chevron
- Rideaux configurator rows: Tringlerie (Rail/Tringle + support-specific colours), Tête de rideau (dropdown; incompatible heads disabled, labelled "{name} · sur {support} uniquement"), Tissu (dropdown + 4 tone swatches), Tombé au sol (3 text buttons); values joined with " · " in summary
- Navigation: desktop + mobile menus; links uppercase; menu label "Notre collection maison"

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, Lucide React icons (per `.bolt/prompt`); no extra UI/icon packages unless requested
- Production-quality, non-cookie-cutter designs expected
- Editing rules: preserve all existing French text and unrelated styling/behavior; don't touch StoresConfigurator.tsx, Stores page, hero, "Nos réalisations" gallery, or other pages when working on Rideaux
- Rideaux configurator adapted from Stores one (copied structure, removed store-specific logic); form target name `nuances-rideaux-target`, message header "Demande depuis la page Rideaux"; photo `pose-installation.jpg` via `import.meta.env.BASE_URL`
- No illustration in configurators: only text buttons, dropdowns, colour swatches

## Open questions & assumptions

- `MaisonNeue` assumed available via local font files or CSS import (not a package install)
- Styling patterns inferred from collection/configurator pages may apply site-wide; other pages not fully reviewed
- Exact theme token values beyond `--warm`/`--linen` not confirmed