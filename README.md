# Storm Voyager

Pilot a small boat through a storm at sea in this 3D browser game built with **Three.js** and **WebGL 2**. Watch for bioluminescent whales and drifting jellyfish beneath the waves. A flash of lightning might reveal sunken ruins far below, or a towering rogue wave may rise across your bow.

---

## Animated Previews (400×300 · 10s)

| Storm Crossing | Bow Orbit & Spray |
| :---: | :---: |
| ![Storm Crossing](docs/gifs/01-storm-crossing.gif) | ![Bow Orbit & Spray](docs/gifs/02-bow-orbit.gif) |

| Rogue Wave Climb | Abyssal Ruins Reveal |
| :---: | :---: |
| ![Rogue Wave Climb](docs/gifs/03-rogue-wave.gif) | ![Abyssal Ruins Reveal](docs/gifs/04-abyss-encounters.gif) |

---

## Scene Gallery

| Storm Horizon & Lightning | Bow Slam & Wipers |
| :---: | :---: |
| ![Storm Horizon](docs/screenshots/01-storm-horizon.jpg) | ![Bow Slam](docs/screenshots/02-bow-slam.jpg) |

| Deck Floodlights & Cabin | Storm Trough |
| :---: | :---: |
| ![Deck Floodlights](docs/screenshots/03-deck-floodlights.jpg) | ![Storm Trough](docs/screenshots/04-lightning-flash.jpg) |

| Rogue Wave Wall | Bioluminescent Whale |
| :---: | :---: |
| ![Rogue Wave](docs/screenshots/05-rogue-wave.jpg) | ![Whale Encounter](docs/screenshots/06-whale-encounter.jpg) |

| Jellyfish Bloom | Sunken Abyssal Ruins |
| :---: | :---: |
| ![Jellyfish Bloom](docs/screenshots/07-jellyfish-bloom.jpg) | ![Abyssal Ruins](docs/screenshots/08-abyss-ruins.jpg) |

---

## Controls

- **Desktop** — Use **W / S / A / D** or the arrow keys to steer and control speed. Drag to look around and scroll to zoom. Press **R** to reset the view, **Space** to pause, **M** for sound, **L** for lightning, **E** for rare encounters, **F** for fullscreen, and **H** for help.
- **Mobile** — Use the left joystick to steer and control speed. Swipe to look around and slide along the right edge to zoom.
- **Rare encounters** — Open **Settings → Rare encounters** in the top-left corner or press **E** to toggle whales, jellyfish, underwater ruins, and rogue waves together.

## Run locally

Use Node.js 24 and a browser that supports WebGL 2.

```sh
npm install
npm run dev
```

Use `npm test` to run the test suite. For offline play, run `npm run build` and open `dist/index.html` in your browser.

---

> **Attribution / 출처**
> This project is a full study & clean-room recreation inspired by and analyzed from [**heldeneye/storm-passage**](https://github.com/heldeneye/storm-passage). All credit for the original game design, ocean spectrum architecture, and shader concepts belongs to the original author.
