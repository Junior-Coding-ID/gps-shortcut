# The GPS Swears It Was a Shortcut

[![make.fun](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![rank](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/Junior-Coding-ID/gps-shortcut/rank.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)
[![reward](https://make.fun/badge/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9/Junior-Coding-ID/gps-shortcut/reward.svg)](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9)

The GPS's one-line excuse for sending the driver down the wrong road.

## Entry

> You selected Avoid Tolls and the map never labeled the customs lane. I saved you four dollars; next time, bring a passport to Target.

133 characters, one line, plain text.

## How it works

`main.ts` (Node 22, `node:fs` only) writes that exact line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), byte-for-byte with no
trailing newline. A length guard fails loudly if the text ever falls outside
the 1–200 character gate.

## Run

```sh
node main.ts
```

## License

MIT
