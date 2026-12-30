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
- `js/config.js`: **contact details, fill in before publishing**
- `js/modules/`: theme toggle, header, work filter, scroll animation and contact form
- `assets/`: images and the Mona Sans font (SIL Open Font License). Files named `wide-*` fill whole sections. Photos are from Pexels: 3541557, 7864533, 442150, 39808538, 40342988, 4174742, 6684793, 4226270, 12732211, 34489890, 5935794, 5053850 and 7709148. Files in `assets/logos` are trademarks of their owners

To publish, upload the folder to any static host.
