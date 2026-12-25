<div align="center">
<img src="https://github.com/ikrishg/icarus/raw/main/.github/icarus.png" alt="Icarus Logo" height="100"/>
<h1>Icarus</h1>
<p>🏆 Third place, Daydream Delhi game jam 🏆</p>
<p>Fly too high and even thou shalt fall.</p>
<p><a href="https://icarus.krishg.com">Play at icarus.krishg.com</a></p>
</div>

## Play

[![](https://github.com/ikrishg/icarus/raw/main/.github/gameplay.webp)](https://icarus.krishg.com)

You can play the game on <a href="https://icarus.krishg.com">icarus.krishg.com</a> or on [itch.io](https://ikrishg.itch.io/icarus).

| Action            | Keys                |
| ----------------- | ------------------- |
| Move              | Arrow keys or A / D |
| Jump, flap        | Up, W or Space      |
| Dash              | Q                   |
| Shoot             | E                   |
| Restart the level | Shift + R           |
| Pause             | Esc                 |

On a touch screen, buttons appear on the canvas.

## Gallery

|                                                                             |                                                                             |                                                                             |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| ![](https://github.com/ikrishg/icarus/raw/main/.github/gallery/1.webp) | ![](https://github.com/ikrishg/icarus/raw/main/.github/gallery/2.webp) | ![](https://github.com/ikrishg/icarus/raw/main/.github/gallery/3.webp) |
| ![](https://github.com/ikrishg/icarus/raw/main/.github/gallery/4.webp) | ![](https://github.com/ikrishg/icarus/raw/main/.github/gallery/5.webp) |                                                                             |

## Technologies

1. [Phaser](https://phaser.io/) — JavaScript Game Engine
2. [Typescript](https://www.typescriptlang.org/) — Type Safety in JavaScript
3. [Bun](http://bun.sh/) — Fast Runtime for JavaScript

## Development

You need [Bun](https://bun.sh/).

```sh
bun install
bun run dev    # http://localhost:8080
bun run build  # writes dist/
```

Every push to `main` with a `feat` or `fix` commit makes a release, then deploys to Cloudflare Pages and itch.io.

Google Analytics is off unless the `VITE_GA_ID` repository variable is set.

## Inspiration

The Fall of Icarus is a classic Greek tale of tragedy and sacrifice. Icarus is given wings, but if he shall fly too low, they'll get soaked from the water sprays and become incapable of flight, if he shall fly too high, the sun will melt the wax that held together the wings and he shall fall down. Icarus soars up above near the sun and has his wings melt, and drowns in an ocean after. This game's protagonist is Icarus and sacrifices.

## Concept

Every few levels, you are given choice to sacrifice amongst one of your abilities. Some levels let you gain back abilities. However, to go through you must sacrifice. **Sacrifices must be made** to reach the end.

Obstacles: Spikes, Fireball, Moving Minotaur (enemy)
Abilities: Flight, Vision, Shoot, Dash, Movement 

## Credits

### AI Usage

- Refactoring
- Scaffolding/Boilerplate — HOLY DOES PHASERJS NEED BOILERPLATE. It was mostly copy pasting and renaming but I made GPT do it ✨
- Levels: I wrote a couple levels and then let copilot wreak havoc and make more, but it made crappy levels with weird proportions so I had to change almost everything again anyway, but it did scaffold

### Art and Sprites

- `sky.webp` (background) — Krish Gupta
- Pixel art sprites (`icarus`, `enemy`, `fireball`, `lava`, `portal`, `cloud`), logo (`.github/icarus.png`), and favicons — Krish Gupta
- `*.webp` (ability icons, ground, spikes, arrow, wordmark) — ChatGPT (prompt engineering: Krish Gupta)

### Music

- `instruments.ogg`, `battle-beats.ogg` — https://opengameart.org/content/experimenting-with-greek-instrument-samples
- `battle-climax.mp3` — https://opengameart.org/content/walking-with-poseidon
- `success.ogg` — https://opengameart.org/content/gui-sound-effects
- `death.ogg` — https://opengameart.org/content/8bit-death-whirl
- `shoot.ogg`, `shot.ogg` — https://opengameart.org/content/impactsgunsfx
- The `.mp3` copies are converted from the same files, for browsers without Ogg support
