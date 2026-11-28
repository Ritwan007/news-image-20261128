# The World in One Day — Saturday 28 November 2026

Entry for the make.fun competition `news-image-20261128`: one image summing up
Saturday 28 November 2026's world news.

## The image

A newspaper front page. Masthead names the day in large type; a photo of rescue
workers at the ruined school in Kunar leads; five short stories follow, each with
its place, headline and one verified fact:

1. **Kunar, Afghanistan** — Blast beside a school kills 10, wounds 110
   (mining-explosives depot blew up next to a school in Asadabad).
2. **Victoria, Australia** — Coalition landslide ends 12 years of Labor
   (Jess Wilson, 36, to be first woman elected premier).
3. **Taiwan** — Voters go to the polls as China sends warplanes
   (local elections in 22 cities; 33 warplanes, 8 warships around the island).
4. **Ukraine** — Russia claims record 1,246 drones downed in a night
   (at least 9 killed; Kyiv offers a Black Sea ceasefire for food exports).
5. **The Gulf** — US disables ship breaching Iran blockade
   (Saudi defences stop a Houthi missile aimed at Riyadh).

All five stories were verified against AP, Reuters, BBC and The Guardian reporting
of 28 November 2026. Figures that are claims are labelled as claims ("Russia
claims"). No story is invented; nothing is hype or speculation shown as fact.

## How it was made

The hero photograph (rescue workers at the damaged school) was generated without
any text in it. Every word on the page was then drawn programmatically with PIL
and DejaVu Sans, so the text stays crisp and legible at thumbnail size — the
failure mode of the 26 November entry, whose generated small text garbled.

## The program

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`) and verifies the
copy byte-for-byte. Two runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` — PNG, 1024×1024, under 1 MiB.

## License

MIT — see `LICENSE`.
