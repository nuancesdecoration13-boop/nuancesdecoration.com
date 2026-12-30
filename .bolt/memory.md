# Project memory

## Product intent & audience

- French-language website for a home/maison collection brand ("Nuances")
- Collection maison page plus made-to-measure configurators: Stores, Rideaux, Voilages, Banquettes (interior + exterior variants)
- Banquettes configurator: 3 item types (Assise ou dossier, Coussin décoratif, Housse seulement), shapes (carré/rond/spécifique/trapèze as inline SVG tiles), foam density slider (35–60 kg/m³, assise only), garnissage (Plume/Flocons de mousse, deco only), passepoil (3 photo tiles), tissu dropdown + tone swatches
- Blog/conseils section: `/conseils` (Conseils.tsx) and `/conseils/:articleSlug` (Article.tsx) with own components in BlogSections.tsx (incl. shared ProjectBlock)
- Audience: French-speaking customers browsing home décor/textiles

## Brand personality & voice

- All visible UI text is in French (must be preserved)
- Refined, editorial tone; detail-oriented: precise dimension/value formatting matters

## Visual design & UX direction

- Fonts: `MaisonNeue` (primary/text/buttons) and `FreeSerif` (headings), both via @font-face. **DM Sans removed from Conseils/Article/BlogSections**; still referenced elsewhere unless changed
- CSS tokens: `--warm` (~`#7B514A`), `--linen` section background, `--moka` (dark brown for headings/body), `--charcoal` (button hover); Sienna `#A0716B` for accents/selected states/decorative rules/rubriques
- Configurator pages: `bg-[var(--linen)]` section, 2 columns desktop (photo left hidden mobile, white card right), rows "<LABEL> :", "Récapitulatif de votre sélection" box, AppointmentModal + Google Apps Script form via hidden iframe
- Configurator text buttons: min-h-[40px] px-4, MaisonNeue light 13px; selected = Sienna + white, else white + `#D9CFC4` border; divider `w-px h-7 bg-[#D9CFC4] mx-1.5`; round tone swatches w-8 h-8 ring when selected
- Conseils/Article typography system (user-specified, applied): H1 FreeSerif black 44/60px moka leading-[1.05]; section H2 34/40px + Sienna decorative line (like « Nos réalisations »); article-body H2 30px, H3/FAQ questions 22px; card titles FreeSerif black 26px moka; chapô/extraits/intro MaisonNeue light 14px warm leading-[1.9]; article body 16px moka leading-[1.9]; rubriques/breadcrumb MaisonNeue bold 11px uppercase tracking-[2.5px] Sienna; tabs bold 12px uppercase tracking-[2.5px], active moka underlined else warm; "LIRE L'ARTICLE" bold 12px moka underlined Sienna; "Par l'équipe…"/sommaire/légendes light 13px warm
- Buttons (from Rideaux.tsx): plein = MaisonNeue bold 12px tracking-[2.5px] uppercase text-[var(--linen)] bg-[var(--moka)] py-3 px-6 hover:bg-[var(--charcoal)]; contour = same + border-[var(--moka)] text-[var(--moka)] bg-transparent hover:bg-[var(--moka)] hover:text-[var(--linen)]
- Height-stability in Banquettes: invisible placeholder rows; summary min-h-[3.2em] (6.4em mobile); zip note before recap (border-t `#EDE6DE`, warm text)
- Navigation: desktop + mobile menus, uppercase links, "Notre collection maison"

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, Lucide React icons (per `.bolt/prompt`); no extra UI/icon packages unless requested
- Editing rules: preserve all French text and unrelated styling/behavior; never touch other pages/configurators when working on one page; SEO/structure/images off-limits for typography-only edits
- Configurator lineage: Stores → Rideaux → Voilages → Banquettes (copied pattern, page-specific data)
- Banquettes variants: `interieur` (naunces-189.jpg, target `nuances-banquettes-target`) vs `exterieur` (config-banquette-exterieur.jpg, target `nuances-exterieur-target`, label "Tissu d'extérieur"); defaults: assise/carre/densité 45/plume/passepoil simple/uni/naturel; tones same as Stores; summary joined " · ", density "Densité 45 kg/m³"
- Changing Banquettes type keeps other selections; housse omits garnissage row
- Banquettes wired via extraContent + RealisationsGrid (interior adds CollectionMaisonPromo)
- Conseils/Article typography was changed via user-specified exact class list; remaining diffs vs Rideaux were reported and left uncorrected pending user decision (see open questions)

## Open questions & assumptions

- `MaisonNeue` assumed available via local font files/CSS @font-face (not a package install)
- Google Apps Script form submission on Banquettes confirmable only once deployed
- Pending user decision on reported diffs: H1 alignment/line length on Conseils (centered, 64px line vs Rideaux left/120px), missing Sienna surtitre, « À lire aussi » line alignment, ProjectBlock button style (10px, py-4 px-5) untouched, featured-article title as card title (26px) not section H2
- Exact theme token values beyond known vars not confirmed; other pages not fully reviewed