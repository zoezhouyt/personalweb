# Flight plan photos

Two kinds of image live here.

## Logos, already in place

Every entry's 4:3 thumbnail is the organisation's mark, held inside a light card
and contained rather than cropped, so nothing is cut off:

`miku-thumb.png` `lse-thumb.png` `linksea-thumb.png` `noetic-thumb.png`
`bytedance-thumb.png` `ases-thumb.png` `fosun-thumb.png` `wie-thumb.png`

All eight are capped at 360px on the long edge, which is twice their display
size. The card keeps the same light ground in dark mode, because several of
these marks are drawn on white and would otherwise glare.

To swap one, replace the file and keep the name. If a file goes missing the
plate renders as an empty block rather than a broken image.

## Photos still to add

These sit inside a fold and are cropped **16:10**. An empty slot is a plain grey
block: it used to print the filename and the line below inside the box, which was
useful while shooting and read as unfinished scaffolding to everyone else, so the
list now lives here instead. Export around 1200 x 750, JPEG, under ~300KB each.

| File | What goes there |
|---|---|
| `lse-notes.jpg` | Review notes or a mapping table from the Mukuru work |
| `linksea-before-after.jpg` | One screen before and after the rebuild |

Two slots. The alt text already in the page is the description above, so a new
photo needs no code change unless it shows something different from what the
description says.

`ases-bootcamp.jpg` was a third slot, for a session in London. It never had a
file, so it was shipping as a broken image, and the entry now carries a reel
instead. A London bootcamp photograph is still worth having: add it as another
frame in that reel rather than restoring the plate.

## Reel images, already in place

Three entries carry a scrolling strip in place of the plates they used to have.
Every frame in a reel is 400px tall and as wide as its own proportions make it,
which is why a portrait frame sits narrower in the row. To add one, drop a
400px-tall JPEG here and add it to that entry's `reel` array in
`content/experiences.json`, with its width, height and alt text.

**Noetic** — six photographs from the Nebius day and the Agent Developer Group
London day, added 14 Dec 2026, replacing `noetic-teams.jpg` and
`noetic-judging.jpg`:

`noetic-nebius-demo.jpg` `noetic-nebius-build.jpg` `noetic-nebius-room.jpg`
`noetic-seedance-talk.jpg` `noetic-seedance-room.jpg` `noetic-seedance-audience.jpg`

These are not cropped.

**Miku** — six screens pulled from the demo video on mikulearnbyteach.com,
added 14 Dec 2026, replacing `miku-predict.jpg` (the old empty slot, whose name
the new frame reuses) and `miku-map.jpg`:

`miku-what.jpg` `miku-teach.jpg` `miku-brain.jpg`
`miku-predict.jpg` `miku-estimate.jpg` `miku-reflect.jpg`

They follow the loop the site itself describes: what Miku is, teaching with the
brain panel empty, the same lesson once it has filled, the per-question
prediction, the overall out-of-ten estimate, and the results held against those
predictions. The four that sat in a narrow column were cropped to it, so the
interface is as large in the frame as it can be. Re-cut them from a newer demo
by grabbing frames at 2s, 7s, 33s, 50s, 60s and 64s.

**ASES London** — five photographs from the ASES Summit at Stanford, added
15 Dec 2026, replacing the `ases-bootcamp.jpg` plate:

`ases-summit-hall.jpg` `ases-summit-talk.jpg` `ases-summit-table.jpg`
`ases-summit-latenight.jpg` `ases-summit-quad.jpg`

They run as a day does: a session in the hall, a face in the room, work over
laptops in the dining hall, the same table late at night, and the group on the
lawn. Only `ases-summit-talk.jpg` is cropped, to cut the out-of-focus heads
framing the subject; the rest are whole. The late-night frame came from a TIFF,
so the original is far larger than anything here.
