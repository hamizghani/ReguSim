"""Regression tests for document chunking without Flask or model dependencies."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "app" / "utils"))
from file_parser import split_text_into_chunks


class ChunkTests(unittest.TestCase):
    def test_overlap_longer_than_early_sentence(self):
        text = "abcd. efghijklmnop"
        chunks = split_text_into_chunks(text, chunk_size=10, overlap=7)
        self.assertEqual(chunks, ["abcd. efgh", "d. efghijk", "efghijklmn", "hijklmnop"])

    def test_exact_overlap_at_sentence_end(self):
        self.assertEqual(
            split_text_into_chunks("abcd. efghijk", 10, 6),
            ["abcd. efgh", ". efghijk"],
        )

    def test_preserves_sentence_boundary(self):
        self.assertEqual(split_text_into_chunks("Hello. World!", 10, 0), ["Hello.", "World!"])

    def test_empty_input(self):
        self.assertEqual(split_text_into_chunks("   "), [])

    def test_invalid_window(self):
        for size, overlap in [(0, 0), (4, -1), (4, 4), (4, 5)]:
            with self.subTest(size=size, overlap=overlap), self.assertRaises(ValueError):
                split_text_into_chunks("sample", size, overlap)
