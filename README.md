# personalweb

Zoe Zhou's personal site. One self-contained HTML file, no build step, no framework.

## The idea

The site follows the structure and aesthetic of [mikes.cv](https://www.mikes.cv/):
a fixed identity rail at the far left carrying three cities with coordinates and live
local time (coordinates only, with `format-detection` off, so iOS does not turn them
into tappable addresses), one narrow reading column, hairline rules, very small type, and tiny
uppercase mono labels on a near-white ground. An About essay carries its credentials in
margin notes: the citation is a mark in the text and the note appears in the left gutter
beside the line it belongs to. Below 66rem there is no gutter, so the note opens under
the line instead. A Flight plan lists the legs. A sign-off
closes it.

Content is ordered by **date**, newest first, not by location. Earlier drafts used
airport codes as the organising grammar; that is gone. The one deliberate departure
from the reference is the accent, which is Zoe's oxblood rather than its periwinkle.

The audience is graduate admissions readers in learning design and learning
engineering, not recruiters.

## Flight plan

Eight entries in three year groups, newest first.

**2026** Miku, the LSE assistantships, LinkSea, Noetic, ByteDance.
**2025** ASES London, Fosun. **2024** Women in Entrepreneurship.

The year is the structure. A large numeral sits in the left margin, sticky, holding the
middle of the viewport while its entries pass, and turning oxblood while its group is
the one being read. Months are gone; the group year is the only date.

The rail is **one drawn SVG path**, not a stack of straight lines. It runs down each
year, then sweeps across to the next on a long cubic curve, 56px of travel across 128px
of drop, with the control points at 0.62 of the gap so it holds its vertical and then
turns hard through the middle.

Everything rides that path rather than approximating it. The cursor's position comes
from bisecting `getPointAtLength` for the length whose y matches the middle of the
viewport, which gives the exact x on the curve; the dot and the brain are placed there
each frame, so they lean through the bend instead of jumping between rails. Each
entry's dot is placed the same way at its own y. The travelled portion is the same path
drawn again in oxblood, revealed with `stroke-dasharray`, so the fill follows the curve
by construction. The route ahead is dotted and the part already flown is drawn solid
over it. The dots are a near-zero `stroke-dasharray` with round caps, not dashes: an
earlier version used dashes and at hairline contrast the gaps read as the line being
broken rather than as a style.

### What an entry shows

The mark sits above the name, small, rather than in a column beside it. That hands the
whole measure back to the text, so the entries line up with the About essay instead of
starting nine rems past it.

Every mark gets the same 6rem by 2rem box and is fitted inside it, flush left, so every
title in the flight plan begins at the same offset whatever shape its logo is. The files
themselves are keyed, **trimmed to their own ink**, and re-exported at three times the
box. Trimming is what makes them look like a set: the ByteDance file arrived as 360 by
202 of mostly white and came out 111 by 155, and until it was trimmed it drew a third
the size of the others for no reason a reader could see. The whole set is 100KB.

LinkSea is the one weak file. It came in at 138 by 31, which is below the box at any
device pixel ratio above one, so it is slightly soft on a retina screen. It wants a
higher-resolution original; nothing can be done in code.

Three things are then visible without any interaction: the name, the role and dates, and
one sentence. Then come the links, which navigate,
and then the Explore control, which does not: a reader never has to guess whether a
click will move them.

Where an experience has a live site of its own, the name is the link to it, with an
arrow that says it leaves the page. It used to be listed as a separate "Visit" action
underneath, which put two controls doing the same job next to each other.

Explore is a `<summary>`, which browsers expose as a button carrying its own expanded
state, so the fold needs no script and works with none. All the folds share a `name`, so
opening one closes the rest; the handful of browsers without `details[name]` get the
same behaviour from a few lines in `index.html`. A deep link such as
`/#experience-miku` opens that entry on arrival.

The LSE entry is the exception: two disclosures, one per supervisor, sitting under its
one-line description. A single breakdown would have made a reader open both projects to
find either, and the two are separate research with separate aims.

Fosun and Women in Entrepreneurship are single lines with nothing behind them.

## Margin notes

A citation mark travels with the word it belongs to, wrapped together in a `.cite`
span set to `nowrap`. The mark is a `<button>`, which browsers lay out as an atomic
inline-block however it is styled, and a line may break in front of an atomic box
whatever the text around it says: on a phone that stranded the number alone at the
start of a line. A word joiner does not stop it and `display: inline` on a button is
ignored, so the fix is in the markup. The note inside that span needs
`white-space: normal` put back, or it inherits the nowrap and runs off the page.

A citation is a mark in the text and a note in the gutter. **The target is the whole
line, not the mark.** A mark is nine pixels of raised superscript, and making a reader
hunt for it is the opposite of what a footnote is for, so the pointer anywhere on a line
that carries one opens its note. Scrolling such a line under a pointer that has not moved
counts as touching it, which is why the handler listens to `scroll` as well as
`mousemove`.

The line box comes from the rect of the character immediately before the mark, taken with
a one-character `Range`. The mark's own rect is raised and short and is the wrong shape to
test a pointer against. Where two marks share a line, the nearer one in x wins. The work
is thrown onto `requestAnimationFrame`, so a fast drag across the column costs one pass
per frame rather than one per event.

Three things stay as they were. A keyboard focus on a mark opens its note and the
pointer cannot override it, which is what the `activeElement` guard in `check` is for. A
tap only ever opens, never toggles, because a tap fires focus and then click and a toggle
would open and shut the note in the same tap. And below 66rem none of this runs: there is
no gutter, so the note opens under the line, and a note appearing and disappearing as the
pointer drifted would shove the paragraph around.

## The atlas

The brain rides the cursor. It sits immediately right of the travelling dot, at 8rem
square, drawn as hairlines in the body grey with one patch lit in oxblood and named
underneath. It was in the right margin before; putting it on the rail gives it a reason
to be where it is and frees the whole right side for text.

**It maps three categories, not nine jobs.** The first version tagged every entry with
its own brain region, so Miku sat under the anterior prefrontal cortex and ByteDance
under the basal ganglia. That was removed: a region per job asserted a relationship
nothing supports, and it read as a taxonomy when it was only a motif. What replaced it
is coarser and honest about being a grouping.

| Category | Holds | Region | Shown as |
|---|---|---|---|
| Entrepreneurship | Miku, Noetic | Motor cortex | turning a decision into something that moves |
| Research | the LSE assistantships | Prefrontal cortex | weighing how well you know something |
| Work | LinkSea, ByteDance, Fosun | Parietal cortex | holding a structure in mind while you change it |
| Leadership | ASES London, Women in Entrepreneurship | Temporoparietal junction | seeing it from where someone else is standing |

These are **the CV's own headings**, so the two documents sort her work the same way. An
earlier pass used Tech, Psychology and Finance, which agreed with nothing else she sends
out. The list itself stays in date order: the categories group the work without breaking
the chronology, which is the only structural idea the page has.

The category is the content and the anatomy is the picture attached to it. Of the four,
only orbitofrontal cortex and value is a standard association; the rest are metaphors
and the page does not pretend otherwise. **Do not go back to one region per entry.**

The label is printed under the drawing and nowhere else. It was briefly on each entry
too, ahead of the role, and taken off again: the grouping is a way of arranging the
page, not a fact about a job, and spelling it out on every row made it look like one.

The four anchors are chosen to be far apart on the drawing as well as sensible:
prefrontal is anterior and superior, motor superior and central, parietal posterior and
superior, the temporoparietal junction posterior and lateral. The nearest pair sits 45
degrees apart,
mirrored seats included, against a lit patch about 21 degrees wide, so two categories
never light overlapping ground. `build.mjs` prints nothing about this, so if you move an
anchor, check the separation by hand.

`content/experiences.json` holds the table and every entry's `category`. `build.mjs`
writes the table into `index.html` between the `categories` markers and `data-category`
onto each entry, so the drawing and the labels cannot drift apart. An
`IntersectionObserver` watches the entries; whichever is crossing the middle of the
viewport sets the lit patch and eases the camera round to face it.

The lit patch is an angular neighbourhood of the anchor's direction rather than a sphere
around the point, which is what lets an anchor sit below the surface and still light the
cortex above it. Lit is decided per segment, not per fibre: a fibre is a long arc, and
lighting a whole one paints a line clean across the drawing.

The drawing itself is unchanged: a metaball field for the cerebrum and the cerebellum, a
bisection out to the implied surface, and fibres that walk it following the contours of a
gyral noise function. The seed is fixed, so the same brain is drawn every time.

## Colour

One scheme. There is no dark mode and no `prefers-color-scheme` anywhere in the
site: a second palette was two sets of values to keep honest and the warm one
does not have a convincing dark twin.

The family is **plaster, walnut and espresso** — a tonal earth palette with no
greys in it at all. Every value is pulled from the same kind of room: a
lime-plaster wall, a travertine slab, chestnut joinery, a terracotta hearth.
What makes it hold together is that the neutrals are not neutral. The paper is
a warm bone rather than white, the hairlines are stone rather than grey, and
the body text is a dark walnut rather than black, so nothing on the page is
cooler than anything else.

### The five swatches

Everything coloured is built from five values sampled from the reference
photographs, numbered as they were given. Nothing is invented on top of them.

| | Value | What it is | Where it goes |
|---|---|---|---|
| `--s1` | `#1a130d` | near-black espresso | the route's dotted line, its stations, the brain's hairlines |
| `--s2` | `#b7a88b` | warm taupe | the photo reel's scrollbar |
| `--s3` | `#27180e` | dark chocolate | held, unassigned |
| `--s4` | `#352d24` | dark stone brown | the LinkedIn link |
| `--s5` | `#653c22` | chestnut | the margin notes, and the Substack link |

`--s1` is darker than `--ink`, deliberately: the rail and the brain are the one
place on the page allowed to be the heaviest thing in view. What stays
terracotta there is only what moves — the flown stretch of line, the travelling
cursor, the lit patch of cortex — so the section reads as dark with an accent
rather than as an accent on its own.

The margin notes are chestnut against walnut body copy, at the same weight
rather than faded. A note is a second voice, not quieter prose, so it is told
apart by warmth. `--s5` and `--text` are within 1.1:1 of each other in
lightness and differ almost entirely in hue; that is the intent, and it is why
the gutter does not look like a dimmer copy of the column.

The two outside links no longer wear their brands' colours. They are `--s4` and
`--s5`, told apart from each other by warmth.

### The ground

| Token | Value | What it is |
|---|---|---|
| `--paper` | `#faf7f1` | the plaster wall; the page ground |
| `--sunken` | `#eee8dc` | travertine; photo plates and anything recessed |
| `--rule` | `#e4dbc9` | a hairline cut in the same stone |
| `--ink` | `#241c16` | espresso; her name and the headings |
| `--title` | `#3b2f25` | |
| `--text` | `#4c4036` | walnut; dark enough to read at length |
| `--mute` | `#6b5c4d` | second-rank prose, the big year |
| `--faint` | `#736353` | labels and dates |
| `--accent` | `#8a4a32` | the hearth: terracotta, warm where the old red was cold |
| `--rail` / `--atlas` | `--s1` | the route's line and stations, the brain |
| `--note` | `--s5` | the margin notes |
| `--dot-line` / `--dot-fill` | `--s2` | the reel's scrollbar |
| `--linkedin` / `--substack` | `--s4` / `--s5` | the two outside links |

Every text token clears 4.5:1 against the paper, which the ten-pixel labels
need; the lowest on the page is `--faint` at 5.40. Check it after any
change rather than trusting the eye — warm colours of similar lightness look
further apart than they measure.

The tokens live twice: inline in `index.html`, which has to paint in one
request, and in `assets/work.css` for everything under `/work`. Change one,
change the other. The brain canvas reads `--faint` and `--accent` off the
computed style at load, so it follows without being told.

Three `*-thumb-dark.png` files are still in `assets/photos/flightplan` and are
no longer referenced; a `thumbnail.dark` key in `experiences.json` is ignored.

### The ceiling light

`assets/photos/lamp.png` hangs over the masthead: a pendant-lamp product
photograph Zoe supplied, cut off its flat grey studio ground, shortened at the
cords and quantised to 128 colours, which took it from 150 KB to 28 KB with no
banding on the globes.
It is **somebody else's product shot**, so if the site ever needs to be clean on
rights this is the one file to replace.

Two details of the cut-out matter if it is ever redone. The ground was flooded
from the four corners *and* from a seed inside the rectangle the canopy, the two
cords and the lamp body enclose, because no corner reaches in there and that
rectangle would otherwise have shipped as an opaque grey panel. And the pixels
behind the alpha were painted the paper colour rather than left grey, so the
soft edge the downscale makes blends into the plaster instead of fringing it
with grey; change `--paper` and a faint cream halo appears.

It is a child of `body`, **not** of `.page`, and that is the whole of why it
lands in the middle of the window. Inside the column it was centred on the
measure, which the 15rem rail and the 22.5rem note gutter push a long way right
of the centre of the page -- at 1440px that was 760 against a true centre of
720, and the gap widens as the window does. Put it back in `.page` and it drifts
right again.

At `max-width: 16rem` it is 88px tall, ending just above About in the rail.

**The drop was shortened in the file, not by scaling the fixture.** 220 rows
were cut out of the cords and the two halves spliced back together at y=80,
which is inside the band where the only opaque pixels are the two cords, at a
constant x and a constant colour -- so the join is invisible and the globes keep
the size they had while the whole thing takes 88px of height instead of 162.
Scaling the image down instead would have reached the same height with globes
barely 30px across. If it is ever redone from the original, cut the band, do not
resize; and re-quantise afterwards, because splicing returns an RGBA image and
saving that straight took the file from 30 KB back up to 77.

It is decorative, `aria-hidden`, and `pointer-events: none`. A small script
writes its opacity straight from `window.scrollY` over the distance to the
lamp's own bottom edge, so it reaches nothing exactly as its last pixel clears
the top of the window. That distance is `offsetTop + offsetHeight`, not the
height alone: below 66rem the rail is in flow above the lamp, so it starts
around 134px down and needs the longer run. The opacity is written rather than
transitioned on purpose: a transition chases the scroll a frame or two behind
the finger, which reads as lag rather than as a fade.

## Widths

Three layouts, and the reading column is 34em in all of them.

| Viewport | Rail | Gutter | Flight plan furniture |
|---|---|---|---|
| under 66rem | above the text | none | hidden |
| 66rem to 80rem | fixed, left | none | hidden |
| 80rem and up | fixed, left | 22.5rem | curved rail, brain, sticky year |

**The gutter and the fixed rail used to arrive together at 66rem, and that was a
bug.** Opening the 22.5rem gutter on a 1060px window left 332px for the text,
down from 544px at 1056px: the column got narrower as the window got wider, at
exactly the width an iPad in landscape or a browser at 125% zoom lands on. The
gutter now waits for 80rem, which is where it and the 34em measure both fit, and
`.page` is 59rem rather than 56rem so that at 80rem the measure comes out at 544px
on the nose. The column is the same width at 768px and at 1920px.

All three must move together. The rail sits in the gutter, the margin notes are
positioned inside it, and `.tl` pulls itself out of it with a negative margin, so
a breakpoint changed in one place and not the others puts the timeline off the
left edge of the screen.

Checked at 320, 375, 390, 414, 430, 768, 1024, 1152, 1280, 1440 and 1920: no
horizontal overflow on the home page, the work index, a case study or the 404.

## The rail, and the drawer it becomes

Above 66rem the rail is the fixed sidebar it has always been and nothing below
applies. Below it, the name, four links and three ways to reach her were three
dense rows of small caps across the top of a phone before the page had said
anything, so they move into a panel behind a button at the top left and the top
of the phone is left to the lamp and her name.

The same `<aside id="rail">` is both; only its CSS changes. Two extra elements
exist for the narrow case, `.menu-btn` and `.scrim`, and both are `display:
none` above 66rem, so the wide layout is byte-for-byte what it was.

Three things in here are easy to get wrong, and all three were wrong first:

**The panel is hidden with `visibility`, not with `transform` alone.** A drawer
parked off-screen by transform is still in the tab order, so a keyboard walks
into a panel nobody can see.

**That `visibility` is switched with a delay, never eased.** `transition:
visibility 0s linear 0.3s` closing, `0s linear 0s` opening. Easing a discrete
property holds it at `hidden` for part of the way in, and the script moves focus
into the panel on the same tick it opens it — so the focus call lands in a
subtree still computing as hidden and is silently dropped.

**Opening reads `rail.offsetHeight` before focusing.** Same class of problem one
layer down: the class that makes the panel visible was set a statement earlier,
and `focus()` is a no-op inside a `visibility: hidden` subtree. The read flushes
layout so the new visibility is committed first.

Closing returns focus to wherever the drawer was opened from, falling back to
the button — `body.focus()` is a no-op, so a drawer opened by tapping would
otherwise leave focus on a link inside a panel that has just slid away. Escape,
the scrim and any link inside all close it; `.page` goes `inert` while it is
open; widening the window past 66rem closes it, or the body would stay locked
under a scrim with no button left to dismiss it.

## The three chapters

About, The route so far and Elsewhere are set 6rem apart below 66rem and 8.5rem
apart above it, and each opens with a hairline **above** its label rather than
under it. Over a heading a rule underlines; above one it divides, so the page
reads as three chapters instead of as one column with headings in it.

The selector is `.page > section`, and the child combinator is load-bearing: the
year groups inside the route are `<section>` elements too, and they keep the
plain 4rem step. Widen the selector to `section` and every year would open a
chapter of its own.

**The first one is an exception** (`.page > section:first-of-type`, 3.5rem /
4.5rem). About has no chapter above it to be divided from -- only the masthead,
which is the page's header. At the full step that gap stopped reading as a
division and started reading as a hole: 136px of blank between her photograph
and the word About, on top of 72px already between the lamp and the photograph,
which put her first sentence 656px down a 900px screen.

The top of the page is one thing -- a light, a face, her first sentence -- and
opens gently instead. Measured at 1440: 60px lamp to masthead, 72px masthead to
the About rule, 41px rule to the first word, first word at 580. On a phone,
32px and 57px. The 136px step is left to do its real job between the three
chapters.

## Writing rules

The copy follows Zoe's own rules, which are not optional:

- UK spelling. **No em dashes anywhere**, including CSS comments.
- At most two "not X, but Y" or "rather than" contrasts in the whole page.
- At most two paragraphs ending on an aphorism. End the others on a fact.
- No staged openers, no reflexive lists of three, no stock phrases.
- Precise numbers over adjectives. Vary sentence length.
- **Never invent a fact, number, outcome or quote.** Anything unverified stays off
  the page rather than going on as a guess.

## Files

```
content/experiences.json          the flight plan, in one place
content/case-studies/*.json       one file per /work page
build.mjs                         reads those, writes the pages. node build.mjs
index.html                        the site. Its flight plan is generated
work/index.html                   generated index of the case studies
work/<slug>/index.html            generated case studies
assets/work.css                   shared by every /work page
sitemap.xml                       generated, indexable routes only
robots.txt, 404.html              hand-written
vercel.json                       headers, clean URLs, the /case redirects
prototypes/, archive/             earlier versions, not part of the live site
.nojekyll                         serve files as-is, no Jekyll
```

`content/` and `build.mjs` are in `.vercelignore`: the pages they produce are committed
and served, the sources are for editing.

### Dates

Every entry carries a `dates` string taken from the CV, not a bare year, so a reader can
tell ten weeks from a year. The two LSE assistantships ran at different times and each
sub-fold carries its own.

Each entry also carries a `span`, printed above the sticky year as the entry crosses the
middle of the viewport: "Since March" while something is still running, "March to May"
once it has finished, and the bare start month for the two that run across a year
boundary. A single month was tried first and could not say whether a thing was still
going on.

Within a year, **ongoing work comes first**, newest start first, then finished work the
same way. That is an editorial order, not a strict chronology: Noetic, Miku and the
assistantships are what Zoe is doing now and they lead 2026, with ByteDance and LinkSea
under them. It is why the span label says "since" rather than giving a position on a
descending scale.

### The masthead

Her portrait opens the page, in a column of its own beside the name, the credential line
and the one sentence. It is 10rem wide against the 8rem the marks below it get, because
this is the header rather than another row. The crop is 4:5, taken from a 2:3 original
with the face set a little above centre, and it is also the `og:image`, so a link to the
site previews as a person.

The role line is three `<span>`s, one to a line: the degree, then Noetic, then
Miku. They are hand-written here rather than read from `experiences.json`, so
if a title changes there, change it here too -- the page would not otherwise
disagree with itself out loud.

`height: auto` on `.masthead .me` is load-bearing. The `height` attribute on an `<img>`
is a presentational hint, a specified height beats `aspect-ratio`, and without it the
crop renders 160 by 600 instead of 160 by 200.

### Contact

Three ways to reach her, in a block of their own under the rail's navigation, behind a
hairline: **Book a call** (Calendly), **Email** (a plain `mailto`) and **LinkedIn**. It
replaces the Contact item that used to sit in the navigation, because the three links fit
in the space the word was taking up, and a reader looking for a way to get in touch
should not have to click to find one.

The footer keeps its own copy of the three, plus Noetic and Miku, and its Email is still
the copy-to-clipboard button rather than a `mailto`. Every `/work` page footer carries
the Calendly link too.

### The end block

The three clocks used to sit at the top of the rail, above the navigation, in the best
corner of the page. They are now at the foot, where a reader who wants to propose an hour
can see what time it is for her, next to the link that books one. `data-home` on the `.clocks` list names the zone she is
in: that city moves to the top of the list, takes the accent, and drives the big stamp.
Change that one attribute when she moves.

## Local preview

```
python3 -m http.server 4321 --directory .
```

Then open http://localhost:4321. Append `?v=2` to bypass the browser cache after an edit.


## Content and the build

The site is still static HTML with no framework and no deploy-time build. Vercel serves
these files as they are. The one addition is a generator that is run by hand and whose
output is committed:

```
node build.mjs
```

It reads `content/experiences.json` and `content/case-studies/*.json` and writes the
flight plan into `index.html` between the `<!-- flight-plan:start -->` markers, a page
for every case study under `work/`, and `sitemap.xml`. It prints the open content TODOs
when it finishes. It has no dependencies and `node_modules` does not exist here.

**Edit the JSON, not the generated HTML.** A change made in `index.html` between the
markers is lost on the next build. Section bodies are authored HTML: paragraphs split on
a blank line and inline markup passes through.

A case-study section renders only if its `body` has text, so an unwritten section is
absent rather than showing a placeholder. `editorTodo` is for the author and is never
sent to a visitor. A page with any TODO left carries one short "still being written"
line instead. `status: "draft"` keeps a page out of the sitemap and adds `noindex`;
`in-progress` and `published` are indexable. That is why LinkSea and the ASES bootcamp
are currently unlisted and Miku and Nebius are not.

The pages used to live at `/case/miku` and `/case/nebius`. Those two URLs now 308 to
`/work/...` from `vercel.json`, so nothing that was ever linked breaks.

## Photo plates

Two sets, both safe to ship before the photos arrive.

The sign-off ends on four 4:5 plates fed from `assets/photos/`. A plate with no
file renders as an empty block, not a broken image. The captions that sat under
them were cut on 9 December 2026; git has them, and they described competitive
dance, earlier training, curation and four languages.

**Until the four photos exist, this section is a line and four empty rectangles.**
Hiding `.strip` would leave the farewell on its own and read as deliberate.

Every flight plan entry carries a 4:3 thumbnail, and a fold may hold one or two
16:10 photos behind it, all from `assets/photos/flightplan/`. The thumbnails are the
organisations' logos, contained rather than cropped, sitting on the page with no plate
and no border. The white grounds were cut out of the PNGs themselves by flooding in
from the edges, which keeps white that belongs to the mark, such as the letters inside
the LSE square. Two marks are solid colour to the edge, LSE and Noetic, and are meant
to look like blocks.

**A mark drawn in black ink disappears on the dark page.** Three of them were: LinkSea,
the word under the TikTok note, and the LSESU wordmark. Each now has a `-dark.png`
companion served from a `<picture>` on `prefers-color-scheme`, made by lightening only
the low-saturation ink and leaving every coloured pixel alone, so TikTok keeps its note
and LinkSea keeps its swoosh. A plate behind them would have been the easy answer and
the wrong one. The 16:10 slots are still empty, and an empty one is a plain block. It used to
print the filename it wanted and a line about what belonged there; that was useful
while shooting and read as scaffolding to anybody else, so the list moved into
`assets/photos/flightplan/README.md`. Both folders have a README naming every file.

The fallback is the same in both cases: `index.html` listens for the image's
`error` event and marks the plate, which hides the broken `img` and leaves the
placeholder showing. With JavaScript off a missing photo shows its alt text
instead, which is the same description the placeholder prints.

## Why not React or three.js

Asked and considered, November 2026. The page is one file of about 45KB with no
build step. three.js is roughly 170KB gzipped and React about 45KB plus a
toolchain; the content security policy in `vercel.json` is `script-src 'self'`,
so a CDN would mean loosening it; and a client-rendered page is a blank screen
when the script fails. The brain is a Canvas 2D hairline drawing on purpose, to
match the rules and hairlines everything else is built from.
