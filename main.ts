// main.ts - entrypoint for make.fun's "Cerita Pendek Terbaik untuk Animasi AI".
//
// The program writes one original Indonesian short story to /output/entry.txt.
// It is fully deterministic and needs no network: the story text ships in
// this file, and every run writes exactly the same bytes.
//
// The story is about Laras, a girl who records the sound of rain on the
// rooftops of her kampung for her blind grandmother, Nek Sari. After Nek
// Sari dies, Laras discovers that the tapes were never really about the
// rain at all.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Setiap hujan turun, Laras memanjat ke loteng dan menekan tombol merah pada tape recorder tua ayahnya. Hujan di atap seng berbunyi seperti ribuan koin jatuh. Hujan di genteng berbunyi seperti tepung dituang. Nek Sari, yang matanya sudah lama gelap, duduk di bawah dan menebak: "Seng. Itu rumah Bu RT. Genteng. Itu rumah kita."

Suatu pagi, Nek Sari tidak bangun lagi. Laras mengunci tape recorder itu di dalam laci dan tidak pernah membukanya lagi.

Berbulan-bulan kemudian, hujan deras mengguyur kampung. Laras membuka laci, memasang kaset terakhir, dan menekan play. Hujan seng. Hujan genteng. Lalu, di bawah gemuruh itu, samar-samar: senandung lagu nina bobo yang dulu selalu dinyanyikan Nek Sari.

Nek Sari tidak pernah mendengarkan hujan. Ia mendengarkan Laras yang bersenandung sambil merekam, tanpa sadar, di setiap kaset.

Laras naik ke loteng. Hujan mulai turun. Ia menekan tombol merah, lalu bersenandung lagu itu — pelan, supaya kaset ini tidak hanya berisi hujan.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.
const chars = [...STORY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`story must be 1-1000 characters, got ${chars}`);
}
if (STORY.trim().length === 0) {
  throw new Error("story is only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, STORY, "utf8");
console.log(`wrote ${outputPath} (${chars} characters)`);
