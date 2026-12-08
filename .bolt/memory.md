# Project memory

## Product intent & audience

- French-language website for a home/maison collection brand ("Nuances")
- Collection maison page plus made-to-measure configurators: Stores, Rideaux, Voilages, and now Banquettes (interior + exterior variants)
- Banquettes configurator: 3 item types (Assise ou dossier, Coussin décoratif, Housse seulement), shapes (carré/rond/spécifique/trapèze as inline SVG tiles), foam density slider (35–60 kg/m³, assise only), garnissage (Plume/Flocons de mousse, deco only), passepoil (3 photo tiles), tissu dropdown + tone swatches
- Audience: French-speaking customers browsing home décor/textiles

## Brand personality & voice

- All visible UI text is in French (must be preserved)
- Refined, editorial tone; detail-oriented: precise dimension/value formatting matters

## Visual design & UX direction

- Custom fonts: `MaisonNeue` (primary/headings), `DM_Sans` (secondary)
- CSS tokens: `--warm` warm accent text (~`#7B514A`), `--linen` section background; Sienna `#A0716B` for selected states/accents
- Shared configurator pattern (Stores, Rideaux, Voilages, Banquettes): `bg-[var(--linen)]` section, 2 columns on desktop (photo left hidden on mobile, white card right), rows "<LABEL> :" + value, "Récapitulatif de votre sélection" box, AppointmentModal + Google Apps Script form submission via hidden iframe
- Text buttons: min-h-[40px] px-4, MaisonNeue light 13px; selected = Sienna + white, else white + `#D9CFC4` border; divider `w-px h-7 bg-[#D9CFC4] mx-1.5`; round tone swatches w-8 h-8 with 1.5px ring when selected
- Banquettes: image tiles 96x80 (w-24 h-20 bg-[#EFEAE3]) for shape SVGs (dangerouslySetInnerHTML) and passepoil photos (BASE_URL images); densité slider `accent-[#A0716B]` max-w-[360px] with "Plus souple"/"Plus ferme" labels (MaisonNeue light 11px, text-[var(--warm)]), min-h-[40px]
- Height-stability techniques: invisible placeholder row for housse type (matching densité row); summary min-h-[3.2em] (6.4em mobile)
- Zip note before recap: border-t `#EDE6DE` py-3.5, warm text; "Toutes nos housses sont déhoussables…"
- Navigation: desktop + mobile menus, uppercase links, "Notre collection maison"

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, Lucide React icons (per `.bolt/prompt`); no extra UI/icon packages unless requested
- Editing rules: preserve all French text and unrelated styling/behavior; don't touch other configurators/pages when working on one page
- Configurator lineage: Stores → Rideaux → Voilages → Banquettes (copied from Stores, same layout/classes); page-specific data swapped
- Banquettes variants: `interieur` (photo naunces-189.jpg, target `nuances-banquettes-target`, message "Demande depuis la page Banquettes & coussins", label "Tissu") vs `exterieur` (config-banquette-exterieur.jpg, target `nuances-exterieur-target`, message "…Banquettes d'extérieur", label "Tissu d'extérieur")
- Banquettes defaults: assise/carre/densite 45/plume/passepoil simple/uni/naturel; tones identical to Stores (naturels, pastels, vifs, foncés); summary values joined " · ", density formatted "Densité 45 kg/m³", tissu "Uni, tons naturels"
- Changing type keeps other selections; row visibility varies by type (housse omits garnissage)
- Wired into Banquettes.tsx and BanquettesExterieurSurMesure.tsx via extraContent + RealisationsGrid (indoor/outdoor galleries; interior adds CollectionMaisonPromo after)
- No illustration in other configurators; Banquettes is the first with SVG shape tiles and photo tiles

## Open questions & assumptions

- `MaisonNeue` assumed available via local font files or CSS import (not a package install)
- Form submission on Banquettes pages only fully confirmable once deployed (same Google Apps Script service as other configurators, copied unchanged)
- Exact theme token values beyond `--warm`/`--linen` not confirmed; other pages not fully reviewed