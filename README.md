[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hz2008729-star/word-fuse/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/hz2008729-star/word-fuse/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# WORD FUSE — the bomb is hungry for words

**One-liner:** A bomb shows you 2–3 letters and a burning fuse — type any word containing those letters before it blows. Every defuse lights a shorter fuse.

## Rules
- The bomb displays a chunk of 2–3 letters (e.g. **AR**, **STR**, **ING**). Type any English word of 3+ letters that **contains** the chunk and hit Enter (or DEFUSE).
- Defuse in time and a new bomb appears with a **shorter fuse** (10s at first, shrinking by 0.3s per defuse, down to 3.5s). Let a fuse burn out and you lose one of **3 lives**.
- A wrong guess (not a word, missing the letters, or a repeat) doesn't kill you — it **burns 1.5 seconds** off the current fuse. No word may be used twice in a run.
- **Chain bonus:** start your word with the *last letter* of your previous word for **+50%**.
- **Streaks:** consecutive defuses raise your score multiplier, up to ×3.
- **Golden fuse:** every so often a bomb pays **double**.
- Score = word length × 10 × streak multiplier (then chain/golden bonuses). A run lasts about 2–3 minutes: how long can you keep the bomb fed?

## Controls
- Type in the box, press **Enter**. That's it. Works with mouse/tap too (DEFUSE button).
- **Daily Fuse** mode deals everyone the same seeded bombs for the day; **Random Run** shuffles fresh ones. Sound can be muted top-right.

## The wordplay at its heart
It's a race between your vocabulary and a fuse. The chunk constraint forces lateral thinking — you don't need *a* word, you need a word with **STR** buried in it, *now* — and the chain bonus tempts you to plan one word ahead: end on an E so the next word can start with one. Speed, spelling and a little greed, all under a burning rope.

## Tech
- One single self-contained file: `index.html`. No libraries, no build step, no network — open it in any browser and play.
- Built-in dictionary of over 2,100 common English words; every letter chunk is generated from a real word and verified to have plenty of solutions (≥15 for 2-letter chunks, ≥8 for 3-letter), so a bomb is never impossible.
- Tiny WebAudio synth for pops, ticks and the boom — no audio files.
