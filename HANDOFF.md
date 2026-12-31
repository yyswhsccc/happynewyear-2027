# Midnight Express 2027

This repository is the static website. Serve its root with `python3 -m http.server 49763 --bind 127.0.0.1`. Open http://127.0.0.1:49763/ in a WebGL 2 browser. In development, append `?export&w=960`, wait for `window.__ready`, then use `window.frame(seconds)` or `window.captureFrame(seconds)`. Normal mode exercises the real controls and audio.

## Starting point

The checkpoint before the shoreline changes is 0a75c4c. The local tag is checkpoint/before-magic-0a75c4c. Baseline Chrome ran the three stops, opened all seven prints in a custom order, continued by swipe and button and replayed after the fireworks. A local Git bundle, 26 route frames and interaction screenshots are outside this repository.

## Current task

Move only the Gold Bar call to the warm outfall, remove the ornamental hut, and add winter homes along the approach and departure. Use the reference photographs for design only. Exclude local originals, test logs and private paths from commits. The wider character work was deferred.

Keep route positions and camera keys in src/route.js. src/winter.js lays track by arc length. src/town.js makes the plant tanks and galleries. src/city.js projects the mapped footprints and streets. src/river.js owns the outfall. src/paper.js drives the lens, folding, lights and snow. src/main.js drives the interactive state, including pause, seek and replay. Never replace the station prints, gifts or controls during this work.

## Shoreline checkpoint

The second marker now targets x 442 at 81 seconds on the existing 164-second travel clock. Its previous 94-second position was at the far end of the tank tour. Calls are at 36, 81 and 147 seconds. The control bar derives these from the route. The train still traverses the tanks after opening the Gold Bar cards, then takes the original bridge. The two east gallery ends allow turning clearance. The small ornamental facade is gone. Only the long Gold Bar banner sits higher to avoid the train. The water bed now follows the approach and departure. Tested the shoreline in Chrome before adding houses. Next, build lighting and check the full sequence.
