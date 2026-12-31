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

## The enchanted quarter

src/plush.js turns a transparent picture into a stuffed body: the silhouette is inflated into a closed cushion and given a short pile of wool. The Heart Dragon and the rooftop friends use it, so none of them is a flat card from the side. The dragon turns after the camera, breathes, sweeps its tail and keeps taking light naps once the train has gone by.

src/magic.js builds the houses from src/magic. forms.js holds each design's height, proportions and eave bulbs. lots.js holds the sites. The sites were chosen offline from the snow that stayed bare on screen, clear of the rails, the rivers, the landmarks and every sight line to the train. Houses follow the same page turn as everything else. Wool is only drawn near the lens and shadows only near the train. Keep both limits, or the frame rate drops.

The shapes were traced from pictures supplied by the owner of this card and restyled. They are based on other artists' designs. The owner decided to publish them here on 31 December 2026.

## Gold Bar, restored

The plant from the first edition stands behind the outfall again: four solids tanks, brick service buildings, three blue towers, the pipe rack and open basins (plant() in src/town.js). The stop looks down on the wide water, with the banner in the centre. The outfall, mallards and reeds had been hidden by a culling error in the page turn. settle() in src/paper.js now updates every district before measuring it. Keep that line.

Landmarks and mapped buildings in a station's picture are all up by the time the train stops (stage in src/pageturn.js). No enchanted house may appear at a stop, at the terminus, around Gold Bar, or over a landmark. Recheck this whenever src/magic/lots.js changes.

## Opening leg and postcards

No enchanted house may enter the picture before the train leaves the University stop. On the second leg they appear one by one and thicken toward Gold Bar. The postcards fill the picture (spreads in src/postcards.js, hundredths of the stage width) and one press on "Click to continue" moves on. The control bar is hidden while the cards are out. The prints in photos/prints were exported again at up to 1600 px, with the same crops.
