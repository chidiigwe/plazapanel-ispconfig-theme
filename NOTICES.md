# Third-party notices

Headers in the exported files were inspected on 12-13 December 2026, and
checked against upstream project pages where a file carries no header.
This inventory records evidence; it is not legal advice and the original
PlazaPanel code licence is in LICENSE.
Caveats are recorded plainly in the rows below.

| Component | Files | Evidence | Licence as evidenced |
|---|---|---|---|
| ISPConfig 3 default theme (derived) | template base, ispconfig.js/css/sass, responsive.*, fonts.css, ispconfig icon font, images, favicons, themes/default+dark, select2-bootstrap.css (no header; shipped with the stock theme) | no per-file headers; upstream ISPConfig 3 LICENSE (BSD 3-Clause, "Copyright (c) 2007-2020, Till Brehm, ISPConfig UG" in current upstream copies) | BSD 3-Clause; full text in LICENSE verified byte-for-byte against ispconfig3_install/LICENSE in the 3.3.3p3 tarball on 15 December 2026 |
| Bootstrap 3.3.0 + normalize.css 3.0.2 | bootstrap.min.js/css | in-file: "Copyright 2011-2014 Twitter, Inc. Licensed under MIT"; normalize MIT | MIT |
| Glyphicons Halflings | assets/fonts/glyphicons-halflings-regular.* | no in-file notice; bundled with Bootstrap 3, whose documentation and the Glyphicons site state Halflings in Bootstrap are released under the same licence as Bootstrap | MIT as part of Bootstrap, under that documented arrangement |
| Bootstrap Icons 1.11.3 | bootstrap-icons.min.css + woff/woff2 | in-file: "Copyright 2019-2024 The Bootstrap Authors, Licensed under MIT" | MIT |
| Font Awesome 4.7.0 | font-awesome-4.7.0/ | in-file: "Font: SIL OFL 1.1, CSS: MIT License" | OFL 1.1 / MIT |
| Datetimepicker for Bootstrap | bootstrap-datetimepicker.min.css/js | CSS in-file: Copyright 2012 Stefan Petre, improvements by Andrew Rowls, Apache License v2.0; JS minified with header stripped, upstream smalot/bootstrap-datetimepicker JS carries the same Apache 2.0 header | Apache 2.0 (notice restored here because the minified JS lost its header) |
| Modernizr 2.7.1 custom | modernizr.custom.js/.min.js | unminified in-file: "MIT & BSD"; minified has no header | MIT/BSD |
| Pushy 0.9.1 | pushy.css/.min.css/.min.js | in-file: version, github.com/christophery/pushy, by Christopher Yee, no licence line; upstream repository and npm package @cmyee/pushy state MIT (GitHub detects the repo licence file as "Other"/NOASSERTION, and the 0.9.1-era text was not retrieved) | MIT per upstream project (caveat: exact 0.9.1 copyright line not in hand) |
| Select2 3.5.2 CSS + images | select2.css, select2.png, select2x2.png, select2-spinner.gif | in-file: version line only; the Select2 3.5.2 JS header in ISPConfig's own Select2 update commit (JS not shipped here; ISPConfig supplies its own select2.min.js) reads "Copyright 2014 Igor Vaynberg", Apache License 2.0 / GPL 2.0 dual terms for that era; later Select2 is MIT | Apache 2.0, under its era's Apache 2.0 option, not the later MIT |
| Flags sprite, ajax-loader, arrow, plus | assets/images/ | none in-file; stock ISPConfig theme assets | With the ISPConfig-derived files above |

Removed 13 December 2026: jquery-2.1.0.min.js. Nothing in the theme
referenced it (templates load ISPConfig's own jQuery), so an old,
unused library no longer ships. The stock ISPConfig logo files
(logo.png, logo@2x.png) and their dead CSS/Sass rules were also
removed that day: the PlazaPanel wordmark is text and `#logo.pp-brand`
already set `background: none !important`, so no ISPConfig logo or
trademark image ships.

PlazaPanel original files: the plazapanel-*.css/js files and the theme
changes in templates. Copyright (c) 2026, INCH Communications Inc.,
BSD 3-Clause (see LICENSE).

ISPConfig is a product of its respective owners. This theme is an
independent work and is not endorsed by the ISPConfig project; the
BSD 3-Clause terms forbid using the ISPConfig name or contributors'
names to endorse derived products without prior written permission.
