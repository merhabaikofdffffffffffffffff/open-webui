# PROJECT VICE — Vice Bay

An original browser-based open-world driving/action prototype built with Three.js. It is an early playable vertical slice, not a finished AAA-scale game.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal.

## Current playable systems

- Third-person on-foot movement, sprint and pointer-lock camera.
- Enter/exit a controllable vehicle, acceleration, steering and handbrake.
- Procedural coastal city blockout with building collision bounds.
- Moving traffic vehicles and basic vehicle collision response.
- First objective: find the car, drive to the marina checkpoint and earn an in-game reward.
- HUD, minimap, settings, pause/resume and main-menu flow.

## Controls

- WASD: move / drive
- Shift: sprint on foot
- Mouse: look around
- E: enter / exit a nearby vehicle
- Space: handbrake
- Escape: pause

## Verification

- `npm run build`: production bundle.
- `npm test`: Node smoke tests.
- `npm run test:browser`: Playwright browser flow including settings, menu, pause/resume and the first mission reward.

The browser test uses `?test=1` to expose a small deterministic test hook. It is not enabled during normal play.

## Scope and current limitations

Vice Bay and all characters are original. This project does not use Rockstar code, maps, characters, logos or assets. The current city and character art are procedural blockout-level assets; realistic production character/vehicle assets, a much larger streamed world, deeper missions, pedestrians, interiors, audio, persistence, optimization and Cloudflare hosting remain work in progress. No claim of final completion is made.
