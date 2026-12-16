# Contributing to vulpes-icons

[中文](./CONTRIBUTING.zh-CN.md)

Anyone can add an icon. Make it with your agent and the [motion-icon skill](https://github.com/patton174/vulpes-icons-skill),
send it as a pull request, and once it is merged it carries your name: on the [website](https://patton174.github.io/vulpes-icons/),
in [ICONS.md](./ICONS.md), next to the agent you made it with.

- [Add an icon](#add-an-icon)
- [What the review bot checks](#what-the-review-bot-checks)
- [What makes a good icon](#what-makes-a-good-icon)
- [Credit](#credit)
- [Other changes](#other-changes)
- [For maintainers](#for-maintainers)
- [Licence of contributions](#licence-of-contributions)

## Add an icon

### With the skill (recommended)

1. Install the skill into your agent: `npx vulpes-icons-skill`.
2. Ask for the icon and say what its button does, for example *"animate lucide:anchor — it's the button that pins a
   note"*. The agent designs a story, writes the motion and runs the checks until they pass.
3. Look at the preview the skill makes. Is the story right for the button? If not, say so and let the agent try again.
4. Ask the agent to contribute it. It runs:

   ```bash
   node scripts/contribute.mjs anchor.icon.mjs --agent "Claude Code" --story "drops, swings on its ring, settles"
   ```

   This needs the [GitHub CLI](https://cli.github.com/) (`gh auth login`). It checks the icon again, makes sure the
   library does not have it yet, forks this repository, adds the two files on a new branch and opens the pull request.
   Nothing is cloned.

   Without `gh`, add `--dry-run`: the two files are written to `./vulpes-icons-pr/`, ready to add to your fork by hand.

### By hand

A pull request for one icon adds exactly two files:

| file | what it is |
|---|---|
| `icons/<library>/<name>.json` | the icon: parts, hover and click tracks, credit. Plain data, no code |
| `prototypes/<library>/<name>.svg` | the original drawing, as the library publishes it |

`<library>` is `lucide`, `tabler`, `heroicons`, `iconoir` or `feather`, and `<name>` is the icon's name in that
library. The format is described in the skill's
[reference/format.md](https://github.com/patton174/vulpes-icons-skill/blob/main/skills/motion-icon/reference/format.md).

Do not edit the generated files: `ICONS.md`, `THIRD-PARTY.md` and `packages/*/src/icons/` are rebuilt after every merge.

### A family member

A different direction or a mirror image of an icon in the library is not animated again. It points at the original:

```json
{ "name": "arrow-left", "source": { "library": "lucide", "name": "arrow-left" }, "credit": { "github": "your-login" }, "derive": { "from": "arrow-up", "rotate": -90 } }
```

`rotate` is 90, -90, 180, -180 or 270; `"mirror": "x"` or `"y"` flips it. The prototype goes in as usual: the bot
checks that the turned original really is the library's drawing. Siblings that are drawn differently (user
and users, lock and lock-open, or the same icon in two libraries) are animated separately but should move the same way.
The bot points out the relatives already in the library.

## What the review bot checks

Every pull request that touches `icons/` or `prototypes/` gets one comment from the review bot, updated on each push.
It shows a looping preview of each icon (original · hover · click · at 24 and 16 px) and the result of these checks:

| check | what it means |
|---|---|
| **Safe data** | The JSON has only the known fields, and the drawing uses only plain SVG shapes (`path`, `circle`, `rect`, `line`, …) with plain attributes. No scripts, links, styles beyond the transform origin, or event handlers. Anything the checker does not recognise is refused. |
| **The right place** | The file name, `name` and `source` agree. Only new icons may be added by contributors: changing, renaming or removing an existing icon is up to a maintainer. |
| **Credit** | A new icon is credited to the GitHub account that opened the pull request. |
| **The real drawing** | The bot fetches the icon from the library's own npm package and compares shapes: the prototype and the icon at rest must match it to within 0.05 units. An icon cannot quietly change the picture. |
| **The quality bar** | Hover lasts at least 20 frames and moves at least 2.5 grid units; click lasts at least 40 frames and moves at least 5 units. No jerks, no hard stops; a click during a hover carries on smoothly; the end equals the start. The same numbers as `npm run check`. |
| **Family** | Notes relatives in the library, so the maintainer can compare them. |

The bot never runs code from a pull request: it reads the two files as data, checks them with the library's own
checker, and uploads the preview pictures.

To run the same review on your machine before you push:

```bash
npm ci && npm run build
node scripts/pr-review.mjs --local --author <your-login>   # writes .review/comment.md and the preview SVGs
```

## What makes a good icon

The bot measures the motion; a person judges the story. A maintainer merges an icon when:

- **The story says what the button does.** Trash: the lid opens and something drops in. Send: the plane leaves and a
  new one comes back. Download: the arrow drops into the tray. A motion that would suit any icon (a wobble, a spin, a
  bounce) is not a story.
- **Hover is a preview of the click,** never moving against it.
- **It is calm at small sizes.** Look at the 16 px preview: the icon should still read.
- **It fits its family.** Arrows turn the same way, siblings share their gestures.
- **Nothing is added to the picture at rest.** Extra marks (sparks, sound waves, a falling sheet) appear only while it
  plays.

## Credit

Every icon names who made it:

```json
"credit": { "github": "your-login", "agent": "Claude Code" }
```

- `github` is your GitHub login. For a new icon it must be the account that opens the pull request.
- `agent` is optional: the agent you made it with, as you would write it ("Claude Code", "Codex", "Cursor",
  "Gemini CLI" …). Letters, digits, spaces and `. + - _`, up to 40 characters. Well-known agents get their logo on the
  website ([the list](./scripts/agents.mjs)); others get a small robot.
- The credit of an icon already in the library cannot be changed by a pull request.

The website shows your GitHub avatar and login with each icon you made, and lists everyone who has made icons.

## Other changes

- **A better motion for an existing icon:** open an issue first with what the story should be. The icon keeps its
  credit unless it is redone from scratch.
- **Bugs, docs, the runtime or the components:** pull requests are welcome; open an issue first for anything large.
- **Security problems:** please do not open an issue; see [SECURITY.md](./SECURITY.md).

Working on the code:

Every icon in the repository has a readable source in `sources/<library>/<name>.icon.mjs`, written with the
authoring kit and telling its story in comments; `npm run build` compiles it to `icons/<library>/<name>.json`. To
change a built-in icon, edit its source, not its JSON. The exceptions are the icons that only turn or mirror another
one: their JSON holds a `derive` and nothing else.

```bash
npm ci
npm run build      # sources/ → icons/*.json → packages, ICONS.md, THIRD-PARTY.md
npm run check      # every icon against the quality bar
npm test           # build output, safety checks, previews
npm run gallery    # a page to look at every icon, and to compare the browser's numbers with Node's
npm run site       # the website, into site/dist/
```

Node ≥ 22.18 (the scripts import the TypeScript checker directly).

## For maintainers

1. Wait for the bot's comment. A red check is never merged; ask the contributor to fix it.
2. Watch the preview. Judge the story against [What makes a good icon](#what-makes-a-good-icon).
3. Squash and merge. The `refresh` workflow rebuilds `ICONS.md` and `THIRD-PARTY.md` and commits them.
4. Preview the [release notes](./docs/RELEASING.md). For a release, use the same version for all three npm packages, an annotated Git tag and a GitHub Release.
5. Update the website: `npm run site`, then push `site/dist` to the `gh-pages` branch.

`node scripts/upstream.mjs --verify` compares every prototype with the library's current drawing. When a library
redraws an icon, update the prototype (`node scripts/upstream.mjs <library>/<name> --write`) and check the motion
still fits.

The bot's workflow (`.github/workflows/icon-review.yml`) runs on `pull_request_target` so it can comment on pull
requests from forks. It checks out `main` only, without credentials, and reads the pull request's files through the
API as data. Keep it that way: never check out or run the pull request's code in that workflow.

## Licence of contributions

By sending a pull request you agree that your animation data (the JSON) is released under this repository's
[MIT licence](./LICENSE). The still drawing in `prototypes/` stays under its library's licence (ISC for Lucide, MIT for
the others); see [THIRD-PARTY.md](./THIRD-PARTY.md).
