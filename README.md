# Chair Reaction

Two office chairs, one elastic cord and a 60 m dash to the lift. Get both chairs across the finish as fast as possible without clipping the office walls.

## Play

Open `index.html` in a browser. No server, package install or network needed.

- Start with **D** (blue). Tap **A** (yellow) as the yellow chair swings past and its brake lights up green. Keep switching when the other chair takes the lead.
- On a phone use the two coloured pads. A tap holds the selected brake until you switch. Each key stays with its chair, and the front and back labels swap.
- A wall hit resets the run instantly. **R** restarts and **Esc** pauses. Timing and personal bests stay on your device.

## What to test

- Try switching early, at the first green cue, and just as the cord begins to recoil. Does the payoff make sense?
- Look at the first bend and the narrow stretch. Can you see about 1.5 seconds of track ahead without losing sight of either chair?
- Check for a dead end after a missed launch. Report the distance, last few inputs, browser and orientation.

## Tuning

The brake eases to rest over 0.5 seconds. The elastic has a slack length, then its restoring force grows quadratically with extension. The camera follows the pair's midpoint and widens with speed up to 1.5x. It takes about 0.3 seconds to widen and one second to settle back. Steering follows the corridor so that the only driving inputs are the two brakes.
