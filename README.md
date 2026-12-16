# Mission Happy Town - Level 1 Life Skills end-of-stage game

Open `index.html` in a browser, or host the whole folder. There is nothing to build or install.

## What is inside
- 3 milestones, 6 friends, 18 activities. The option wording comes from the Level 1 question tab.
- `js/content.js`: questions, options, answer keys, weights, learning-outcome codes
- `js/story.js`: characters, dialogue, map, milestones
- `js/missions.js` and `css/activities.css`: the 18 activities
- `js/core.js`: scoring, LMS link, sound. `js/app.js`: screens and navigation
- `Assets/Images`: artwork (`Characters`, `Scenes`, `Objects`)

After editing a css or js file, raise the `?v=` number in `index.html` so browsers load the new one.

## Assessment rules
- A choice can be changed until the purple button is pressed. Then it is locked.
- The child sees the same reaction for every choice. Nothing shows right or wrong until the report.
- Badges are for completing a milestone, not for the score.
- Every drag can also be done by tapping or with the keyboard. There is no timer.
- A reload starts a new attempt, as in the sample. Progress is not resumed.

## Please confirm before release
1. Weights (4 / 6 / 10, total 120) and result bands are provisional.
2. Learning-outcome codes (`LS.L1.xx.x`), bloom and difficulty tags are provisional.
3. Activity 4: "They give his body the energy to play" is also true in real life, but is keyed as wrong.
4. Activity 3: the options are close in meaning for this age.
5. Activity 2 hints at Activity 3, and Activity 14 hints at Activity 15.

## Listen first
The choices show at once, but cannot be used until the question has been read. A bar shows how much is left.
- A recorded clip uses its real length.
- The browser voice gives no length, so it is estimated and the choices open when the voice ends.
- With the sound off, the bar runs for about the same time.

## Voice
There are 49 clips in `Assets/Audio/VO`: the story and the 18 questions, sliced from `L2_L1_LS.wav`.
To re-record one, replace the file and keep its name, then raise `?v=16` in `js/core.js`. If wording changes,
its clip must be made again. A clip id missing from `App.RECORDED` in `js/story.js` is read by the browser's
own voice.

## Names
The names follow the L1_LS tab of the question sheet: Rani, Abhi, Sam, Rohan, Nayla (with Divya) and Ralph.
The art and clip file names still use the earlier names (`adele`, `aaron`, `noah`), which the learner never sees.

## Artwork
Made with Codex to match the sample's style. Reused from the sample: the coordinator, the festival,
science club and library backgrounds, the logo, fonts and music (`BGM.mp3` is 10.9 MB; compress it for slow connections).
