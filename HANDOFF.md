# Midnight Express 2027

This repository is the static website. Serve its root with `python3 -m http.server 49763 --bind 127.0.0.1`. Open http://127.0.0.1:49763/ in a WebGL 2 browser. In development, append `?export&w=960`, wait for `window.__ready`, then use `window.frame(seconds)` or `window.captureFrame(seconds)`. Normal mode exercises the real controls and audio.

## Starting point

The checkpoint before the shoreline changes is 0a75c4c. The local tag is checkpoint/before-magic-0a75c4c. Baseline Chrome ran the three stops, opened all seven prints in a custom order, continued by swipe and button and replayed after the fireworks. A local Git bundle, 26 route frames and interaction screenshots are outside this repository.

## Current task

Move only the Gold Bar call to the warm outfall, remove the ornamental hut, and add winter homes along the approach and departure. Use the reference photographs for design only. Exclude local originals, test logs and private paths from commits. The wider character work was deferred.

Keep route positions and camera keys in src/route.js. src/winter.js lays track by arc length. src/town.js makes the plant tanks and galleries. src/city.js projects the mapped footprints and streets. src/river.js owns the outfall. src/paper.js drives the lens, folding, lights and snow. src/main.js drives the interactive state, including pause, seek and replay. Never replace the station prints, gifts or controls during this work.

## Shoreline checkpoint

The second marker now targets x 442 at 81 seconds on the existing 164-second travel clock. Its previous 94-second position was at the far end of the tank tour. Calls are at 36, 81 and 147 seconds. The control bar derives these from the route. The train still traverses the tanks after opening the Gold Bar cards, then takes the original bridge. The two east gallery ends allow turning clearance. The small ornamental facade is gone. The water bed now follows the approach and departure. Tested the shoreline in Chrome before adding houses. Next, build lighting and check the full sequence.

## Residential lighting checkpoint

The two Gold Bar approaches now use 28 front gardens and 39 hillside homes, including replacements for the five simple cottages near the bridge. These are miniature scenic additions inspired by the winter photos. They do not represent surveyed addresses. Existing mapped buildings, streets, stations, the bridge, prints and gifts stay in their own modules. The two terminal cottages stay in town.js.

Maintain the lots, measured valley setbacks, template sharing, independent window lighting, garlands and 14 low fence sections in src/neighbourhood.js. The shared valley profile is also used by winter.js. Leave the outfall, the pyramids and the bridge clear. The only new binary is the transparent four-cell lemo-animi holiday light prop sheet src/yard-lights.webp. Its figures are fixed garden illuminations.

Inspect the decorated lanes with frame() at passTimeForX(267), passTimeForX(352), passTimeForX(529) and passTimeForX(583). Import passTimeForX from src/route.js. Check frame(81) for the train above the railing. Use the normal interactive page to check the second marker, banner, gift, both river photos, swipe to resume and the downstream bridge. Retain the unnamed finale and replay.

## All-route winter landscape

Checkpoint before the dragon journey is 1e20d95. The Git tag is checkpoint/before-dragon-1e20d95. The previous Gold Bar parking, seven prints, gifts, engine, ticket and timing are the baseline. The earlier figure deferral now covers only material outside the new request.

The new lanterns.js builds instanced residential districts, scalloped eaves, dormers, taller chimneys and coloured paper hills. The houses are festive scenery. src/city.js still reads the same footprints. Check the route near the opening lettering, the dome, the pyramids, both river crossings, the treatment plant and the terminus. The next pass places a sleeping pink plush on the dome, the blue plush in flight, and the eight supplied miniature species. Do not commit phone screenshots or the zip.

## Butterdome • Heart Dragon
The reference-based pink Heart Dragon sleeps, wakes, yawns and curls up on the existing dome. The eight transparent lemo-animi replacement poses, internal glow, plume and 36 folding butterflies follow travel seconds, including after a seek. Two butterflies briefly catch the roof. The local easing around 13 s changes neither stop times nor track geometry. Checked twelve actual Chromium frames from 9.7 to 17 s. This is a layered puppet on an existing roof, not a free-orbit character mesh. Next up are the flight to Gold Bar and the eight supplied Pikmin species.

## Page turn

src/pageturn.js is the only place that decides when anything stands up. Within FAR units of the rail, every building, home, tree and lamp is a flat print until the nose of the train reaches it, rises once on its crease and stays up. Nothing folds down in view. Beyond FAR the skyline always stands. The times come from the real rail and the real camera, sampled once at load, so do not pass x offsets to fold(). standing() is a pure function of travel seconds. Pause, seek and replay need no extra state.

A mapped building that would cover the train waits until the train is clear. If it never is, it stays a snowy plan. If a later bend would bring it in front of the train, it lies down while it is out of the picture. src/paper.js keeps the list of pieces, culls by the camera frustum instead of by x, and settles the order of overlapping cards on the first frame. The Heart Dragon is mounted on the hinge of the Butterdome and rises with it.

## Gold Bar, restored

The plant from the first edition stands behind the outfall again: four solids tanks, brick service buildings, three blue towers, the pipe rack and open basins (plant() in src/town.js). The stop looks down on the wide water, with the banner in the centre. The outfall, mallards and reeds had been hidden by a culling error in the page turn. settle() in src/paper.js now updates every district before measuring it. Keep that line.

Landmarks and mapped buildings in a station's picture are all up by the time the train stops (stage in src/pageturn.js). No enchanted house may appear at a stop, at the terminus, around Gold Bar, or over a landmark. Recheck this whenever src/magic/lots.js changes.

## Opening leg and postcards

No enchanted house may enter the picture before the train leaves the University stop. On the second leg they appear one by one and thicken toward Gold Bar. The postcards fill the picture (spreads in src/postcards.js, hundredths of the stage width) and one press on "Click to continue" moves on. The control bar is hidden while the cards are out. The prints in photos/prints were exported again at up to 1600 px, with the same crops.

## Three presents

src/gift.js opens each present in its own way: the bow lets go by itself, or is stuck and pulled tight by two lights, or its ribbon leaps off in an arc. extra holds the added seconds, launchAt(i), openTime(i), liftAt(i) and untieAt(i) give the cues for src/main.js and the sounds.

## Landmarks, bridge, valley (31 December, second half)

Times: legs end at 36, 98.3, 141.3 and 158.3 s. There is no page turn. The old picture-based magic houses, the owl, the salamander and the unicorn are out (copies in `../happynewyear-2027-parked/`).

- `src/landmarks/`: 117 pieces. Massing from the City's 3D Buildings (`models.js`), cladding and signs in `skins.js` checked against photographs, positions in `lots.js`. The North Campus sign stands beside the first station. `figures.js` holds the campus figures. The black posts carry the building names as on campus. Lots must never cross one another: the placement script once missed two long footprints crossing like a plus sign.
- Old Scona (`scona`) follows a colour snapshot of the school in winter: dark little dome, stone name panel, snowy spruces, a beetle at the kerb. It sits at x 523.6 beside Whyte Avenue's other buildings. `pine()` keeps its lawn open and `view()` tips the camera down while it passes.
- `src/arena.js`: Rogers Place forecourt. The lynx is taller than the arena on purpose. One chant lasts 1.5 s; the letter cards, the jaw, the arms and `chant()` in `sound.js` share it. `view()` looks ahead of the dragon between x 376 and 455 so that he is not hidden.
- `src/goldbar.js`: what stands behind the service buildings at Gold Bar (covers, digesters, gas holders) and the Strathcona Refinery next door with its red and white stack and steam. No open grids.
- `src/crossing.js`: the river, the High Level Bridge and Walterdale Bridge. The train pauses in mid-river from 53.4 to 59.5 s for `overRiver()`: two giant shells, then "2027" written in sparks, then the dragon (`flight.call`). Nothing else is fired there.
- `src/ride.js`: the line of the big ride between stops 2 and 3, walked out like a steel looping coaster: lift, crest, drop, vertical loop, climbing banked turn, hill with a full roll, dive, helix, brakes. Every point carries its own "up"; `poseAt()` gives it, `paceOf()` the speed (chain, a breath at the top, gravity). `clearOf()` keeps trees off it.
- `src/coaster.js`: rails, spine, ties, chain, catwalk and columns. Columns step aside for the line itself and for the camera. `rideViews` in `route.js` is the camera.
- `src/express.js` turns the cars by that "up" on the ride; the far side of the train is a mirrored copy of the near side.
- `src/sweets.js`: the present houses in the valley. They are to be replaced by the buildings in the owner's own picture library (23 pictures), next step, waiting for the owner. Clear radius inside the helix (centre 679, -56) is about 4.5.
- Sound: `keepAlive()` in `sound.js` takes the device back after the system suspended it or closed the context; before that, replay stayed silent for good. `waiting()` plays the boiler, the toots and the pistons while the invitation is written. A browser that blocks sound before the first touch stays silent until then.
- `src/firework.js`, `src/shows.js`: every firework, after fx-firework.

Waiting: the ticket picture for the link preview comes from the owner; then add og:image, og:title and og:description. Nothing here is committed yet.

## Islands, short flight, last station (31 December, noon)
This section overrides anything above it. The animated ticket for link previews (`share/`, og tags in `index.html`) is the owner's own: keep it.
- Route: `cut=105` in `src/route.js` took the road between the hockey crowd and Old Scona out; `closer` holds both cuts. `durations=[36,44,37,17]`. The line is flat everywhere (`streetRide`); the old coaster is parked in `../happynewyear-2027-parked/coaster`, its curves are still in `src/ride.js`.
- One river only, the North Saskatchewan, under the High Level Bridge. There is no second channel on the north bank. Muttart stands on the University side, as in life.
- Dragon: flies in from beyond the left edge (`way` in `src/carrier.js`), leaves up to the right (`away`).
- Museum with one large dinosaur (`src/landmarks/fossils.js`), built after the owner's reference photo, every bone joined. No mammoth.
- Floating islands only between Gold Bar and Queen Mary Park: `src/magic/plan.js` (data), `isles.js` (shapes, house placing), `quarter.js` (rising, folding), `falls.js` (water, dust, lanterns, fireflies). Four falls in all. Ordinary houses stay on the ground.
- Last station: `terminal.js`. Red brick, pale stone, green iron, one clock tower with one round clock (`clock.js`), a glass vault over the train. Only the glass is a rainbow; the owner turned down a rainbow building and a flower clock (parked in `../happynewyear-2027-parked/station-rainbow`). Edmonton time is UTC-6 all year since 2026, written down on purpose, old browser tables are an hour off.
- Fireworks are drawn on `overlay` after the lens (`veilUniforms`, `BEHIND` keep them behind whatever is nearer); in the scene the haze greys them. `display()` in `newyear.js` serves the river and the ending. After the golden 2027 the sky keeps bursting until the dragon lifts the train.
- Cards that would never stand in the picture are not shown (`up` is Infinity, `pageturn.js`); whatever is in view at a station is up before the train stops.
- Ending: `src/newyear.js`. Display follows fx-firework, words follow hero-particle-text-formation, drawn on `overlay` after the lens, colour #ffda88 like the opening line, in the middle, in front of the station.
- Sound: `sounds/oilers.mp3` (the owner's own recording, kept low, `crowd`) rises and falls round Rogers Place; `sounds/whistle.mp3` at the start and twice on the way; `sounds/mallards.mp3` (seamless loop 6.49 s) rises and falls with the outfall (`stream`).
- Coloured hills: `meadows()` in `src/winter.js`, from the start to the edge of the campus and below downtown. None on the river slopes or in front of the dinosaur.
- Christmas trees: on the campus instead of hills, and on open ground all along the later stretches, `src/xmas.js` (`grove`), 2.6 to 21 units tall, with lights, candy canes, gingerbread people, stockings, balls, bows, presents.
- Credits page opens only from the small link after the end, in a new tab.

## Loading, full window, calm camera (31 December, afternoon)
- Loading is mostly computing, not size. The card's own first frame is on the page at once: `first.webp` (2.4:1) and, for upright screens, `first-tall.webp` (780 by 1900). Export both again when the opening changes (`?export&w=780&h=1900`, `frame(-9)`, the `#world` canvas). `index.html` lists every module as `modulepreload`: add new ones.
- `await rest()` between the building steps; `compile()` prepares materials in parallel; `warm()` in `paper.js` then hands every sheet of the whole journey to the graphics card before the first picture comes to life. While the invitation is being written the page does nothing else: what is needed later is fetched afterwards (`errands` in `main.js`). Phones print the cards at 0.7 and draw at most 2 points per pixel. Pictures are webp at quality 60 to 75: keep new ones that small. Never call `new AudioContext` before `enumerateDevices()` has answered (`device` in `sound.js`): it can hold the page for seconds.
- `three/*.js` are the r187 files without comments and indentation, nothing else changed. The viewer loads `photos/view/*.webp`; the originals stay in `photos/`.
- The picture fills the window: `picture`, `shape()` in `paper.js`. `#stage` stays the 4:3 middle for writing and cards. `pageturn.js` counts everything out to `WIDEST` as in the picture. Test wide windows with `?export&w=..&h=..`.
- Camera: `follow()` is the composed path, `view()` the steadied one (`steady.js`). The owner got motion sick from the old one: do not follow the bends again.
- Rogers Place, crowd and lynx stand before the bridge, the Muttart pyramids in their old place. About 300 fans and the seven letters run after the train onto the bridge and stay until the dragon comes (`chase` in `arena.js`, all from the train's position). Crowd sound: loud at the arena, a murmur from before the bridge.
- `lamps.js`: eight small street lamps, six big ones (snowmen, presents, snow globe, candle, bells, ornament), twelve poses a second.
- Ending: "Welcome to 2027!" appears exactly once. The sparks of five shells become the letters (`newyear.js`).
- `cottages.js`: low cottages and half-size lamps on the reader's side of Queen Mary Park in place of the long sheds; the nearer the rails, the lower. The brick of the North Campus sign carries the navy arms with the motto (`armsOnBrick`), the glass keeps its own shield; no lamp may stand before the sign.

## The coyote (31 December)
- `src/coyote.js`, after the owner's photograph; the most important figure of the card (it is how the two friends met). Keep it natural in size: sitting, about half as high as the carriage. Three scenes and nowhere in between: waits at the University, plays, dashes off; comes up behind the Garneau Theatre when the crowd starts and leads the letters over the bridge right behind the train; has caught up at the last station.
- It calls twice (`howls`), with one phrase of the owner's recording (`sounds/howl.mp3`), the mouth following its loudness; everything else is turned down meanwhile. `regard()` brings the lens closer and back (`look` in `paper.js`). The second call comes after the words stand; the replay button waits for it.
- At the end the control bar is gone for good. In the lower left corner: replay, and above it the credits as a round button (new tab, never by itself).

- Link preview (31 December): the ticket alone, no title. `twitter:card` is `photo` (Discord's own layout for one picture, see docs.discord.com/developers/link-previews), no `og:title`, no `twitter:title`, no `<title>` in the file, no description. Do not add any of them. Discord keeps an old preview for about 30 minutes; a new query string (`?v=2`) shows the new one at once.

## The line over the islands (31 December, evening)
This section overrides every "steel looping coaster" above. No loops, no rolls: a sightseeing line, and every bend, climb and dive is there for something to look at. What has nothing to show is not built.

| Seconds | The train | What it is for | Light |
|---|---|---|---|
| 83.4 to 90.9 | first lift, out of Gold Bar | the plant and the outfall sink away below; the little island at (492, 27, -58) and the fall of the two-storey island come level | amber plant, cyan lake, gold dust under the fall |
| 90.9 to 93.0 | flat, laid on the long street | tree house, small portal, cottages close by; through the first gate | shop windows, lamps along the shore |
| 93.0 to 97.1 | second lift, slowing before the top | beside the great fall, the castle over it; up through the gate on the castle's edge | white water, blue crystals under the needle and the islands |
| 97.1 to 101.5 | quietest pace, behind the lip of the fall and past the foot of the castle | castle, glass house on the left, cloud town ahead | castle windows, ice light of the glass house |
| 101.5 to 104.3 | long right bend, going down | under the cloud town and its roundabout, then along the fall in the east (610, 50, -82) | roundabout lamps, paper lanterns |
| 104.3 to 106.1 | S-bend on the crescent | houses on every side of the bay, out through the third gate | pink trees, violet rock |
| 106.1 to 109.3 | the dive | the shining lake, the round house, the small islands left and right | cyan lake, all the lit town |
| 110.2 | through the New Year gate | where the ride turns into the street | the lights run up to the star just ahead of the train |

- After three rides of Six Flags Magic Mountain: Tatsu and Ninja lie on the hillside that is there and climb by two lifts (Ninja), Goliath slows on the chain before the top. Speed and lean follow the idea of three.js' `webxr_vr_rollercoaster.html`, tamed: 9 to 17 units a second.
- `src/ride.js`: control points, a cubic B-spline, lean, speed (`paceOf`), `marks` (used by `route.js`, `sound.js`, `magic/plan.js`). The line leaves the street at x 456 and joins it at x 592.5.
- `src/coaster.js`: `three/RollerCoaster.js` (r187, unchanged) draws a straight track, which is then bent along the line; its trestles stand on the turf, in the open a paper cloud lies under the line. Lengths on an island rise with it (`lay` in `quarter.js`); islands that carry the line do not sway.
- The two tracks change into each other over 34 units: `streetIn`, `rideIn`, `chosen` in `coaster.js`, used by `ground()` in `winter.js`. The owner found a hard joint ugly.
- `src/gate.js`: the New Year gate. Clear opening 6 wide, 7.4 over the rails; the train needs 2.9 and 5.7. No letters, no clock.
- `magic/plan.js`: `arches` are gates across the line ([mark, distance]). `settle()` and `island()` in `isles.js` keep a `lane` free: tall houses behind the train, one cottage at most before it. The garden and the meadow island went lower, so that the lens never looks through them.
- Camera: `rideViews` in `route.js`. The horizon is level, it turns one way only from the first climb on, 42 degrees in all on this leg, under 2.5 a second. The dragon still flies along the street line (`fore` in `follow()`), so nothing before Gold Bar has changed.
- Under the ride and round the gate nothing folds up: the town stands (`HIGH`, `open` in `pageturn.js`). The town is still laid out along the old street line (`street()`); if that is touched, every tree at Gold Bar moves. For the same reason `quarters()` has dice of its own and then moves the common ones on by `THROWS`.

## Opening, timing, last words (31 December, night)
This section overrides anything above it.

- **The page loads one file, `src/card.min.js`. After every change in `src/`, `lib/` or `three/` run `bun build.mjs`** and commit its result with the change; it also writes the new version mark into `index.html`. The list of `modulepreload` lines is gone. `dev.html` runs the single modules (for tests that import `./src/paper.js`).
- Lossless only: compared with the unpacked version at 15 moments of the journey, no point of the picture differs by more than 1 of 255. `src/swift.js` does three.js' own sums on the plain numbers (bit for bit the same, tested on 1499 outlines); pines of one pattern share one geometry; the font is the same one as woff2; three.js is packed without what the card does not name; the shader logs are only read with `?export`.
- Everything that stands up does so **before** the train is there: `READY` seconds (`arrival()` in `pageturn.js`) before the nose comes to its near edge, beside it on the rails or in the picture, whichever is first. This replaces "until the nose of the train reaches it". Buildings on the reader's side that used to wait until the train was past rise in time too; they cover the wheels for a moment.
- No footpaths: the pale lines on the snow (rank 0 of the map's roads and eight by hand) are gone from `city.js` and `streets.js`. The owner wants none.
- `sounds/whistle.mp3` is the owner's file, unchanged. It is the first thing to be heard, as the invitation begins to be written. A browser that allows no sound before the first touch stays silent until then: a touch while loading is enough (it no longer starts the journey by itself), otherwise the whistle comes with the tap that starts it.
- Loading bar: a red and white candy stick, `#load` in `card.css`, `loading()` in `main.js`. Only transforms, run by the browser itself, so it turns while the page is busy. `STEPS` are measured shares of the time at every `rest()`: measure again when steps are added. No words on it.
- The control bar stays in sight at the last station until a second before the replay button (`whole`), then goes for good.
- Last words: no shadow. A golden light lies behind them (deep amber near the letters, so that they stay readable before white stone) and tiny beads run along the edge of every letter (`fairyLights`, `edge`). Tried and turned down: big beads with wide halos, presents and snowmen round the words, one string round the whole line.
- `first.webp` and `first-tall.webp` were exported again with the new opening.
- **Photographs: never compressed, never made smaller (the owner, 31 December).** Cards and viewer show the files in `photos/` themselves (`whole()` in `postcards.js`): full size of the phone, no second compression. They are fetched one after the other from the moment the train has left (`collect`, 28 MB in all). `photos/prints/` only lies underneath while the real one is still on its way; `photos/view/` is not used any more. The white border is the same narrow width on all four sides.

## The spell, the poster, a shorter way (31 December, 21:00)
This section overrides anything above it. Every request here is the owner's.

- Out for good: the coyote (model, runs, calls, close-ups), the pink Heart Dragon and the blue dragon. Copies in `../happynewyear-2027-parked/`. The real photograph of the coyote is still one of the prints.
- `src/poster.js`: the wanted poster (`photos/wanted.png`, whole) to the LEFT of the Butterdome, never in front of it. It hides nothing: `clear()` takes the plain trees, lamps and houses round it away, the Lister Centre moved to the reader's side. It unrolls in `unroll.time` seconds as the engine comes level. The Butterdome keeps its size and its blue-roofed station.
- The train neither stops nor crawls there: `poster.pace` is a little under the pace of the rest of the way. Three seconds after the Butterdome it stands at the first station, now the corner with the two bears (`visits[0].x`).
- The first leg ends at the bears, the second begins at the campus gate (`GATE`). The jump happens behind the photographs: `slip()` in `main.js` lets the picture sink into the dark for a moment (`.away`). `legs[1].from` is not `legs[0].to`; `distance()` belongs to the earlier leg at the very second of a stop; `passed(s)` says what is never driven; the camera is smoothed on either side of the gap by itself.
- Then Rogers Place at once and the bridge. The crowd and the seven letters stay at the doors (`cheer` in `arena.js`); the chant fades on the bridge.
- `src/spell.js`: after the written 2027 the train lifts off by itself. Ribbons, stardust and mist are closed-form functions of travel time, drawn on `overlay` behind whatever is nearer. All rails are cut from `ironRoad` in `paper.js` and vanish and grow back by `spellRails`; there are none in the air.
- `whole` is 10 seconds: the replay button comes when the words and their lamps stand.

## Dressing the bare snow (31 December, 22:00)
- `src/dress.js` holds a plain list of places for lit Christmas trees (`tree` in `xmas.js`), cottages (`cottage` in `cottages.js`, each of them cut once) and lamps (`raise` in `lamps.js`): only models the card already had. Groups with room between them, not an even carpet. `everywhere` is seen in every window, `upright` is ground that only an upright window (a phone) shows, and is not built otherwise.
- The places were found by a program, never by eye alone: free ground, off the streets, `covers()` in `pageturn.js` (nothing ever hides the train), not before a landmark. Use the same when adding. `?nodress` leaves them all out, for comparing.
- Lit trees on both banks below the High Level Bridge (`banks`).
- On a phone with a processor four times slower it costs about six pictures a second (52 to 45 beside the poster).

## Music (31 December, 23:00)
- `sounds/music.m4a` is the owner's own file, only the silence at both ends cut off (4.262 to 147.93 s of theirs, AAC 176 kbit/s). The end is set on the beat (149.4 a minute) so that the next round falls in time. No other music may be added without being asked for.
- `music()` in `sound.js` starts it in the tap that starts the journey (phones ask for a gesture) and it goes round until the card is closed, also at the last station. `keepMusic()` looks every 1.2 seconds whether something stopped it. Pause, hidden tab and mute hold for it as for everything else.
- It is streamed through one `<audio>` element into the master gain, past the paper's own sound chain. `LOUD` sets its level, `dip()` lets it step back for the whistle, the station bell, the poster and the spell, `beside()` while the crowd shouts.

## The masts of the poster (31 December, later)
- `src/masts.js` dresses the two masts: candy-cane stripes, a rope of fir with lamps, glass balls and bows at two of the rings, a gold star and a bow on top, presents at the foot. The lamps run up from the foot in 2.1 seconds and reach the stars just as the roll is let go.
- No lanterns there: they were tried and the owner had them taken away. Nothing may lie over the picture or the words of the poster, and the presents stay clear of the Butterdome.
- The pace past the poster is the owner's: `poster.pace` 5.8 in `src/route.js`.


## The visitors above the floating town (local review, based on 79ec29c)

- The three WebPs in `src/onions/` are the left, middle and right figures from the owner's original transparent sheet, sliced and registered with lemo-animi on a common 712 × 788 canvas. Preserve the 715 foot line and seat coordinates. `riders.js` uses the card's closed cushion meshes, separate head and stem motion for all twelve riders, individual blinks, warm feet and a jointed wave.
- `paths.js` places the three flights in town coordinates relative to the street cue. `flight.js` uses route time for the flight, wind, lights and dust, including when seeking backwards. The close pass changes lens focus and the existing snow shader for a few seconds. There are no extra stops or changes to the train, audio, photographs or route.
- `fire.words` in `newyear.js` marks the early letter reveal. Return the left purple Onion at that cue, before the bulbs finish. It settles onto the snow to the right of the red gable 3.46 seconds later. Replay stays gated through the landing.
- Run `bun build.mjs` and serve the worktree over local HTTP. In export mode inspect travel seconds 65.12, 66.84, 69.5, 71.87, 75.3, 113.95, 115.75, 117.7. Production Chrome desktop and emulated portrait touch tests covered start, pause, resume, scrubbing both ways, the end and replay. Review renders and scripts are outside this worktree in the parent directory. No publication until the owner approves the review.

## Tower clearance (local review after 2326bd1)

- Only the purple and multicolour town splines in `src/onions/paths.js` changed. Purple now starts 0.45 seconds earlier to round the low rim, then passes in front of the white towers. It climbs over the far side of the mint spire on departure. The multicolour craft enters beyond the small rocks and banks around the near side of the spire. The pink path, greeting and return to the station are unchanged.
- Checked sampled path distances against island meshes at 60 samples per second and reviewed local landscape and portrait frames. The 8-second review shows both turns. The 16-second version keeps the full intervening flight. Both are outside the repo. Hold publication until the owner confirms this revision.

## The music without a stop at the join (1 January)
- A player set to repeat (`<audio loop>`) halts for a moment at the join, and the old cut left more than a second between the last stroke and the first loud note. The rounds are now laid end to end on the audio clock: `supply()` and `lay()` in `src/sound.js`.
- `sounds/music/0.m4a` to `8.m4a` are the owner's file in pieces of 16 s, each with a tenth of a second more at either end, so that neighbours can hand over while they play the same thing. The last one rings out under the next round. A round is 142.93 s: the last stroke falls on the fourth beat of its bar, and the first loud note comes on the very next beat.
- At most two or three pieces are unpacked at a time. Checked against the owner's file: no shift of even one sample across the joins, also after a pause.
- `sounds/music.m4a` is no longer played by this version. It stays for pages that somebody still has open or cached.
- The fireworks at the last station no longer wait for the end of the travelling time: `party()` in `src/main.js` starts their clock so that the first shell bursts as the train comes to rest. The replay button comes that much earlier too.
- The pace of the first leg is even, 7.3, but for the poster (5.8). It used to stay slow along the Butterdome and then hurry; the owner wants it back to the even pace as soon as the poster is passed, at once: a quarter of a second after the second mast.

## The bay at Gold Bar (1 January)
- It was a rectangle cut out of the snow: behind the curved heaps in its corners there was open water, and under the thin snow the empty sky, to be seen on phones, which look further down. `shore()` in `src/winter.js` is now the one line of that shore: the snow is filled up to it and goes below the water, and `shoreOn()` carries heaps, reeds and ice on towards the eye. All of it has dice of its own, so nothing else has moved.
- Look at every change at 804 x 1560 as well: a phone sees much more of the ground in front than a computer.

## The credits lie over the card (1 January)
- The map button no longer opens another page: `src/about.js` lays `credits.html` over the card in a frame. The arrow, the way back of the browser, the swipe on a phone and Esc lift it off again; the card is never loaded anew. Links in it open in a new tab.
- The music plays on while it is open (the owner thought of a pause and took it back). Only the picture rests.
- `credits.html` still works by itself; there its arrow opens the card.


## More time together above the islands (local review from a904e9a)
- Changed the three town paths in `src/onions/paths.js` only, plus the built bundle and its HTML version. The riders and wave, the roof return, the train and the 108.05 s travel clock stay on their previous cues. The station and photo waits are untouched.
- In the 4:3 view all three centres now stay in frame together for about 8.5 seconds, up from 6.4 seconds. Measured against the route camera at 60 samples per second. Checked clearances against the island meshes, reviewed desktop, wide and portrait renders, and exercised pause, resume and seeking in the built page.
- Local review in outputs/Onion/Coast.html uses a silent 17-second excerpt beginning at travel time 61.85 s. Awaiting the owner's review before publishing.

## Single approach for the pale pink Onion
- The previous shared flight and rail detour went live in 6c4b2a8. This local revision changes only the entrance keys for rose in src/onions/paths.js and rebuilds the card.
- Camera distance reaches one minimum at about 68.35 s of travel, replacing the two passes at 67.05 and 68.93 s. The west approach, final departure, both other crews and the roof return stay on their existing paths. The shared view remains 8.52 s in 4:3.
- Checked camera depth and distance at 240 Hz with and without bobbing, rail and island clearances, desktop and portrait frames, and pause, resume and seeking in the built page. The local preview outputs/Onion/Glide.html covers 64.45–71.95 s at 60 fps. The preview stays outside the site.

- No snow on the curved gable of the last station (`src/magic/terminal.js`): it was made of level boards that stuck out on both sides, and the owner wants the bare stone edge.
- The roll of the poster is let go 0.3 s before the engine is level with it (`unroll` in `src/poster.js`); its lamps and its sound go by the same moment.

## University, City Centre, Rogers Place without a jump (1 January)
This section overrides what is said above about `GATE`, `slip()`, `.away` and `passed()`: they are gone.

- The train drives on from the very place where it stood. The campus beyond the first stop is out; in its place come Edmonton City Centre (`src/downtown.js`), a garden of lights (`src/garden.js`) and then Rogers Place and the bridge, which have not moved.
- There are two frames. **The map** is what everything was laid out on: `rail()`, `railZ()`, `ua()`, lots, dress, meadows and so on, unchanged. **The page** is where things stand: what lies west of `SEAM` on the map is carried over by `HOP`, what lies from `GATE` on stays, what lies between is taken out (`moved()` in `src/route.js`, `joinUp()` in `src/paper.js`, once, after everything is built). The train, the camera, the track and all sounds use the page: `way()`, `wayZ()`, `onLine()`, `mileage()`. At both joints the new line has the very place and heading of the old one.
- `passing()`, `liesToward()` and `awayFromRail()` take map coordinates and translate by themselves. New things on the new stretch are built inside `onPage(...)` and are given in page coordinates.
- The pieces that are taken out are still built, because the scenery shares its dice: without them everything after would look different. They are removed before anything is sent to the graphics card.
- Leg 1 (`legs[1]`) is longer by 6.8 s (`bridge.arrive` 18 instead of 11.2); every cue behind it hangs on the legs and has moved along. Do not write travel seconds as plain numbers.
- City Centre after photographs of 2014 and 2026: sand-coloured western half with the corner tower, the glass footbridge over 101 Street with white lattice and the name, white corner and TD Tower, the sand-coloured block with the gem. The name is drawn stroke by stroke (`PEN`). Behind it its real neighbours from the city's own model: Edmonton Tower, Stantec Tower, JW Marriott, ATB Place.
- The garden folds up from left to right as the train passes the footbridge (`T0`, `soon()`), its lamps run from the foot to the tip, and it moves in twelve poses a second (`gardenLife`).
- Checked: no step of the train or the camera anywhere on the way, the stop with present and photographs on phone and computer size, every other scene against the version before, loading time and pace with a processor four times slower.
