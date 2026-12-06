// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000
// Writes a single funny sentence (max 200 characters) giving an excuse for
// why a game studio delayed its biggest game yet again, to /output/entry.txt
// and prints the same line to stdout. Deterministic: no network, no clock,
// no randomness, Node 22 stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Kenapa baris ini lucu sebagai alasan penundaan: eskalasinya absurd tapi
// masuk akal di logika studio — romansa desainer dengan NPC figuran, lalu
// rewrite ending demi NPC itu, lalu NPC-nya membalas dengan pengacara.
// Tiga langkah, satu kalimat, dan korbannya justru si game itu sendiri.
const ENTRY =
  "We're delaying the game again because our lead designer fell in love with a background NPC, rewrote the whole ending around him, and now the NPC has hired a lawyer.";

const OUTPUT_PATH = "/output/entry.txt";

// Normalisasi newline: ENTRY sendiri tidak berakhiran newline, tapi kalau
// suatu saat diubah dan sudah berakhiran newline, jangan tambahkan lagi
// supaya /output/entry.txt tidak berisi baris kosong di akhir.
const OUTPUT_TEXT = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, OUTPUT_TEXT, "utf8");
console.log(ENTRY);
