# The Microwave's Best Excuse

Entry for the make.fun bounty
[The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
($2, closes 3 Dec 2026).

## What it does

`main.ts` (Node 22) writes one line — the excuse a microwave gives when it
stops heating the food but keeps spinning — to `/output/entry.txt`.

> I spun your soup for two minutes and heated nothing — the magnetron looked at your leftovers and filed for early retirement.

One line, one sentence, in the appliance's own voice: deadpan, specific
(the magnetron), and repeatable out loud in a kitchen.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is a single line of at most 280 characters (the program refuses
to write anything longer, or anything containing a newline).

## License

MIT — see [LICENSE](LICENSE).
