# Tiny Harvest: Simon Grimm vibe coded a cozy farming game that earned $43,834

[![make.fun · boost-x-daily-20261219-2000](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261219-2000/marwan453/makefun-x-boost-16/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261219-2000/marwan453/makefun-x-boost-16/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261219-2000)

Entry untuk bounty Make.fun X-boost **boost-x-daily-20261219-2000**:
https://make.fun/bounty/boost-x-daily-20261219-2000

Repo: `marwan453/makefun-x-boost-16` · Play code: `makefun-capsule-parcel-desert`

## Isi entry

Empat quote post dari [@bangdemarwan12](https://x.com/bangdemarwan12) atas post pool @makefunai, tercatat di `POSTS.json` (array `posts`, dengan rincian `details` berisi URL, pool post id, dan topik tiap quote):

1. [Tiny Harvest — Simon Grimm, cozy farming game, $43,834 tahun pertama](https://x.com/bangdemarwan12/status/2134422254520029652) (pool `2134386836470653401`)
2. [Git City — Samuel Rizzon, 3D pixel-art, $1,600+ cosmetic](https://x.com/bangdemarwan12/status/2134422410988539958) (pool `2134279904997027985`)
3. [Flight game challenge thread](https://x.com/bangdemarwan12/status/2134422553297055798) (pool `2134280183939285123`)
4. [Scribbble — Kushagra Gour, $2,860](https://x.com/bangdemarwan12/status/2134422703088279759) (pool `2134216461879280122`)

## Cara run

Butuh Node.js 24 (atau versi lain yang mendukung `--experimental-strip-types` untuk menjalankan TypeScript langsung):

```bash
node --experimental-strip-types main.ts
```

Secara default `main.ts` menyalin `POSTS.json` ke folder `./out`. Folder output lain bisa diberikan sebagai argumen:

```bash
node --experimental-strip-types main.ts ./hasil
```

Sebelum menyalin, `main.ts` memvalidasi `POSTS.json`:

- `posts` harus berisi tepat 4 URL;
- semua URL harus unik (tanpa duplikat URL maupun status id);
- semua URL harus berformat `https://x.com/bangdemarwan12/status/<id>` (handle yang sama, tanpa query/fragment);
- bila `details` ada, isinya harus konsisten 1:1 dengan `posts` (URL sama urutannya, pool id numerik dan unik, topik tidak kosong).

Setelah menyalin, hasil copy diverifikasi byte-for-byte terhadap file sumber; proses keluar dengan kode 0 dan mencetak ringkasan bila semua valid.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
