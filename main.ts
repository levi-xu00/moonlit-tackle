// Moonlit Tackle entrypoint, written for the fishing game bounty.
// It emits a dossier describing the static game under game/.
// The game itself needs no server and makes no network requests.
// Screenshots show the lobby, the cast, the reel fight and the log.
// Species range from a common bluegill to the rare golden koi.
// Coins earned from catches buy better bait and a stronger line.
// Tension management is the core skill while a fish is hooked.
// The ninety second day ends with a dusk tally and best catch.
import { writeFileSync, mkdirSync } from "node:fs";

const dossier = {
  title: "Moonlit Tackle",
  tagline: "One golden evening on Lantern Lake: cast, strike, and reel steady.",
  genre: "cozy arcade fishing",
  sessionLengthSeconds: 90,
  controls: ["space", "mouse", "touch"],
  howToPlay: [
    "Hold SPACE, mouse, or touch to charge the cast, release to throw the line.",
    "When the bobber splashes and '!' appears, press SPACE/click/tap to hook.",
    "Hold and release while reeling to keep line tension below the snap point.",
    "Earn coins per species; spend them on bait (B) and stronger line (L).",
    "At dusk (90 seconds) the catch log totals what the day was worth, best catch included.",
  ],
  features: [
    "Sunset lake scene: dock, fisher, rod and line, bobber, swimming fish",
    "Five species from Bluegill to the rare Golden Koi, each with value and fight strength",
    "Timing strike window and a tension-based reeling minigame with a labelled tension bar",
    "Catch log and shop panel showing species, coins and day value",
    "WebAudio sound effects, mute with M, responsive canvas, keyboard, mouse and touch",
  ],
  species: ["Bluegill", "Sun Perch", "Silver Trout", "Catfish", "Golden Koi"],
  screenshots: [
    "screenshots/1-lobby.png",
    "screenshots/2-cast.png",
    "screenshots/3-reel.png",
    "screenshots/4-log.png",
  ],
};

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/dossier.json`, JSON.stringify(dossier, null, 2));
console.log(dossier.title, "-", dossier.tagline);
