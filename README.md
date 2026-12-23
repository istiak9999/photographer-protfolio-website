# Elias Vance Photography

A responsive photography portfolio for a fictional Portland-based photographer. The site uses semantic HTML, modern CSS, and framework-free JavaScript to present editorial work, an in-page journal, browser-local audience interactions, and an interactive equipment guide.

![Elias Vance Photography preview](preview.png)

## Features

- Full-screen, auto-advancing hero with manual image controls
- Filterable landscape, portrait, urban, and wildlife gallery
- Keyboard-accessible lightbox with previous, next, and close controls
- Photo likes and comments stored in browser `localStorage`
- In-page journal articles and a responsive mobile tab bar
- 14-item gear catalog with category filters and field-loadout presets
- Specification drawer, scroll progress, reveal effects, counters, and reduced-motion support

> **Demo content:** Elias Vance, biographies, awards, reviews, journal copy, and equipment data are fictional. Replace demo identity and content and verify permissions for every photograph before publishing.

## Pages

- `index.html` - Portfolio, biography, awards, reviews, journal, and contact sections
- `gear.html` - Camera equipment catalog, presets, filters, and specification details

## Run locally

No installation or build step is required. Open `index.html` directly, or serve the project from a local HTTP server:

```powershell
cd "d:\projects\web design and web\photographer protfolio website"
python -m http.server 8000
```

Then open:

- [Portfolio](http://localhost:8000/index.html)
- [Gear guide](http://localhost:8000/gear.html)

## Project structure

```text
.
├── index.html       Main portfolio and journal page
├── gear.html        Interactive equipment guide
├── styles.css       Shared styles and responsive layouts
├── script.js        Navigation, gallery, lightbox, and journal behavior
├── interactions.js  Local likes and comments
├── animations.js    Reveal effects and motion helpers
├── gear.js          Gear database, filters, presets, and drawer
├── preview.png      README preview image
├── LICENSE
└── assets/
    └── images/      Photography and equipment assets
```

## Technology

- Semantic HTML5
- CSS custom properties, Grid, Flexbox, and view transitions
- Vanilla JavaScript ES6+
- Cormorant Garamond and DM Sans via Google Fonts
- Browser `localStorage`; no database or backend required

## Customize

### Gallery

Edit `.work-card` elements in `index.html`. Keep these values synchronized:

- `data-category` and filter button `data-filter`
- `data-full` and the card thumbnail `src`
- Image `alt`, title, location, and category text

The lightbox derives its navigation from the currently visible gallery cards.

### Hero and journal

Update `.hero-slide` and `.hero-dot` elements together. Keep the image and button order aligned.

Journal summaries live in `index.html`. Full article content is stored in the `articles` object in `script.js`; each `data-article` value must match an article key.

### Gear

Each gear card in `gear.html` uses a `data-gear-id`. Update or add its matching entry in `GEAR_DATA` in `gear.js`, and keep the card's image, title, role, category, and specifications synchronized with that entry.

### Contact form

The form in `index.html` currently uses this placeholder endpoint:

```text
https://formspree.io/f/your-form-id
```

Replace it with a valid form endpoint or connect the form to a backend before deployment.

## Interaction storage

Likes and comments are stored only in the visitor's browser. Clearing site data removes this state. The project does not transmit interactions to a server.

## Deployment

Deploy the folder to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or a static web host. Preserve relative asset paths and use `index.html` as the entry point.

Before publishing:

1. Replace demo identity, biography, awards, reviews, and contact details.
2. Confirm rights and attribution for all photography and assets.
3. Replace the placeholder Formspree endpoint.
4. Test navigation, filters, dialogs, forms, keyboard access, and local storage on desktop and mobile.

## Accessibility

The site includes semantic landmarks, skip navigation, descriptive image text, form labels, keyboard-operable controls, focus handling, and ARIA state attributes. Test keyboard navigation and screen-reader behavior after changing content or markup.

## License

The source code is licensed under the MIT License. See [LICENSE](LICENSE).

Review third-party font, photography, and asset licenses before reuse. Demo identities and sample content do not grant commercial usage rights.
