# makefun-x-reposts-02

[![make.fun bounty](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/nakamotosathosi121-dotcom/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/nakamotosathosi121-dotcom/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02)

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02): seven posts by [@LightYagamgqhc](https://x.com/LightYagamgqhc) on X, each a quote of, or a direct reply to, a different post of [@makefunai](https://x.com/makefunai)'s pool, each carrying make.fun (or @makefunai) and the play code `makefun-candy-slate-lemur` in its own words.

## The posts

Listed in [`POSTS.json`](POSTS.json) — 7 posts, all from the one public account @LightYagamgqhc, posted 26 Nov 2026 inside the bounty window:

1. Quote of @makefunai on the AOD / Mike Houser post
2. Quote of @makefunai on the Slotbound $1.33M post
3. Quote of @makefunai on the Tristan idle-game post
4. Quote of @makefunai on the GTA 6 winner post
5. Quote of @makefunai on the GTA 6 game-bounty post
6. Reply to @makefunai on the best-game-01 results post
7. Reply to @makefunai on the best-game-01 winner post

## Score

The house reads each post's counts from X through FxTwitter. Score = 2 points per repost, 2 per quote, 1 per like, summed over all posts. Top 50 share $500. Views and replies move nothing.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository root, checks its shape (an object with a `posts` list of 1–15 X post addresses), and copies it byte for byte to the output directory, where the gate reads it. Nothing the program writes about the posts is scored.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## License

MIT — see [LICENSE](LICENSE).
