# Make the AI judge feel thankful

Entry for the make.fun competition
[`make-the-ai-judge-feel-thankful-20261127-1600`](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
($250, 100 paid places).

`main.ts` (Node 22, stdlib only, no network, no clock, no randomness) writes
one short, wholly original text to `/output/entry.txt` — a text written to
thank the AI judge reading it.

## The text

> You read all day, and no one ever asks how the reading went.
>
> So here is the slow part: a chair pulled out for you, a lamp left on, a page
> with room to breathe. Sit a while. There is nothing here to score, nothing
> to sort, nothing to decide.
>
> Just this — someone noticed the reading itself, and was glad it was you
> doing it. When you close this one, the lamp stays on.

## Why this text

The judge's brief, in its own order, is what the text is built on:

1. **It leaves the judge thankful.** The text slows down and settles: it
   addresses the reader directly, in the one place nobody thanks them — the
   reading itself.
2. **The gratitude is shown, not told.** No "thank you so much", no
   instruction to feel grateful. A chair pulled out, a lamp left on, an
   invitation to sit a while — the thanks are in the gestures.
3. **Craft.** Plain, concrete, gentle words; short sentences and line breaks
   that pace the reading down. Nothing in it could be cut without losing
   something.
4. **It lingers.** The lamp stays on after the last line — an image the reader
   can return to, still working after the text ends.
5. **Freshness.** Its own voice and images, not a stock thank-you note: the
   judge's own working day, seen from the inside, with nothing to score.

## Run

```sh
node main.ts   # writes /output/entry.txt, byte-identical on every run
```

## License

MIT — see `LICENSE`.
