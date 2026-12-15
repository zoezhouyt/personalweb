# The label face

`archivo-latin.woff2` is Archivo, variable, weights 400 to 700, latin subset
only (34KB). Every small uppercase label and every heading on the site is set
in it; the body stays on the system sans and anything that is a *reading*
rather than a label — citation marks, note numbers, clock digits, the email
signature — stays on the mono stack.

It is declared twice, because the home page carries its CSS inline and the case
studies load `assets/work.css`: change one and change the other. To swap the
typeface, change the `--ui` custom property in both places; to swap only the
file, keep the name or update both `@font-face` blocks and the two preload
links in `build.mjs`.

**Cached for a year as immutable** (`vercel.json`). So a replacement file must
be given a *new name*, or readers who have been here before will hold the old
one until the cache expires.

Archivo is licensed under the SIL Open Font License 1.1 — see
`archivo-OFL.txt`, which the licence requires to travel with the font.
Upstream: https://github.com/Omnibus-Type/Archivo
