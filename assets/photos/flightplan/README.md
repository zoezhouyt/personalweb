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
| `miku-predict.jpg` | The prediction step |
| `miku-map.jpg` | Calibration map shown back to the learner |
| `lse-notes.jpg` | Review notes or a mapping table from the Mukuru work |
| `linksea-before-after.jpg` | One screen before and after the rebuild |
| `ases-bootcamp.jpg` | A team presenting, or a session in London |

Five slots. The alt text already in the page is the description above, so a new
photo needs no code change unless it shows something different from what the
description says.

## Reel photos, already in place

Noetic's two empty plates were replaced on 14 Dec 2026 by a scrolling strip of
six photographs from the Nebius day and the Agent Developer Group London day:

`noetic-nebius-demo.jpg` `noetic-nebius-build.jpg` `noetic-nebius-room.jpg`
`noetic-seedance-talk.jpg` `noetic-seedance-room.jpg` `noetic-seedance-audience.jpg`

These are **not** cropped. Every frame is 400px tall and as wide as its own
proportions make it, which is why the portrait shot sits narrower in the row.
To add one, drop a 400px-tall JPEG here and add it to the `reel` array on the
Noetic entry in `content/experiences.json`, with its width, height and alt text.
