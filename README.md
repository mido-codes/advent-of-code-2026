# AoC 2026

```
aoc2026/
├── template/day.js
├── day01/
│   ├── example.txt
│   ├── input.txt
│   └── day.js
└── aoc
```

## Benutzung

```bash
./aoc new 1        # erstellt day01/ mit Vorlage
./aoc test 1       # läuft nur gegen example.txt
./aoc run 1        # läuft gegen example.txt und input.txt
```

## Workflow pro Tag

1. `./aoc new N`
2. Beispiel von adventofcode.com in `dayNN/example.txt` speichern,
   echten Input in `dayNN/input.txt`
3. `part1` und `part2` in `dayNN/day.js` ausfüllen
4. `./aoc test N` gegen das Beispiel prüfen, dann `./aoc run N`
5. Antworten auf adventofcode.com eintragen
6. `git add -A && git commit -m "day N"`

## Environment

- Node 22 (`~/.local/opt/node-v22.21.1-linux-x64`, verlinkt nach `~/.local/bin`)
- Kein npm-Projekt, keine Dependencies, kein Build
