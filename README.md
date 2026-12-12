# Elias Vance Photography

A responsive, two-page photography portfolio built with semantic HTML, CSS, and vanilla JavaScript. It includes a cinematic homepage, filterable gallery, image lightbox, journal reader, contact form, and an interactive equipment guide.

![Elias Vance Photography preview](preview.png)

> **Demo content:** Elias Vance, the supporting copy, photography, awards, reviews, and gear details are sample portfolio content. Replace them and confirm permission to use every image before publishing.

## Pages

### Portfolio

`index.html` contains:

- Animated full-screen hero slideshow
- Landscape, portrait, urban, and wildlife filters
- Keyboard-accessible gallery lightbox
- Local photo likes and comments
- Journal article reader
- About, awards, reviews, and contact sections
- Responsive desktop and mobile navigation
- Scroll progress, reveal animations, counters, and reduced-motion support

### Gear guide

`gear.html` contains a 14-item equipment catalog covering cameras, lenses, film, tripods, meters, and bags. It includes category filters, field-loadout presets, and a specification drawer.

## Technology

- HTML5
- CSS3 with custom properties and responsive layouts
- Vanilla JavaScript
- Google Fonts: Cormorant Garamond and DM Sans
- No package manager, build step, framework, or server dependency

## Run locally

Open `index.html` in a modern browser, or serve the directory with Python:

```powershell
cd "d:\projects\web design and web\photographer protfolio website"
python -m http.server 8000
```

Visit:

- Portfolio: `http://localhost:8000/index.html`
- Gear guide: `http://localhost:8000/gear.html`

## Project structure

```text
.
├── index.html       Portfolio page
├── gear.html        Equipment guide
├── styles.css       Shared styles and responsive layouts
├── script.js        Portfolio and homepage interactions
├── animations.js    Shared reveal and motion effects
├── interactions.js  Browser-local likes and comments
├── gear.js          Gear filters and detail drawer
├── preview.png      README preview
├── LICENSE          MIT license
└── assets/
    └── images/      Hero, gallery, journal, and gear assets
```

## Customize

### Gallery

Gallery items are `.work-card` elements in `index.html`. Update each card's:

- `data-category` category
- `data-full` full-size image path
- Thumbnail `src` and `alt` text
- Title and location

Filter buttons use matching `data-filter` values. A full card list is also necessary for lightbox navigation to remain accurate.

### Hero and journal

Hero slides are `<img class="hero-slide">` elements in `.hero-bg`. Keep each slide in the same order as its `.hero-dot` button.

Journal summaries are in `index.html`. Article bodies are stored in the `articles` object in `script.js`; each journal link's `data-article` value must match an article key.

### Gear

Each gear card in `gear.html` has a `data-gear-id` value. Add or update the matching entry in `GEAR_DATA` in `gear.js`, then keep the card image, title, category, role, and specifications in sync.

### Contact form

The contact form currently contains a placeholder Formspree endpoint:

```text
https://formspree.io/f/your-form-id
```

Replace it with a valid endpoint or connect the form to a backend before deployment.

## Interaction and storage

- `script.js` handles navigation, filtering, the lightbox, journal reader, counters, and hero slideshow.
- `animations.js` handles reveal and shared visual effects.
- `interactions.js` stores photo likes and comments in `localStorage`. Data remains in the visitor's browser and is not sent to a database.
- `gear.js` handles gear filtering, presets, and the specification drawer.

## Accessibility

The project includes semantic landmarks, skip navigation, descriptive image alternatives, form labels, keyboard-operable controls, focus management, and ARIA state attributes. Test keyboard navigation and screen-reader behavior after content or markup changes.

## Troubleshooting

- Confirm asset paths and filename case if images do not load.
- Keep card and script `data-*` values consistent.
- Enable JavaScript for filters, dialogs, sliders, and local interactions.
- Serve over HTTP for the most consistent browser behavior.

## License

The source code is licensed under the MIT License. See [LICENSE](LICENSE).

Review third-party font, photography, and asset licenses before reuse. Demo identities and images are not automatically cleared for commercial use.
