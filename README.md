# Nonya Solutions website

Plain HTML, CSS and JavaScript modules. No build step.

## Run it

JavaScript modules need a web server, so don't open the file directly:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## Where things are

- `*.html`: one file per page. The header and footer are repeated in each, so change them everywhere
- `css/tokens.css`: colours (light and dark), type and spacing
- `css/base.css`, `css/components.css`, `css/sections.css`: styles, general to specific
- `css/motion.css`: animations
- `js/config.js`: contact details shown on the contact page and used by the form
- `js/modules/`: theme toggle, header, work filter, scroll animation and contact form
- `assets/`: images and the Mona Sans font (SIL Open Font License). Files named `wide-*` fill whole sections. Photos are from Pexels: 3541557, 7864533, 442150, 40342988, 4174742, 6684793, 12732211, 34489890, 5935794, 5053850, 7709148, 35442480, 5324974 and 29652326. Files in `assets/logos` are trademarks of their owners

Search setup: each page has its own title, description, canonical link, share tags and structured data (JSON-LD) in its `<head>`. When you change questions and answers or contact details, change the JSON-LD too. Add new pages to `sitemap.xml`. All of it uses https://thenonya.com.

To publish, upload the folder to any static host.
