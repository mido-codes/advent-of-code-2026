"""AoC 2026 - Day NN

Puzzle: https://adventofcode.com/2026/day/NN
"""

from pathlib import Path
import sys


def parse(text: str):
    """Rohtext in brauchbare Daten verwandeln."""
    return [line for line in text.splitlines() if line.strip()]


def part1(data):
    # TODO: Teil 1 lösen
    return None


def part2(data):
    # TODO: Teil 2 lösen
    return None


def main():
    here = Path(__file__).parent
    example = "--example" in sys.argv
    name = "example.txt" if example else "input.txt"

    data = parse((here / name).read_text())
    label = "Beispiel" if example else "Eingabe"
    p1 = part1(data)
    if p1 is not None:
        print(f"{label} Teil 1: {p1}")
    p2 = part2(data)
    if p2 is not None:
        print(f"{label} Teil 2: {p2}")


if __name__ == "__main__":
    main()
