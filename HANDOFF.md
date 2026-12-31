# Midnight Express 2027

This repository is the static website. Serve its root with `python3 -m http.server 49763 --bind 127.0.0.1`. Open http://127.0.0.1:49763/ in a WebGL 2 browser. In development, append `?export&w=960`, wait for `window.__ready`, then use `window.frame(seconds)` or `window.captureFrame(seconds)`. Normal mode exercises the real controls and audio.

## Starting point

The checkpoint before the shoreline changes is 0a75c4c. The local tag is checkpoint/before-magic-0a75c4c. Baseline Chrome ran the three stops, opened all seven prints in a custom order, continued by swipe and button and replayed after the fireworks. A local Git bundle, 26 route frames and interaction screenshots are outside this repository.

## Current task

Move only the Gold Bar call to the warm outfall, remove the ornamental hut, and add winter homes along the approach and departure. Use the reference photographs for design only. Exclude local originals, test logs and private paths from commits. The wider character work was deferred.

Keep route positions and camera keys in src/route.js. src/winter.js lays track by arc length. src/town.js makes the plant tanks and galleries. src/city.js projects the mapped footprints and streets. src/river.js owns the outfall. src/paper.js drives the lens, folding, lights and snow. src/main.js drives the interactive state, including pause, seek and replay. Never replace the station prints, gifts or controls during this work.

## Shoreline checkpoint

The second marker now targets x 442 at 81 seconds on the existing 164-second travel clock. Its previous 94-second position was at the far end of the tank tour. Calls are at 36, 81 and 147 seconds. The control bar derives these from the route. The train still traverses the tanks after opening the Gold Bar cards, then takes the original bridge. The two east gallery ends allow turning clearance. The small ornamental facade is gone. Only the long Gold Bar banner sits higher to avoid the train. The water bed now follows the approach and departure. Tested the shoreline in Chrome before adding houses. Next, build lighting and check the full sequence.

## Residential lighting checkpoint

The two Gold Bar approaches now use 28 front gardens and 39 hillside homes, including replacements for the five simple cottages near the bridge. These are miniature scenic additions inspired by the winter photos. They do not represent surveyed addresses. Existing mapped buildings, streets, stations, the bridge, prints and gifts stay in their own modules. The two terminal cottages stay in town.js.

Maintain the lots, measured valley setbacks, template sharing, independent window lighting, garlands and 14 low fence sections in src/neighbourhood.js. The shared valley profile is also used by winter.js. Leave the outfall, the pyramids and the bridge clear. The only new binary is the transparent four-cell lemo-animi holiday light prop sheet src/yard-lights.webp. Its figures are fixed garden illuminations.

Inspect the decorated lanes with frame() at passTimeForX(267), passTimeForX(352), passTimeForX(529) and passTimeForX(583). Import passTimeForX from src/route.js. Check frame(81) for the train above the railing. Use the normal interactive page to check the second marker, banner, gift, both river photos, swipe to resume and the downstream bridge. Retain the unnamed finale and replay.

## All-route winter landscape

Checkpoint before the dragon journey is 1e20d95. The Git tag is checkpoint/before-dragon-1e20d95. The previous Gold Bar parking, seven prints, gifts, engine, ticket and timing are the baseline. The earlier figure deferral now covers only material outside the new request.

The new lanterns.js builds instanced residential districts, scalloped eaves, dormers, taller chimneys and coloured paper hills. The houses are festive scenery. src/city.js still reads the same footprints. Check the route near the opening lettering, the dome, the pyramids, both river crossings, the treatment plant and the terminus. The next pass places a sleeping pink plush on the dome, the blue plush in flight, and the eight supplied miniature species. Do not commit phone screenshots or the zip.

## Butterdome • Heart Dragon
The reference-based pink Heart Dragon sleeps, wakes, yawns and curls up on the existing dome. The eight transparent lemo-animi replacement poses, internal glow, plume and 36 folding butterflies follow travel seconds, including after a seek. Two butterflies briefly catch the roof. The local easing around 13 s changes neither stop times nor track geometry. Checked twelve actual Chromium frames from 9.7 to 17 s. This is a layered puppet on an existing roof, not a free-orbit character mesh. Next up are the flight to Gold Bar and the eight supplied Pikmin species.
