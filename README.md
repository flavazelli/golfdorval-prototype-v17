# Golf Dorval — prototype v17

## View the prototype
Extract the entire ZIP, keeping all folders together. Open `index.html` in a modern browser; it opens the English homepage. Use the FR/EN link to switch between the corresponding page in each language. No internet connection is needed to view the pages or local imagery; external links, contact actions and booking fallback require internet access. For serving on localhost, run `python3 -m http.server 8080` from this directory and visit http://localhost:8080.

This is a static, client-review HTML prototype, not an installable WordPress theme, live booking system or launched site.

## Information architecture

- Golf
  - The course
  - Rates & green fees
  - Reservation information
  - Programs: Dorval Select Club & residents (one page), Junior Golf Camp
- Activities
  - Driving range & putting green
  - Mini-golf with an inquiry form for groups of 20 or more
  - Golf lessons
  - Pro shop
  - Restaurant & terrace
  - Winter trails
- Groups & events
  - Tournaments
  - Gentilly Hall and event inquiry (one page)
- News & updates (archive and single posts)
- Visit (hours, contact and directions, parking, and FAQ on one page)

Each dropdown item has a dedicated English and French page. The language link in the main navigation switches between the two versions. Booking links in the page content open a demo booking dialog. The rates page includes Golf Dorval’s archived 2026 green fees, equipment rentals and range prices. The archive uses sample historic posts to demonstrate a dynamic editorial workflow.

## Design refinement — V17

V17 retains Plus Jakarta Sans, the family verified in Golden Eagle Golf Club’s publicly loaded stylesheet, and removes the separate hero text box. A daylight photograph of the second fairway replaces the darker previous hero. A directional contrast scrim protects the direct, light-weight headline and leaves the scenic side brighter; on mobile the upper photo remains visible and the text sits over its darker lower portion. Golf Dorval retains its own colors, title case, imagery, copy, navigation and layouts. Both orientations of full-column photography are now demonstrated: Play the course has its image on the left (44/56), while Gentilly Hall has its image on the right (56/44). Both sections are full width, with equal-height, edge-to-edge media columns and zero gap; mobile stacks the image above the copy. The palette and typography are a proposed creative direction, not a verified official brand standard.

| Design token | Value | Role |
| --- | --- | --- |
| Pine | #0D4736 | Headings, dark sections, utility actions |
| Deep pine | #102F26 | Footer, utility bar, high contrast text |
| Fairway | #176B49 | Standard buttons and links |
| Sunlight | #F1BC63 | Tee time and hall booking CTA, used sparingly |
| Light sunlight | #F5D994 | Visit information band |
| Slate stone | #E7ECEF | Cool neutral alternate sections and panels |
| Silver slate | #D6E0E5 | Secondary action hover |
| Ink | #20332C | Body text |
| Muted | #485D65 | Supporting text |
| Divider | #D2DCE0 | Subtle functional borders |
| White | #FFFFFF | Main background |

Typography: Plus Jakarta Sans Light (300) for the hero headline, Regular (400) for page and section headings and body text, Medium (500) for content headings, and Semibold (600) for buttons and navigation. A single locally bundled variable WOFF covers weights 200–800; SIL Open Font License and French accented glyphs are included. The font was sourced from Google Fonts, not copied from Golden Eagle’s site assets.

Design tokens: 5px action/input corners, 8px photo corners, 10px feature surfaces (slightly reduced on mobile); desktop section padding scales between 56–96px, mobile around 49px; maximum content container 1320px. Preserve the existing mobile stacking and anchor navigation. Avoid making every section a card; use open layouts, color bands, photo crops, and spacing to group content.

For WordPress/Suede, reproduce the palette and type scale in Global Styles; set the bundled Plus Jakarta Sans variable font as the global font, with hero weight 300, section heading weight 400, and body/control weights 400/600. Set primary buttons to Fairway + white, and booking actions to Sunlight + deep pine. Set the Group block vertical spacing and image/button border-radius values to match the tokens. Use native Cover, Group, Columns, Image, Buttons, Query Loop blocks and the previously described mega-menu implementation. Add the supplied hall-card stylesheet for the edge-to-edge venue pattern and the optional wordpress/button-interactions.css for button focus/hover transitions. Set standard Gutenberg button hover colors in the selected theme, and add the class on-dark to dark Cover or Group blocks where golden focus rings are preferred. All transitions are CSS-only, 160ms with no zoom/bounce/scroll motion, and respect prefers-reduced-motion; high-contrast forced-colors focus styling is included.

Measured color contrast for key pairs: white on Fairway 6.49:1, white on Pine 10.65:1, deep pine on Sunlight 8.32:1, muted body text on Slate stone 5.82:1, dark pine focus ring on Slate stone 8.95:1, golden focus ring on Pine 6.14:1. These measurements are limited to specified color pairs and do not constitute full accessibility certification.

The homepage and Groups & events page feature the same Gentilly Hall split pattern. The left copy column is dark pine and the right stretchable media column is filled edge-to-edge by an object-fit: cover photograph. The homepage card sits outside the constrained content container (full bleed); the interior page card occupies the main content column. On mobile and narrow interior layouts, the image and copy stack. Actions wrap. The dedicated Gentilly Hall page has its own booking action and reception booking inquiry section. All booking buttons target the inquiry anchor, not the tee-time dialog. Actual venue booking is subject to staff confirmation.

### Ready-to-edit WordPress starter patterns

The `wordpress/` folder includes Gutenberg block markup in English and French, plus a small scoped stylesheet. These are editor starter files, not a theme or plugin.

1. Upload the approved venue photo in the WordPress Media Library (the prototype shows assets/dorval3.jpg).
2. Open the corresponding `gentilly-hall-en.html` or `gentilly-hall-fr.html` source in a text editor and replace `REPLACE_WITH_MEDIA_LIBRARY_IMAGE_URL` with the actual Media Library URL. Adjust both link destinations to the actual WordPress page permalinks.
3. Paste the entire block markup into a draft page's Code editor, then return to the Visual editor. Use Full width alignment on the homepage and regular content width for the events page. The pattern already contains 56/44 Columns with zero block gap; the right media Column contains a stretch-to-fill image. Verify the theme permits full-width alignment outside a constrained Group.
4. Add the scoped rules from `hall-card.css` to the site's Additional CSS or child-theme stylesheet. Use the existing Suede global styles for button colors, fonts and layout spacing; no custom JavaScript is required.
5. Select the outer Columns block and save it as a pattern. Use a synced pattern within each language if edits should propagate to both the homepage and Groups & events page. Keep the translated patterns separate. On the Gentilly Hall page, set the inquiry section's HTML anchor to `inquire` and insert the approved form plugin.
6. Preview the draft on desktop and mobile before publication. The starter block markup was not tested inside a live WordPress installation.

The homepage also adopts three distinct, WordPress-friendly visual refinements:
- A full-bleed daylight photograph with direct text overlay and a directional dark contrast scrim (desktop: darker behind left-aligned copy; mobile: darker behind lower copy). Use a native Cover Block set to Full width, a transparent content Group aligned to the site grid, zero outer margin, and no outer border radius. Add the supplied wordpress/daylight-hero.css with the indicated Cover and content Group classes to match the responsive scrim. Avoid unrelated visual effects.
- A full-width course feature with the entire left media column filled and the slate copy column to the right. Use 44/56 Columns, an Image block, and a Group with a small three-column fact row. Paste the supplied play-the-course-en.html or play-the-course-fr.html starter into the editor, replace the Media Library URL with the approved course photo (hole7.jpg) and set the links, then add course-card.css. Both split patterns use the same fill-and-crop approach. On narrow screens the complete image stacks above the copy.
- An asymmetric activities layout with 60/40 photo columns and a separate row of links; use normal Columns + a Group of links. News stays a Query Loop style editorial section. The original header/menu architecture and remaining content pages are retained.

### Two-column mega menu in Suede

A standard Gutenberg Navigation block supports nested submenu items, but does not provide the prototype's two-column panel as a stock visual layout. Max Mega Menu supports block-theme insertion and grid-based submenu layouts; register a menu location, make two columns with the plugin's Grid Layout editor, add Play and Programs headings/links, and insert its navigation block in the Suede Header template part. Alternatively, a custom child-theme/block implementation offers more control but adds maintenance. Use separate translated menus and test the selected multilingual plugin for language switching, keyboard interaction, mobile accordion behavior and Chronogolf CTA integration. The HTML prototype's custom JS is a demonstration, not required if using a production mega-menu plugin.

Official references:
- https://www.megamenu.com/documentation/block/
- https://www.megamenu.com/documentation/mega-menus/
- https://wordpress.org/documentation/article/navigation-block/
- https://briangardner.com/suede/docs/

The reference Golden Eagle website uses a photo-led main section and prominent editorial news; V11 borrows those approaches without copying its interface or assets.

## WordPress / Suede implementation

Use Suede as the starting theme; translate these layouts into its block editor and Site Editor rather than uploading the HTML as a theme.

| Prototype | Recommended WordPress implementation |
| --- | --- |
| Header | Site-wide header template part; utility bar, Site Logo, Navigation block or custom accessible menu, language switcher, booking modal trigger |
| Homepage | Static front page template with image/text hero, task links, latest news Query Loop (three recent posts), asymmetric image/text groups, program links and visit band |
| Content pages | Shared page template with breadcrumb, page intro, optional photo and sticky desktop local section navigation; section anchors set in Gutenberg Advanced settings |
| Reservation/rates | Reusable booking options, table, FAQ and contact patterns |
| News archive | Posts archive template, latest-first Query Loop, category filters and pagination if needed |
| News detail | Single Post template; category, date, featured image and post content |
| Event inquiry | Form block/plugin with server-side validation, spam controls, confirmed delivery and appropriate privacy/consent text |
| Footer | Global template part with contact and navigation columns |

Build reusable patterns from the split feature, gallery, contact panel, program list, rate table, FAQ, and visit band. The visual system is in style.css: pine/fairway greens, slate stone neutrals and sunlight accents, white, Plus Jakarta Sans headings and text, restrained rounded corners and measured spacing. The local script demonstrates dropdowns, responsive menu, booking modal, category filtering and a mailto form. Use a child theme or custom plugin for code that is not supported natively; don't edit upstream theme files directly.

For production, replace the demo booking dialog with the club's configured Chronogolf WordPress widget (or official embed), using its supported modal trigger. The current fallback links to Golf Dorval's Chronogolf club page; it does not fabricate live availability. Configure bilingual content and translated navigation with a WordPress multilingual solution, e.g. WPML or Polylang. Confirm the site's cookie-consent, privacy, analytics, backups, caching and security setup separately before launch.

## Content and asset verification

Content from the original site was recovered from archived Golf Dorval WordPress pages and a saved copy of the original driving range page. Historic prices and program dates retain their season labels. The July 2026 booking notice informs the resident booking instructions. Green fees, 2027 program dates, restaurant hours, reception room capacity, operational policies and contact details require owner sign-off before launch. Historical mini-golf and junior camp rates are labeled 2026 reference information only. The news items are historical examples, not current announcements. The event and mini-golf group forms open a prepared email in the visitor’s email client. The French copy is a prototype translation and should be copyedited by the client.

The photos are local copies of real Golf Dorval or instructor imagery found in public sources; no generic golf stock images are used. The asset selection is for customer presentation. Obtain the client's original full-resolution media and confirm reuse permission before public deployment. The logo is a public copy of the club's logo; replace with the original brand file if available. The labels do not claim that a particular hall photo is specifically the Gentilly Hall.

### Image credits and source references

- `original-driving-range.jpg`, `original-range-practice.jpg` and `original-range-bays.jpg`: original Golf Dorval driving range gallery from a September 2025 local save of the club’s site.
- `original-mini-golf.jpg` and `original-restobar.webp`: original venue photos preserved in the local WordPress media library.
- `parcours.jpg`: [Golf Dorval’s archived photo of the 18th hole](https://web.archive.org/web/20261007013253/http://www.golfdorval.com/wordpress/wp-content/uploads/2016/02/photo18epetite2-1.jpg).
- `original-winter-trails.jpg`: [Golf Dorval’s archived winter photo](https://web.archive.org/web/20241228155414/http://www.golfdorval.com/wordpress/wp-content/uploads/2017/12/IMG_0368.jpg).
- Legacy content also includes the club’s [2026 rates](https://web.archive.org/web/20260207010437/http://www.golfdorval.com/wordpress/en/rates-2026/), [reception halls](https://web.archive.org/web/20170927133815/http://www.golfdorval.com/wordpress/fr/salle-de-reception/), and [July 2026 resident booking procedure](https://web.archive.org/web/20260807112854/http://www.golfdorval.com/wordpress/fr/nouvelle-procedure-pour-la-reservation-de-departs/).

- `course-main.jpg`, `hole9.jpg`, `hole7.jpg`, `hole2.jpg`: Golf Dorval / L. Cayla, as credited by Sortir au Québec. Files from https://sortirauquebec.com/en/images/640x0/listing/43238eb7-ae9b-11f0-acbf-a8a159884adc/ (20251114-31544dac17-01206h.jpg, 20260622-9489ca425f-9e-trous.jpg, 20260622-242cb9af68-7e-trous.jpg, 20260622-8ecaa10dbe-2e-trous.jpg).
- `mini1.jpg`, `mini2.jpg`, `mini3.jpg`, `mini4.jpg`, `terrace.jpg`, `mini6.jpg`: credited to the official Golf Dorval website by Mini Golf Planet. Files at https://minigolfplanet.com/wp-content/uploads/2026/10/golf-dorval-mini-putt-photo-1-768x576.jpg (numbered 1–6; photo 5 is terrace).
- `dorval1.jpg` to `dorval6.jpg`: Golf Dorval venue imagery from SloNomad’s listing (entrance, clubhouse, halls, pro shop and golf course). Source gallery base https://storage.googleapis.com/assets.slonomad.app/places/6a21aee25b30d0ddd90ccf4e/gallery/ with filenames:
  - 73a1eea1-b903-4557-ae51-e334a8a5fae2.jpg
  - b921adbe-67b3-48a6-bfad-6dd175a92fcc.jpg
  - 04f298dc-506d-4f94-a9a2-c8f77c6e7055.jpg
  - f1233a02-8385-4e72-a479-9d4cbf9e1a63.jpg
  - 9cb4d2e1-753f-4676-b65d-d75ca3c6f0aa.jpg
  - 8d56840c-ed3d-4ba6-9001-c9af0aed1abd.jpg
- `junior1.jpg`, `junior2.jpg`: Bruce Eaves Golf Lessons, https://www.bruceeavesgolflessons.com/templates/yootheme/cache/c7/Jr-c7a5cbad.jpeg and https://www.bruceeavesgolflessons.com/templates/yootheme/cache/f5/IMG_3766-f5b3fcee.jpeg.
- `bruce-eaves.jpg`: the [instructor portrait used by Bruce Eaves Golf Lessons](https://www.bruceeavesgolflessons.com/templates/yootheme/cache/e8/2024-05-19_Bruce_Eaves-3534-e8ec4512.jpeg).
- `logo.png`: Golf Dorval logo via https://findgolfcourses.ca/course-logos/full/golf-dorval.png.
- Plus Jakarta Sans Open Font License included with assets. Verified reference stylesheet: https://www.golfgoldeneagle.com/_astro/Layout.4NDtsL4D.css (served by https://www.golfgoldeneagle.com/ on December 16, 2026), with --font-sans:var(--font-jakarta) and Plus Jakarta Sans fallback. Official licensed font source: https://github.com/google/fonts/tree/main/ofl/plusjakartasans.

Additional public information: City of Dorval's sports facilities and September 2025 preliminary agreement announcement, Golf Canada, Chronogolf, Bruce Eaves Golf Lessons, and Mini Golf Planet's 2026 information.

## Validation

Static checks cover local links, redirects, anchor targets and image files. Chrome checks cover the bilingual navigation, mobile layout, and prototype mini-golf form validation.
