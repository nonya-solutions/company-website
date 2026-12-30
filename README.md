# Nonya Solutions website

Plain HTML, CSS and JavaScript modules. No build step.

## Run it

JavaScript modules need a web server, so don't open the file directly:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## Where things are

- `index.html`: all page content
- `css/tokens.css`: colours (light and dark), type and spacing
- `css/base.css`, `css/components.css`, `css/sections.css`: styles, general to specific
- `css/motion.css`: animations
- `js/config.js`: **contact details, fill in before publishing**
- `js/modules/`: theme toggle, header, work filter, scroll animation and contact form
- `assets/`: images and the Mona Sans font (SIL Open Font License). `work-*`, `service-*` and `about.webp` are from Pexels: photos 8837545, 442150, 5504455, 6963098, 9301248, 38246354, 5380664 and 7993903

To publish, upload the folder to any static host.
