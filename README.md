# AoC 2026

```
aoc2026/
├── template/day.js
├── day01/
│   ├── input.txt   <- dein Input von adventofcode.com
│   └── day.js      <- deine Lösung
└── aoc
```

## Benutzung

```bash
./aoc new 1        # erstellt day01/ mit Vorlage
./aoc run 1        # startet day01/day.js
```

## Workflow pro Tag

1. `./aoc new N`
2. Input von adventofcode.com (Button "Copy your puzzle input") in `dayNN/input.txt` einfügen
3. `part1` und `part2` in `dayNN/day.js` ausfüllen
4. `./aoc run N` und die Antworten auf adventofcode.com eintragen
5. `git add -A && git commit -m "day N"`

## Environment

- Node 22 (`~/.local/opt/node-v22.21.1-linux-x64`, verlinkt nach `~/.local/bin`)
- Kein npm-Projekt, keine Dependencies, kein Build
