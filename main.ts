// Cerita Pendek Terbaik untuk Animasi AI — entry program for @silowek.
// Writes one complete short story (Bahasa Indonesia) to entry.txt in the
// output directory the grader provides via MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Kamu berumur sembilan tahun ketika jam dinding di ruang tamu berhenti di angka 4.12. " +
  "Ayahmu bilang, \"Jangan disentuh, nanti tambah rusak.\" " +
  "Malam itu, saat rumah sudah sepi, kamu memanjat kursi, membuka tutup belakangnya dengan sendok, " +
  "dan menemukan roda gigi kecil yang lepas dari tempatnya. " +
  "Kamu memasangnya kembali dengan lem, menempelkan jarumnya miring, lalu memutar kenopnya tiga kali. " +
  "Jam itu berdetak lagi — tapi terbalik. " +
  "Pagi harinya ayahmu menatap jam itu lama, lalu tertawa. " +
  "\"Jam kita sekarang jalan mundur,\" katanya, \"jadi kita tidak pernah telat lagi.\" " +
  "Sejak hari itu jam terbalik itu tetap di dinding, dan setiap kali kamu pulang terlambat, " +
  "ayah hanya menunjuk jam itu dan berkata, \"Lihat, kamu masih punya waktu.\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(`wrote ${STORY.length} characters to ${join(outDir, "entry.txt")}`);
