# Advent of Code 2026

Meine Lösungen – **ohne KI**, alles selbst gelöst. 🎄

## Regeln, die ich mir gebe

- Kein ChatGPT/Claude/Copilot & Co. fürs Lösen der Rätsel.
- Online-Hilfe ist ok: Python-Doku, `regex`-Doku, eigene alte Notizen.
- Falls ich nicht weiterkomme: erst **selbst 24 h+ nachdenken**, dann Teil 1
  einer fremden Lösung *lesen und verstehen*, dann selbst tippen und Teil 2 allein.
- Jede Lösung muss von mir Zeile für Zeile erklärt werden können.

## Struktur

```
aoc2026/
├── template/       # Vorlage, wird pro Tag kopiert
├── day01/          # ein Ordner pro Tag
│   ├── input.txt   # Puzzle-Input (manuell von adventofcode.com kopieren)
│   └── solution.py # meine Lösung
└── aoc             # Helfer: neuen Tag anlegen / Lösung starten
```

## Benutzung

```bash
./aoc new 1        # erstellt day01/ mit Vorlage, ich kopiere input.txt rein
./aoc run 1        # startet die Lösung
./aoc test 1       # wie run, aber mit Beispiel-Input aus example.txt
```

Workflow pro Tag:

1. `./aoc new N`
2. Puzzle-Text auf adventofcode.com lesen, Beispiel + Antwort des Beispiels
   in `dayNN/example.txt` speichern.
3. Teil 1 in `solution.py` schreiben, mit Beispiel prüfen (`./aoc test N`),
   dann `./aoc run N` gegen den echten Input → Antwort auf der Website eintragen.
4. Teil 2: Code anpassen, wieder testen, Antwort eintragen.
5. `git add -A && git commit -m "day N"` – fertige Tage nie uncommited lassen.
