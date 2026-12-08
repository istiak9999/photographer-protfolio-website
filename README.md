# Elias Vance Photography

A responsive photography portfolio for Elias Vance, built with semantic HTML, modern CSS, and vanilla JavaScript. It includes a cinematic landing page, filterable portfolio gallery, journal reader, equipment page, awards and client reviews, and a project inquiry form.

![Preview of the Elias Vance Photography portfolio](preview.png)

> **Demo content:** Elias Vance and the included copy, gear, awards, reviews, journal entries, and image credits are portfolio examples. Replace them and confirm permission to use every image before publishing the site as your own work.

## Pages and features

### Portfolio (`index.html`)

- Full-height animated hero slideshow with selectable slides
- Desktop and mobile navigation, including a mobile quick-action tab bar
- Filterable Landscape, Portrait, Urban, and Wildlife gallery
- Keyboard-accessible image lightbox with captions and previous/next navigation
- Photo likes and comments stored locally in the browser
- Journal cards with an in-page article reader
- About, awards, client reviews, and contact sections
- Scroll progress, reveal effects, counters, and pointer-responsive visuals
- Reduced-motion support and lazy-loaded portfolio images

### Gear guide (`gear.html`)

- Fourteen-item equipment showcase for cameras, lenses, film, tripods, meters, and bags
- Category filters and field-loadout presets
- Equipment detail drawer with specifications and usage notes
- Analog workflow and equipment philosophy sections

## Built with

- HTML5
- CSS3 with custom properties, responsive layouts, and animations
- Vanilla JavaScript
- Google Fonts (`Cormorant Garamond` and `DM Sans`)
- No framework, package manager, build step, or runtime dependency

## Run locally

Open `index.html` directly in a modern browser, or serve the project folder for the most representative behavior:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000`. You can also use a static-site extension such as Live Server in Visual Studio Code.

The gear page is available at `http://localhost:8000/gear.html`.

## Project structure

```text
.
├── index.html       # Main portfolio page and modal markup
├── gear.html        # Equipment guide and gear detail modal
├── styles.css       # Shared theme, layout, components, and responsive rules
├── script.js        # Portfolio, gallery, journal, navigation, and hero interactions
├── animations.js    # Shared motion and visual effects
├── interactions.js  # Local photo likes and comments
├── gear.js          # Gear filters, presets, and specification drawer
├── preview.png      # README preview image
├── LICENSE          # MIT license
└── assets/
    └── images/      # Hero, portfolio, journal, and equipment images
```

## Customize

### Identity and content

Edit `index.html` and `gear.html` to update the name, page title, descriptions, navigation, biography, locations, awards, reviews, footer, and contact details.

Keep section IDs such as `work`, `about`, `awards`, `reviews`, `journal`, and `contact` consistent with their links if you rename or move sections.

### Gallery

Gallery items are `.work-card` elements in `index.html`. For each item:

1. Set `data-category` to `landscape`, `portrait`, `urban`, or `wildlife`.
2. Update the thumbnail `src`, full-size `data-full` value, `alt` text, title, category, and location.
3. Set the category filter button's `data-filter` value to the same category name.

The script maintains the lightbox counter and navigation from the currently visible cards.

### Hero slideshow

The hero slides are `<img class="hero-slide">` elements inside `.hero-bg` in `index.html`. Add or replace images and keep the matching buttons in `.hero-dots` in the same order.

### Journal

Journal summaries and images are in `index.html`. Full article content is stored in the `articles` object in `script.js`. Each journal link's `data-article` value must match an article object key.

Article body values are rendered as HTML, so use trusted local content only.

### Gear page

Gear cards are in `gear.html`, and the detailed specifications and descriptions live in `GEAR_DATA` in `gear.js`. When adding or renaming a gear item:

- Give the card a matching `data-gear-id` value.
- Add a matching key to `GEAR_DATA`.
- Use an appropriate category and loadout metadata for filtering.
- Update the equipment image, title, role, and specification fields.

### Contact form

The form markup in `index.html` currently points to a placeholder Formspree endpoint:

```text
https://formspree.io/f/your-form-id
```

Replace it with a valid form endpoint or connect it to your own backend. Browser validation does not send a real submission until the endpoint is configured.

### Images and fonts

Place custom images in `assets/images/` and update paths in both HTML and JavaScript. Image filenames are case-sensitive on many servers.

The main stylesheet starts with theme variables in `:root`. The project also includes a `prefers-color-scheme: dark` palette and responsive breakpoints.

Google Fonts require an internet connection. System font fallbacks remain available offline.

## Interaction details

- `script.js` handles navigation, gallery filtering, lightbox behavior, journal reader dialogs, counters, scroll effects, and the hero slideshow.
- `animations.js` provides reveal and shared motion effects.
- `interactions.js` saves photo likes and comments in `localStorage`; this is browser-local and not connected to a database.
- `gear.js` handles gear categories, loadout presets, and the equipment specification drawer.

## Accessibility

The site uses semantic landmarks, a skip link, descriptive alternatives, form labels, keyboard-operable dialogs, focus management, and ARIA state attributes. Preserve these conventions when editing markup, and test changes using keyboard navigation and a screen reader.

## Browser support and troubleshooting

Use a current browser with JavaScript enabled. If an image is missing, verify the path and filename case. If a gallery or journal item does not open, inspect the browser console and confirm that card `data-*` attributes match the values in `script.js`.

## License and image rights

The project source is licensed under the MIT License. See [LICENSE](LICENSE).

Review third-party fonts, photography, and other asset licenses before reuse. Sample images and identity details are not automatically cleared for commercial use.
