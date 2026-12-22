---
status: accepted
date: 2026-11-10
---

# The room's objects are doors

`docs/adr/0004` built a room the camera visits, and was explicit that the things in it
were dressing: the pinboard "is not navigation and nothing on it is clickable", and the
reference site's layer of `C use computer · M use CD player` was called "a layer sitting
on top of that structure, not the structure". That was right at the time and it is being
overturned now, on purpose rather than by drift.

Seeing the room furnished changed the answer. A desk with a lamp on it and a stack of
books that say what you read are not neutral: they look like things, and things that look
like things invite being used. The pinboard in particular reads as a blank space waiting
for a job, which is what it was.

So the objects in the room become ways in:

| Object | Leads to | Status |
|---|---|---|
| Shelf | Projects | built |
| Desk | Posts, as a sheet of paper | this ADR |
| Book stack | Favourite books, by kind | planned |
| Pinboard | About, with real photographs | planned |
| Record or player | A song, as an embedded video | planned |

## One source, two renderers

This is the rule that makes the rest safe, and it is not negotiable without undoing
something the site already promises.

`CONTEXT.md` defines the Flat Site as "a peer of the Shelf, not a degraded copy of it".
`docs/adr/0001` says every state is a URL. Together those mean content can be *shown* in
the room but may never *live* only in the room: anything that exists solely inside WebGL
is invisible to a crawler, to a reduced-motion visitor, and to anyone whose machine will
not run it, and at that point the Flat Site has quietly become a fallback.

So every one of the objects above renders content that is already an Astro collection or
page. A Project is a markdown file; the Shelf draws it as a Box, `/work` draws it as a
row, and `/box/{slug}` draws the whole write-up. Posts, books, the About and the song all
follow that shape. The room is a renderer, not a store. Nothing is authored twice: one
content model, two presentations of it.

**Showing is not reading.** The room shows the thing — a Post's title, date and opening
lines on the sheet — and reading the whole of it goes to the page. A long article on a
plane in 3D is worse than a page, and calling that "interactive" would be using the word
to mean "harder".

## The navigation moves the camera

`Work` goes to the Shelf and `Writing` goes to the Desk, as `docs/adr/0004` set out. What
that ADR did not settle is how it coexists with the Flat Site, and the answer was already
in the codebase rather than needing inventing.

`/box/{slug}` is a real page that renders the Flat Site's content and carries the Shelf as
an overlay, booting it with that Box inspected. `/work` and `/writing` now do the same
with a view instead of a slug. The nav keeps real `href`s, so without JavaScript they are
ordinary links to ordinary pages; with the room live, a click moves the camera and pushes
the same URL instead, and a reload lands back where it was. Every view is a URL, which is
what `docs/adr/0001` asked for.

## Consequences

- **The nav does not grow to five items.** `Work`, `Writing` and eventually `About` are
  navigation. The book stack and the song are found by looking at the room, with a quiet
  highlight on whatever is clickable. No key hints and no on-screen list of controls:
  that is the part of the reference site that was explicitly not wanted, and it is still
  not wanted.
- **Every new object needs a view, and views are authored by hand.** `docs/adr/0004`
  warned that if adding a Project ever means authoring a view, the Shelf has stopped
  scaling. That still holds and is unaffected: a Project is a Box on an existing Shelf.
  But an *object* is a view, so the number of objects is bounded by how many composed
  frames are worth maintaining. Five is the ceiling this ADR is comfortable with.
- **The song is an embedded video, not audio.** Playing a commercial recording on the
  site needs a licence for that recording; linking to it or embedding the publisher's own
  player does not. Embedding brings Google's player and its tracking with it, which is
  the cost that was accepted in choosing it.
- **The pinboard is blocked on real photographs.** It cannot be built from nothing, and
  inventing images to fill it would be inventing content.

## Built in pieces

Views and the navigation first, with the sheet of paper on the desk as the only
interactive object, so the camera system and the way an object opens are settled once.
The book stack, the pinboard and the song are then repeats of a proven pattern rather
than three separate inventions. The doorway move stays last, as `docs/adr/0004` has it.

## Addendum, 2026-11-11: the Console

The Console is the third View, and it holds two doors rather than one.

| Object | Leads to | Status |
|---|---|---|
| Shelf | Projects | built |
| Desk | Posts, as a sheet of paper | built |
| Book stack | `/books` | built, as a placeholder list of the four in the stack |
| Record player and Sleeves | `/music`, the Console View | built |
| Board games | `/board-games` | built |
| Pinboard | About, with real photographs | planned, last |
| Laptop | undecided | waiting on what it should show |

- **Sleeves, not one song.** The row is flipped through and any record can be put on.
  Nothing is asked of YouTube until one is, so the tracking this ADR accepted arrives
  only with the first song, and through the no-cookie player.
- **No album art and no box art.** Sleeves and Board games are lettered in the room's
  own hand. A cover belongs to whoever made it; a name does not. (Since relaxed for the
  Board games: see the box art addendum below.)
- **The record turns only while a song is on.** It used to turn always, as dressing. Now
  that it is a door, its turning says something.
- **The Paintings are real paintings.** `docs/adr/0004` kept the Prints abstract because
  inventing what hangs on Evan's wall would be inventing content. He has now said what
  hangs there, so the rule is kept rather than broken.
- **The Bust is dressing.** A fifth View is the ceiling and the Pinboard has the last one.
- The Lamp switching off and the Prairie following the hour are parked in
  `docs/parked-room-ideas.md`.

## Addendum, 2026-11-13: the Bust answers

The Bust stays dressing and still has no View, but clicking it from the Shelf puts one
line of the *Meditations* in the HUD, in the place a focused Box's title would go. The
camera does not move, nothing is pushed to the URL, and picking anything else puts it
away. It does not spend the fifth View, which is still the Pinboard's.

The line follows the one-source rule: it lives in `src/data/meditation.ts`, and the Flat
Site carries it on the 404 page. It is Gregory Hays's wording, so it is credited to him
in both places.

Later the same day the Bust was given a voice. He now says the line aloud (an ElevenLabs
voice, with a little stone-room reverb added offline) and the HUD shows it as a subtitle
that fades a moment after he finishes. Clicking him again stops him. A bust cannot move
its lips, so he brightens in time with the voice instead. The words stay on screen
whenever the sound cannot play, so the line never depends on audio, and the clip is only
fetched on the first click.

## Addendum, 2026-11-13: /books shows real covers

`/books` is now the full list, three books to a topic, each with its real cover and its
title under it. That is a deliberate exception to "no album art and no box art", and it is
scoped: the rule is about the Room, where Sleeves and Board games are lettered in the
Room's own hand, and it still holds there. The Book stack on the Desk stayed lettered until the addendum below.

On a Flat Site page a cover is how a reader recognises a book, and a list of books read
is the ordinary place covers are shown. They come from Open Library (or the publisher
where Open Library had none), resized to 300 wide and kept in `public/assets/books/`, so
a visitor's browser never asks a third party for them. The list lives in
`src/content/room/books.json`.

The same exception now covers `/board-games`: each ranked game shows its box beside it.
The images come from the publishers' own product pages (or Asmodee, their distributor,
where the publisher no longer sells it), trimmed and kept in `public/assets/board-games/`.
The Board games in the Room are still lettered, with no box art.

## Addendum, 2026-11-13: the Room's Board games carry their real box art

Lettered game boxes read as props, and these two are the way in to a page that now shows
every box, so the Room follows the Flat Site. The two boxes in the Console's right bay are
modelled at their real sizes (from `box.size` in `src/content/room/board-games.json`, in
cm) and carry the real art on every face the camera sees: the lid and the long side.
The faces were straightened out of the publishers' photographs and kept in
`public/assets/board-games/room/`. They are drawn live on top of the bake, like the
Book stack's lettering, and tinted by the room's light so they sit in the bay rather than
glow. Sleeves stay lettered: "no album art" still holds for records.

## Addendum, 2026-11-13: the Book stack wears its dust jackets

The board games showed what real art does for the Room, and the Book stack is the way in to
`/books`, which already shows every cover, so the stack follows. Each of the four books now
lies front cover up with its real cover on the board (the same image `/books` uses, from
`public/assets/books/`) and its jacket's colours on the spine and back, lettered head to
foot as English-language spines are. Lying that way, with the head to the left, is how a
real book lies, and it keeps the titles reading left to right.

Each book is shaped to its cover: the printed face is as wide as the cover's proportions in
`src/content/room/books.json` say, so nothing is cropped. That changes the stack's
footprint, so the room and the books' light were baked again. The spines are lettered
rather than photographed: there is no clean source for spine art, and a jacket's spine is
its title and author in the cover's colours, which is what is drawn.

## Addendum, 2026-11-18: the Sleeves wear their album art

The last of "no album art and no box art" goes. The Board games and the Book stack showed
what real art does for the Room, and a lettered Sleeve held up at the Console read as a
placeholder beside them. The Sleeve that is out of the row now shows the album's own cover,
kept at `public/assets/records/{id}.webp`, 768 square, with the ring a record wears into its
sleeve drawn faintly over it.

The covers came from the Cover Art Archive, iTunes and Deezer, whichever had the edition
the record was given colours for. A record without a file, or whose file fails to load,
still gets the lettered card in its `sleeve` and `ink` colours, so adding one to
`records.json` never waits on finding its art. The sleeves baked into the row stay plain
cards: they are edge on and a few pixels wide.

## Addendum, 2026-12-22: the Pinboard holds the Portrait and the Pins

The Pinboard was to be the About, as the fifth View, and waited on photographs. It is
filled without one instead. The Portrait, a painting of Evan, takes the left half. The
right half holds Pins: his other sites, each a picture that opens the site in a new tab,
the only doors in the Room that lead off it.

There is still no View here, so the ceiling of five is not spent. The Pins follow the
one-source rule: they live in `src/content/room/pins.json`, and the Flat Site lists them on
`/work`. The blank sheets are still in the baked model and are hidden in `ShelfModel.tsx`.
The cork behind them is baked dark, so whatever replaces one has to cover it until the
next bake.

## Addendum, 2026-12-22: everything that can be clicked answers the pointer

"A quiet highlight on whatever is clickable" had come out uneven: the Desk lamp did
nothing, the Record player got a pale box drawn round it, and the HUD went on naming the
last Box pointed at while the pointer was on something else. Now every door, and the Bust
and Desk lamp, answers in two ways, both in `src/components/shelf/pointing.ts`.

- **It changes where it stands.** What is drawn live moves: the Sheet tips up, the top
  book lifts, a Sleeve comes out of the row, a Pin comes off the cork. What is baked
  cannot move without leaving its shadow behind, so it brightens. The Desk lamp's bulb
  warms, or dips if it is on.
- **The HUD names it**, for as long as the pointer is there. This is still not a list of
  controls: it says one thing, about the one thing being pointed at. At the Desk and the
  Console the HUD belongs to that View, so there things only move and brighten.

A Box pointed at goes back in when the pointer leaves. A Box picked with a tap or an arrow
key stays out, and only that one gets the "Take it off the shelf" button. Touch has no
pointing, so none of this runs for a finger.
