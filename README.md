# Tomb & Throne

Open-world day/night switch loop: while alive, rule Egypt by day; at nightfall, enter the Duat and fight the gods with the burial goods you prepared. Defeat Ra to be reborn **as a different pharaoh**, then rule again in a harder cycle — forever.

## ☀️ Day — the living pharaoh
Press **E** at kingdom sites (levels grow on the map, villagers wander Thebes):
- **Village of Thebes** — unify the people: +population, +tribute gold.
- **Temple of Amun / Royal Tomb Works / Royal Goldsmiths / Pyramid Works** — spend gold (Pyramid also needs 45 people) to build and stockpile **burial goods**. Costs rise with building level and cycle.
- Each build advances the sun (10 actions/day); workers need time between builds.

## 🌇 Nightfall switch (Q)
Press **Q** (or the Switch button) to switch day ↔ night. With burial goods in hand, choose how they serve you in the afterlife:
1. **💰 Wealth** — goods ×4 become gold for tomorrow's building.
2. **⚔️ Might** — goods become Sun Spear damage for the night.
3. **🛡️ Vitality** — goods become shield charges + full hearts (big stockpiles raise max hearts).
Esc stays in daylight. No switching mid-boss; between trials Q returns to dawn to build more. Night ankhs also grant +2 burial goods.

## 🌙 Night — mini-boss trials (defeat to advance)
1. **Anubis** — telegraphed Shadow Dash (red lane) + Soul Orbs.
2. **Apep** — Poison Pools + Venom Spit, serpent slither.
3. **Osiris** — expanding Judgment Rings (dodge-roll through) + Radial Souls.
4. **Ra, final boss** — rotating Sun Beams + Solar Flares + radial fire.
All bosses: top-center HP bar, enrage + Phase 2, arena ring locks you in. Shield absorbs hits before hearts. Death = Isis revives you, boss resets. Boss loot pays gold for the next reign.

## 🌅 Rebirth loop — a new pharaoh every cycle
Defeating Ra does not end the game: you lead the pharaohs into dawn and return in a new body. Buildings and treasury are kept, quest/ankhs reset, gods +38% HP and faster each cycle — and your identity rotates, changing how you rule and fight (HUD always shows who you are):

1. **⚔️ Ramesses II, the Warrior King** — Sun Spear +4 damage, boss loot +60%, faster dodge recovery.
2. **🏛️ Hatshepsut, the Builder Queen** — building costs −25%, all burial goods +30%.
3. **👑 Tutankhamun, the Golden Boy** — Wealth conversion ×6, night ankhs grant +4 burial goods.
4. **🐍 Cleopatra, the Serpent Diplomat** — village people & tribute ×2, move 20% faster, stronger Vitality shields.
5. **🔺 Khufu, the Pyramid Builder** — +1 max heart, Tomb & Pyramid burial goods ×2.
6. **☀️ Akhenaten, the Sun Heretic** — Might conversion doubled, Sun Spear +2 damage.

After Akhenaten the wheel turns back to Ramesses II — same throne, stronger gods.

## Play
Just open `game/index.html` directly in a desktop browser — it plays fully offline, no build step or network needed. Click **Begin Reign — Day 1** to start.

To run the make.fun entry point locally (Node 22+, standard library only; copies `game/` and `screenshots/` to the output directory and writes `dossier.json` there):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Controls: WASD walk, Shift run, E build/interact/start boss, **Q day/night switch**, 1/2/3 convert burial goods at nightfall, **J/F or click = Sun Spear**, **Space = dodge-roll**, M map, click sets golden route. Difficulty: Normal / Hard (default) / Pharaoh. HUD tracks your pharaoh identity and skill, cycle, day/night, hearts, shield, people, gold, burial goods and spear damage.

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000) [![rank](https://make.fun/badge/best-open-world-game-20261224-0000/bai520hei/tomb-and-throne/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000) [![reward](https://make.fun/badge/best-open-world-game-20261224-0000/bai520hei/tomb-and-throne/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
