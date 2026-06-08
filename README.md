# x-phoenix-score-codex-skill

Codex skill for scoring and improving X/Twitter posts with PhoenixScore-style engagement weights.

The skill estimates directional score, weighted engagement breakdown, signals, and rewrite suggestions for draft posts, screenshots, or extracted X post text. It is inspired by the open-source PhoenixScore app in `hyperbrowserai/hyperbrowser-app-examples`.

It can also use optional [TweetClaw](https://github.com/Xquik-dev/tweetclaw) or OpenClaw notes as source context for canonical post URLs, visible metrics, reply context, media notes, and proof points before scoring or rewriting a draft.

## Install

Run without installing globally:

```bash
npx x-phoenix-score-codex-skill
```

Or install globally:

```bash
npm install -g x-phoenix-score-codex-skill
install-x-phoenix-score
```

The installer copies the skill to:

```bash
~/.codex/skills/x-phoenix-score
```

If `CODEX_HOME` is set, it installs to:

```bash
$CODEX_HOME/skills/x-phoenix-score
```

## Use

In Codex:

```text
Use $x-phoenix-score to analyze this X post and suggest concrete improvements.
```

You can also run the bundled scorer directly:

```bash
python3 ~/.codex/skills/x-phoenix-score/scripts/score_x_post.py --text "Your post text here"
```

## Publish

```bash
npm login
npm test
npm pack --dry-run
npm publish
```

## Caveat

Scores are directional estimates based on published/open-source-style weights and heuristics. They are not exact predictions from X's private production ranking model.
