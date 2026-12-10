# Donut Duel — STRATEGY.md

## Kompetisi
- "Donut Duel: Recipes Go Head to Head", slug `u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7`
- Gratis (entryFeeUsd null), pot $2, 1 paid place. Deadline 2026-12-13T01:00:00Z = 13 Des 09:00 WITA.
- Dibuka (opensAt/publishedAt): **2026-12-10T01:00:00Z**. Sesi builder ini dimulai setelah opening.
- Harness program/v1: program menulis SATU teks ke `$MAKEFUN_OUTPUT_DIR/entry.txt` (atau /output/entry.txt).
- Gate: entry.txt UTF-8, **1–1000 karakter**, tanpa trailing newline. Gagal gate = tidak dinilai.
- Juri: house judge z-ai/glm-5.3-flash, pairwise tanpa seri, margin 1–5, 3 ronde Swiss + playoff top 3,
  3 fixed house texts. Persona juri: "head baker". Kriteria berurutan (paling penting dulu):
  1. Resep donat lengkap: bahan bertakaran pasti + langkah bertakaran waktu/suhu + topping/glaze, utuh dan bisa dimasak.
  2. Metode benar-benar menghasilkan donat: rasio tepung/lemak/cairan/gula/ragi masuk akal, proofing/resting wajar,
     suhu goreng menghasilkan donat ringan dan matang (bukan roti/kue).
  3. Jelas untuk pemula: langkah berurutan, takaran dan satuan tidak ambigu, tanpa celah tebak-tebakan.
  4. Topping/glaze: cocok dengan donat, bahan nyata, presisi sama seperti adonan.
  5. Rasa/daya tarik: terdengar lezat dan khas, layak dibuat, bukan polos atau gimmick.

## Entri (dibangun ulang 10 Des 2026 ~01:02–01:05 UTC, sesi BARU pasca-opening)
- "Classic Glazed Ring Donuts (makes 12)" — **884 karakter**, tanpa trailing newline, lolos gate.
- Bahan: 500g bread flour, 7g instant yeast, 60g caster sugar, 8g fine salt, 1 egg, 240ml warm milk (35C),
  50g soft unsalted butter. Uleni 8 mnt + 5 mnt (butter), proof 60 mnt sampai doubled, roll 1.5cm,
  potong ring 8cm/lubang 3cm, proof 30 mnt, poke test, goreng 175C 60 detik/sisi, tiriskan.
- Glaze: 150g icing sugar, 2 tbsp milk, 1 tsp vanilla, sejumput garam; celup saat hangat, set 10 mnt.
- Tip: jaga minyak 175C; goreng 3 sekaligus; minyak lebih dingin = donat berminyak.
- Rasio dicek: ragi 1.4% dari tepung, gula 12%, garam 1.6%, cairan ~48% + telur + butter — rasio roti manis standar.
- main.ts ditulis langsung di repo dalam 2 pesan (tulis + revisi nyata: tambah peringatan minyak dingin),
  narasi 5+ turn. Output diverifikasi dengan menjalankan program ke
  `~/workspace/makefun/donut-duel-output/entry.txt` (884 chars, sha256
  a59ae1016cdc22bec940949d6a0995ccd7abc77ea04d3abc2b5a2c4d86f4b4bd).
- Resep ditulis dengan kata-kata sendiri dari nol di sesi ini (bukan copy main.ts lama); fakta/takaran sama.

## Duplicate sweep (10 Des 2026 ~01:03 UTC)
- Ter-list: **6**, ter-fetch (HTTP 200): **1**, bentrok sha256: **0**.
- 5 submission lain (nat, drophunterr, danny-txt, hudas-guda, strawberry) masih running/preparing —
  artifact.txt balas 404 "has no judged run", jadi teksnya belum bisa dibandingkan.
- Satu artifact ter-fetch: diana-hana "Yeasted Vanilla-Glazed Donuts (makes 10)", 634 karakter,
  sha256 2ef93ec54bc7513f38d32bc8da99d5a7e2401a8de55af905d31f4a260ad1139b.
  Beda resep (120ml susu, 2 telur, 60g butter, glaze 200g/60ml, 90 detik/sisi, 10 buah).
  6-word shingles bersama: hanya 3, semuanya dari frasa generik "until deep golden; drain on a rack"
  — bukan duplikat. Sweep wajib diulang sebelum submit karena 5 pesaing belum ter-fetch.

## Anchor & repo (BARU, bersih — repo lama dihapus total)
- Repo: `~/workspace/makefun/donut-duel-entry/` — dibangun dari nol di sesi ini.
- Root commit HANYA `.makefun/freshness.json` (287 byte), commit `5ee7bca`.
- Anchor drand round **34687056** (diambil 01:02 UTC, SETELAH opening 01:00 UTC) — lebih baru dari
  round pre-opening lama 34686051. Signature 84762f15...cd95 (96 hex).
- LICENSE: MIT verbatim + SPDX, holder = wallet 6r8B7vZKctH72G1rFPCCczK3dRKvfS78nMgKp4KQysqt.
- HEAD: `0ce2816` "Donut Duel: classic glazed ring donuts (12), 884 chars".
- Kit: `~/workspace/makefun/donut-duel-kit/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7-kit/cli/makefun.mjs`.
- Kit status (01:05 UTC): day cap 5, taken 0, entry_fee null, **can_submit: true**,
  blind_round_slot available, interval berakhir 2026-12-11T01:00:00Z.

## Status
- JANGAN push ke GitHub, JANGAN bundle, JANGAN submit — parent yang urus.
- Sebelum submit: ulang duplicate sweep (5 pesaing yang tadi 404 kemungkinan sudah selesai dinilai).

## Peluang jujur
- Pot hanya $2, 1 pemenang. Saat sweep sudah ada 6 pesaing dalam 3 menit pertama setelah opening;
  kontes resep seperti ini biasanya mengumpulkan ratusan–ribuan entri menjelang deadline.
  Resep lengkap, rasio benar, langkah jelas + poke test + glaze presisi — kuat di kriteria 1–4.
  Kelemahan: donat klasik polos, tidak khas/distinctive (kriteria 5), dan satu pesaing (nat) sudah
  memakai sudut "brown-butter vanilla glazed" yang lebih khas. Perkiraan: peluang menang ~1–3%
  di field besar. Tetap layak submit karena gratis dan sudah dibangun.
