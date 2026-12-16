# Elias Vance Photography

A polished, responsive photography portfolio for a fictional Portland-based photographer. Built with semantic HTML, CSS, and vanilla JavaScript, the site combines cinematic storytelling with practical interactive features: a full-screen hero, filterable portfolio, keyboard-accessible lightbox, journal reader, browser-local engagement data, and an interactive gear guide.

![Elias Vance Photography preview](preview.png)

## Highlights

- Cinematic, auto-advancing hero slideshow with manual controls
- Filterable landscape, portrait, urban, and wildlife portfolio
- Accessible image lightbox with keyboard navigation
- Photo likes and comments saved to browser `localStorage`
- In-page journal reader and responsive mobile navigation
- 14-item equipment catalog with presets and specification drawer
- Scroll progress, reveal animations, counters, and reduced-motion support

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

| Area | Implementation |
| --- | --- |
| Structure | Semantic HTML5 |
| Styling | Modern CSS, custom properties, Grid, Flexbox |
| Behavior | Framework-free JavaScript (ES6+) |
| Typography | Cormorant Garamond and DM Sans from Google Fonts |
| Data | Browser `localStorage`; no database or backend required |
| Tooling | No package manager, build step, or runtime dependency |

## Run locally

### Quick preview

Open `index.html` in a modern browser. Using a local server is recommended for consistent asset loading and browser behavior.

### Python HTTP server

```powershell
cd "d:\projects\web design and web\photographer protfolio website"
python -m http.server 8000
```

Then visit:

- Portfolio: [http://localhost:8000/index.html](http://localhost:8000/index.html)
- Gear guide: [http://localhost:8000/gear.html](http://localhost:8000/gear.html)

You can also use the VS Code **Live Server** extension or serve the folder through any static hosting provider.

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

## Deployment

This is a static website, so it can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a traditional web host. Preserve the repository's relative asset paths and serve `index.html` as the site entry point.

Before deployment:

1. Replace the demo identity and contact details.
2. Confirm rights to every photograph and third-party asset.
3. Replace the placeholder Formspree form endpoint.
4. Test filters, dialogs, navigation, and storage in desktop and mobile browsers.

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
