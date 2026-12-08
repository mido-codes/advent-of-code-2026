# Advent of Code 2026

Meine Lösungen – **ohne KI**, alles selbst gelöst. 🎄

## Regeln, die ich mir gebe

- Kein ChatGPT/Claude/Copilot & Co. fürs Lösen der Rätsel.
- Online-Hilfe ist ok: MDN, eigene alte Notizen.
- Falls ich nicht weiterkomme: erst **selbst 24 h+ nachdenken**, dann Teil 1
  einer fremden Lösung *lesen und verstehen*, dann selbst tippen und Teil 2 allein.
- Jede Lösung muss von mir Zeile für Zeile erklärt werden können.

## Struktur

```
aoc2026/
├── template/day.js # Vorlage, wird pro Tag kopiert
├── day01/
│   ├── example.txt # Beispiel aus dem Puzzle (mit erwarteter Antwort)
│   ├── input.txt   # mein Puzzle-Input (manuell von adventofcode.com kopieren)
│   └── day.js      # meine Lösung
└── aoc             # Helfer: neuen Tag anlegen / Lösung starten
```

## Benutzung

```bash
./aoc new 1        # erstellt day01/ mit Vorlage
./aoc test 1       # läuft nur gegen example.txt
./aoc run 1        # läuft gegen example.txt UND input.txt
```

Workflow pro Tag:

1. `./aoc new N`
2. Puzzle-Text auf adventofcode.com lesen, Beispiel in `dayNN/example.txt`
   speichern (und die erwartete Antwort merken), echten Input in `dayNN/input.txt`.
3. Teil 1 in `dayNN/day.js` schreiben, mit `./aoc test N` gegen das Beispiel
   prüfen, dann `./aoc run N` → Antwort auf der Website eintragen.
4. Teil 2: Code anpassen, wieder testen, Antwort eintragen.
5. `git add -A && git commit -m "day N"` – fertige Tage nie uncommited lassen.

## Environment

- Node 22 (lokal in `~/.local/opt/node-v22.21.1-linux-x64`, verlinkt nach `~/.local/bin`)
- Kein npm-Projekt, keine Dependencies, kein Build – einfach `node day.js`
