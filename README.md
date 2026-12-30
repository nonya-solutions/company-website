# Nonya Solutions website

Plain HTML, CSS and JavaScript modules. No build step.

## Run it

JavaScript modules need a web server, so don't open the file directly:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## Where things are

- `index.html`: all page content
- `css/tokens.css`: colours, type and spacing
- `css/base.css`, `css/components.css`, `css/sections.css`: styles, general to specific
- `js/config.js`: **contact details, fill in before publishing**
- `js/modules/`: header, tabs and contact form
- `assets/`: images and the Mona Sans font (SIL Open Font License)

To publish, upload the folder to any static host.
