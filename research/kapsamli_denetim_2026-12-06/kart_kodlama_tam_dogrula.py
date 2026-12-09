"""Verify the five-card encoding over every distinct five-card 52-card hand.

Run: python research/kapsamli_denetim_2026-12-06/kart_kodlama_tam_dogrula.py
Only prints a JSON summary; does not modify any artifact.
Ranks are A,2,...,10,J,Q,K (0..12); suits are 0..3.
The public total order is (rank, suit). Permutation codes match G6-008.
"""

from collections import Counter
from itertools import combinations, permutations
import json


def verify():
    codes = list(permutations(range(3)))
    checked = 0
    distances = Counter()
    for hand in combinations(range(52), 5):
        suit_groups = [[], [], [], []]
        for card in hand:
            suit_groups[card // 13].append(card)

        # A deterministic permitted choice suffices; no choice requires the
        # magician to know which other eligible same-suit pairs existed.
        first, second = next(group[:2] for group in suit_groups if len(group) >= 2)
        distance = (second % 13 - first % 13) % 13
        if distance <= 6:
            shown_first, hidden = first, second
        else:
            shown_first, hidden = second, first
            distance = 13 - distance

        remaining = sorted(
            (card for card in hand if card not in (shown_first, hidden)),
            key=lambda card: (card % 13, card // 13),
        )
        shown_tail = [remaining[index] for index in codes[distance - 1]]

        # Decode using only the four public cards, never the original hand.
        decoder_order = sorted(shown_tail, key=lambda card: (card % 13, card // 13))
        received_code = tuple(decoder_order.index(card) for card in shown_tail)
        decoded_distance = codes.index(received_code) + 1
        decoded_card = (shown_first // 13) * 13 + (
            shown_first % 13 + decoded_distance
        ) % 13
        if decoded_card != hidden:
            raise AssertionError(
                {"hand": hand, "shown": [shown_first] + shown_tail,
                 "hidden": hidden, "decoded": decoded_card}
            )
        checked += 1
        distances[distance] += 1

    assert checked == 2_598_960
    return {
        "five_card_hands": checked,
        "failures": 0,
        "encoded_distances": dict(sorted(distances.items())),
        "scope": "One permitted assistant choice for every five-card hand; decoding reads only four public cards.",
    }


if __name__ == "__main__":
    print(json.dumps(verify(), ensure_ascii=False, indent=2))
