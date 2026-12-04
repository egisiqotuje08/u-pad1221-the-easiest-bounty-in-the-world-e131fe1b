# REVISI — The Easiest Bounty in the World (SATU KATA): penantang defenestration

Slug: `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`
Build dir: `~/workspace/makefun/builds/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/`
Dokumen ini hanya revisi analisis. `main.ts`, README, dan ANALISIS.md tidak diubah.

## 0. Konteks duel dan target revisi

Duel proxy (2 juri, kriteria verbatim kit, 60 verdict): `gobsmacked` terkuat dari kandidat kita (vs referensi 14–2, menyapu `moonbow` 4–0), tetapi seri 2–2 melawan kata lapangan `defenestration`.

`defenestration` adalah kata terkuat lapangan dan dipakai ×33 di sensus 600 judul. Copy berbagi satu rate dan receipt awal duduk di atas semua copy, jadi kata kita harus mengalahkan RATE `defenestration`, bukan menyamainya. Seri 2–2 tidak cukup.

Kriteria juri berurutan (verbatim kit, juri z-ai/glm-5.3-flash):

1. Tepat satu kata asli.
2. Mendarat dalam satu napas (keindahan/humor/keanehan/kuasa/kejutan).
3. Bermuatan, bukan filler.
4. Segar tak terduga, bukan kata pertama yang diraih siapa pun.
5. Berdiri sendiri tanpa penjelasan.

Kenapa `defenestration` kuat: absurditas spesifik "ada kata untuk melempar orang keluar jendela" (kriteria 2+4). Kelemahannya: 14 byte, 5 suku kata (de-fen-es-tra-tion), dan kelucuannya baru mendarat SETELAH gloss Latin diambil — bunyinya sendiri buram (kriteria 2 one-breath + kriteria 5). Penantang wajib menang di celah itu: menghantam SEBELUM definisi, segar di lapangan, dan berdiri sendiri.

Baseline skor (1–5 per kriteria) untuk perbandingan:

| Kata | Byte | K1 | K2 | K3 | K4 | K5 | Total | Catatan |
|---|---|---|---|---|---|---|---|---|
| defenestration | 14 | 5 | 5 | 5 | 4 | 3 | 22 | K2 mendarat setelah gloss; K4 terpotong status meme ×33 (kata pertama yang diraih lapangan); K5 lemah (butuh gloss agar lucu) |
| gobsmacked | 10 | 5 | 5 | 5 | 4 | 5 | 24 | Terkuat kita di duel, tapi K4 terpotong slang dikenal; seri 2–2 vs defenestration |

Pelajaran duel yang dipakai di revisi ini: poros punch (humor/kejutan yang diperagakan bunyi) mengalahkan poros keindahan murni (`moonbow` disapu 4–0). Kandidat revisi diprioritaskan dari keluarga absurd-spesifik dan punch bunyi; kandidat keindahan murni diturunkan peringkatnya.

## 1. Sepuluh kandidat baru

Syarat: satu kata ASCII huruf kecil, tanpa tanda hubung, prefer ≤11 byte; bukan kata jenuh terlarang; cek sensus 600 judul (`census.json`, slug ini: sampled 600, unique_titles 285). Semua kandidat di bawah adalah kata kamus tunggal asli, jadi K1 = 5 untuk semua; pembeda ada di K2–K5. Cek sensus dilakukan terhadap seluruh 600 judul tersampel untuk slug ini (termasuk judul berbentuk "One word: X" dan judul campuran yang menyebut kata entry-nya).

| # | Kata | Byte | Keluarga | Arti singkat | Kenapa mengalahkan defenestration di K2+K4 sambil menang K5 | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **flummox** | 7 | punch bunyi | membuat bingung total sampai tak bisa berpikir | Bunyinya memperagakan kebingungannya sendiri (flum-mox: tersandung lalu terkunci) dalam 2 suku kata — menghantam sebelum definisi, sedangkan defenestration menghantam sesudah gloss. K4: bukan meme lapangan (×0), bukan kata pertama yang diraih siapa pun. K5: peragaan fonetik penuh, tanpa glosarium | TIDAK ADA (0/600) | 5 | 5 | 5 | 5 | 5 | **25** |
| 2 | **gardyloo** | 8 | absurd-spesifik | seruan peringatan "awas di bawah!" sebelum air limbah dibuang dari jendela (Skotlandia lama) | Cermin langsung defenestration: absurditas jendela yang sama, tapi sebagai teriakan, bukan nomina Latin. Kontur bunyi gar-dee-LOO adalah teriakannya sendiri — mendarat dalam satu napas sebagai bunyi-perbuatan; gloss memberi pukulan kedua. K4: sudut korban/peringatan yang belum disentuh lapangan (×0 vs ×33). K5: sebagai seruan ia berdiri sendiri; defenestration sebagai nomina buram tidak | TIDAK ADA (0/600) | 5 | 5 | 5 | 5 | 4 | **24** |
| 3 | **sundog** | 6 | benda konkret puitis | titik terang di samping matahari (parhelion) | Morfem transparan sun+dog membentuk citra absurd yang terlihat seketika: seekor "anjing" mengapit matahari. Keanehan+kejutan+keindahan mendarat tanpa gloss, sedangkan defenestration menunggu gloss. K4: citra langit yang tidak diraih lapangan (lapangan jenuh apricity/petrichor). K5: maksimal — morfemnya membuka artinya sendiri. 6 byte, tie-break terkuat | TIDAK ADA (0/600) | 5 | 5 | 4 | 5 | 5 | **24** |
| 4 | trebuchet | 9 | absurd-spesifik / kuno berdaya | mesin kepung pelempar batu raksasa | Citra benda konkret yang langsung terbayang sedang melempar; humor meme trebuchet-vs-catapult memberi kejutan, kuasa mekanik memberi muatan. K4 segar di lapangan kata-indah. K5 kuat bagi juri model (objek + meme dikenal), tapi bergantung pada pengetahuan objek — satu tingkat di bawah peragaan bunyi flummox | TIDAK ADA (0/600) | 5 | 5 | 5 | 5 | 4 | 24 |
| 5 | hornswoggle | 11 | punch bunyi | menipu/membodohi seseorang | Bunyi berguling-guling yang terasa seperti tipuannya; gema "swindle" di dalamnya membantu kemandirian. K4 segar, K2 humor+kejutan seketika. Kalah dari flummox/gardyloo hanya di byte (11) dan K5 (bunyi menyarankan, tidak memperagakan penuh) | TIDAK ADA (0/600) | 5 | 5 | 5 | 5 | 4 | 24 |
| 6 | blunderbuss | 11 | kata kuno berdaya | senapan kuno bermoncong lebar | Morfem blunder transparan + citra ledakan kuno: humor+kuasa dalam satu bunyi. K4 segar. K5 tertahan morfem buss yang buram; 11 byte kalah tie-break dari gardyloo | TIDAK ADA (0/600) | 5 | 5 | 5 | 5 | 4 | 24 |
| 7 | dillydally | 10 | punch bunyi | berlama-lama, menunda-nunda | Bunyi memantul dilly-dally memperagakan gerak menundanya sendiri — K5 penuh dan K2 humor seketika, mengalahkan defenestration yang menunggu gloss. Tertahan K3 (muatan playful, kuasa kecil) dan K4 (frasa dikenal, lebih mudah ditebak daripada flummox) | TIDAK ADA (0/600) | 5 | 5 | 4 | 4 | 5 | 23 |
| 8 | taradiddle | 10 | absurd-spesifik | kebohongan kecil / omong kosong pretensius | Bunyi menari yang sendiri terdengar seperti omong kosongnya; absurditas spesifik (ada kata untuk dusta kecil) menandingi absurditas defenestration. K2 tertahan: bunyi menari tapi citra/rasanya tipis dibanding flummox; muatan lebih ringan | TIDAK ADA (0/600) | 5 | 4 | 4 | 5 | 4 | 22 |
| 9 | oubliette | 9 | absurd-spesifik gelap | penjara bawah tanah berpintu jebakan di langit-langit ("tempat melupakan") | Absurditas arsitektur yang setara defenestration dan lebih gelap, tapi mendarat dua ketukan: bunyi misterius dulu, horor sesudah gloss — pola keterlambatan yang sama dengan kelemahan defenestration. K5 seri dengan defenestration (3), gagal syarat menang K5 | TIDAK ADA (0/600) | 5 | 4 | 5 | 5 | 3 | 22 |
| 10 | reliquary | 9 | benda konkret puitis | wadah penyimpan relik suci | Keindahan gelap + keanehan benda konkret, K4 segar. Tapi poros keindahan murni kalah di duel (moonbow 0–4) dan K5 lemah tanpa glosarium; tidak mengalahkan defenestration di K2 | TIDAK ADA (0/600) | 5 | 4 | 5 | 5 | 3 | 22 |

Catatan sensus: kata-kata yang ternyata sudah terpakai di 600 judul dan karena itu tidak dipilih antara lain catafalque, windfall, effulgence, kismet, quokka, frostwork, spatula, segfault (selain daftar jenuh di ANALISIS §5). Sepuluh kandidat di atas nol kemunculan, termasuk dalam judul campuran yang menyebut kata entry-nya.

### Penyaringan ke 3 terbaik

Urutan kriteria yang memutuskan: K2 dulu, lalu K3, K4, K5; byte untuk tie-break playoff.

- `flummox` (25) lolos mutlak: satu-satunya 5/5 di kelima kriteria.
- Kelompok 24: gardyloo, sundog, trebuchet, hornswoggle, blunderbuss. Di K3, sundog (4) kalah dari empat lainnya (5). Di antara yang K3=5 dan K5=4, byte memutuskan urutan: gardyloo 8 < trebuchet 9 < hornswoggle/blunderbuss 11. Kursi kedua: **gardyloo**.
- Kursi ketiga diperebutkan sundog vs trebuchet. K3 memilih trebuchet (5 > 4), tetapi syarat revisi adalah menang K5 melawan defenestration dan mengalahkan rate-nya: sundog K5=5 struktural (morfem transparan, tidak bergantung pengetahuan meme) dan 6 byte adalah tie-break terkuat di seluruh set; trebuchet K5 bergantung pada pengenalan objek/meme. Untuk kursi ketiga sebagai penantang rate, kemandirian struktural + byte lebih bernilai daripada selisih K3 satu poin. Kursi ketiga: **sundog**. Trebuchet menjadi alternate pertama bila salah satu dari tiga finalis gugur duplikat.

**Tiga terbaik: flummox, gardyloo, sundog.**

## 2. Head-to-head tertulis

### flummox vs defenestration
- K1: seri — keduanya satu kata kamus asli.
- K2: **flummox menang.** Flummox memperagakan kebingungannya dalam 2 suku kata dan menghantam sebelum definisi sempat diambil; defenestration menghantam sesudah gloss "melempar keluar jendela" diambil, dalam 5 suku kata. Kriteria ini secara harfiah berbunyi "lands in one breath" — flummox adalah satu napas, defenestration adalah satu napas plus satu glosarium. Saluran: flummox humor+kejutan+kuasa (kata kerja aktif: sesuatu yang dilakukan ke seseorang); defenestration humor+keanehan+kejutan tetapi tertunda.
- K3: seri — keduanya bermuatan penuh.
- K4: **flummox menang.** Defenestration adalah kata pertama yang diraih lapangan (×33 di sensus, status meme); flummox ×0 dan bukan kata pertama yang diraih siapa pun untuk punch kebingungan (lapangan meraih kerfuffle/discombobulated/bamboozled-type).
- K5: **flummox menang 5 vs 3.** Peragaan fonetik penuh vs nomina Latin buram.
- **Keputusan: flummox** (K2, diperkuat K4 dan K5; byte 7 vs 14).

### flummox vs gobsmacked
- K1: seri.
- K2: nyaris seri. Gobsmacked menghantam lewat tamparan badan (humor+kejutan); flummox lewat kekusutan pikiran yang diperagakan bunyi (humor+kejutan+kuasa kata kerja aktif). Gobsmacked unggul rasa fisik, flummox unggul kepadatan (2 suku kata vs 3, tanpa suku kata lemah).
- K3: seri.
- K4: **flummox menang.** Gobsmacked slang Inggris yang dikenal luas — diskon familiaritas inilah yang masuk akal menjelaskan seri 2–2 gobsmacked melawan defenestration; flummox tidak membawa diskon itu.
- K5: seri (5 vs 5).
- **Keputusan: flummox** (K4; byte 7 < 10). Flummox adalah punch gobsmacked tanpa diskon familiaritasnya, dalam 70% byte — persis celah rate yang ditinggalkan seri 2–2.

### gardyloo vs defenestration
- K1: seri.
- K2: **gardyloo menang.** Pertandingan cermin: absurditas jendela yang sama. Defenestration menamai perbuatannya dalam nomina Latin yang harus diterjemahkan dulu; gardyloo meneriakkan peringatannya — kontur gar-dee-LOO mendarat sebagai bunyi-perbuatan dalam satu napas, lalu gloss ("awas, air limbah turun!") memberi pukulan kedua berupa keanehan historis. Dua pukulan berurutan melawan satu pukulan tertunda.
- K3: seri.
- K4: **gardyloo menang besar.** ×0 vs ×33; sudut peringatan korban belum disentuh siapa pun di lapangan.
- K5: **gardyloo menang 4 vs 3.** Sebagai seruan ia menghantam sebagai teriakan bahkan sebelum gloss; defenestration tidak menghantam apa-apa sebelum gloss.
- **Keputusan: gardyloo** (K2+K4+K5; byte 8 vs 14).

### gardyloo vs gobsmacked
- K1: seri.
- K2: gardyloo unggul saluran — humor+kejutan+keanehan historis melawan humor+kejutan gobsmacked; gobsmacked unggul kecepatan (nol ketukan vs satu ketukan teriakan + pukulan gloss). Nyaris seri, cenderung gardyloo karena saluran ketiga.
- K3: seri.
- K4: **gardyloo menang** (×0, tak terduga; gobsmacked dikenal).
- K5: **gobsmacked menang 5 vs 4.**
- **Keputusan: gardyloo sebagai penantang defenestration** — margin K4 gardyloo atas defenestration lebih besar daripada margin K4 gobsmacked atas defenestration, dan rate defenestration dikalahkan di K4+K2, bukan di K5 semata. Gobsmacked tetap lebih aman melawan lapangan umum (K5 penuh), gardyloo lebih tajam melawan juara lapangan spesifik ini.

### sundog vs defenestration
- K1: seri.
- K2: **sundog menang.** Citra absurd transparan (anjing di samping matahari) terlihat seketika; defenestration menunggu gloss. Saluran sundog: keanehan+kejutan+keindahan.
- K3: defenestration unggul tipis (muatan absurdnya lebih kasar/berdaya daripada wonder sundog).
- K4: **sundog menang** (citra langit yang tidak diraih lapangan kata-indah).
- K5: **sundog menang 5 vs 3** (morfem transparan).
- **Keputusan: sundog** (K2+K4+K5 mengalahkan defenestration; byte 6 vs 14).

### sundog vs gobsmacked
- K1: seri.
- K2: **gobsmacked menang.** Pelajaran duel: poros punch mengalahkan poros citra (moonbow disapu 4–0). Absurditas "dog" pada sundog mempersempit jarak, tetapi tamparan gobsmacked tetap menghantam lebih keras dalam satu napas daripada wonder sundog.
- K3: gobsmacked menang (5 vs 4).
- K4: sundog menang.
- K5: seri.
- **Keputusan: gobsmacked.** Sundog mengalahkan defenestration tetapi kemungkinan kalah dari gobsmacked — karena itu sundog peringkat ketiga, bukan penantang utama. Nilai sundog adalah tie-break 6 byte dan K5 struktural bila playoff seri.

### flummox vs gardyloo (perebutan penantang utama)
- K1: seri.
- K2: **flummox menang tipis.** Nol ketukan (peragaan penuh seketika) melawan satu ketukan + pukulan gloss gardyloo. Gardyloo punya saluran keanehan historis ekstra, tetapi kriteria 2 menilai hantaman satu napas, dan flummox menyelesaikan hantamannya di dalam napas itu.
- K3: seri.
- K4: seri (keduanya ×0, sama-sama tak terduga).
- K5: **flummox menang 5 vs 4.**
- **Keputusan: flummox** (K2+K5; byte 7 < 8).

## 3. Keputusan

- **Penantang utama: `flummox`** — 7 byte (f-l-u-m-m-o-x), satu kata ASCII huruf kecil, tanpa tanda hubung. Skor 25/25. Bukti sensus: 0 kemunculan di 600 judul tersampel untuk slug ini (termasuk judul campuran penyebut kata). Mengalahkan defenestration di K2 (peragaan fonetik 2 suku kata sebelum definisi vs hantaman tertunda gloss 5 suku kata), K4 (×0 segar vs meme ×33 kata-pertama-lapangan), dan K5 (5 vs 3). Mengalahkan gobsmacked di K4 (tanpa diskon familiaritas slang) dan byte (7 < 10) — celah persis di tempat gobsmacked seri 2–2.
- **Cadangan: `gardyloo`** — 8 byte (g-a-r-d-y-l-o-o), satu kata ASCII huruf kecil. Skor 24/25, sensus 0/600. Keluarga berbeda dari penantang utama (absurd-spesifik cermin-jendela vs punch bunyi), sehingga cadangan menutup risiko duplikat di luar sampel tanpa mengorbankan keunggulan atas defenestration (menang K2+K4+K5 melawannya). Dipakai hanya bila koordinator menemukan flummox ternyata duplikat di luar sampel 600.
- Peringkat ketiga: `sundog` (6 byte, 24/25, sensus 0/600) — mengalahkan defenestration di K2+K4+K5 dan memegang tie-break byte terkuat, tetapi kalah K2 dari gobsmacked menurut pelajaran duel poros punch > poros citra. Alternate pertama di luar tiga besar: `trebuchet` (9 byte, 24/25, sensus 0/600).

## 4. Risiko residu

Sensus = 600 judul terbaru dari 1.677 submission; 155 judul berupa nama kompetisi menyembunyikan kata aslinya, dan 1.077 submission lebih tua tidak tersampel. Risiko flummox/gardyloo/sundog sudah dipakai di bagian tak terlihat itu kecil: ketiganya kata langka yang bukan kata pertama yang diraih siapa pun, dan nol kemunculan di 600 judul terbaru yang memuat puluhan kata langka lain (catafalque, effulgence, windfall, kismet, quokka semua muncul — ketiganya tidak). Cadangan beda keluarga (gardyloo) dan alternate (trebuchet) menutup risiko itu berlapis.

Rekomendasi ke koordinator: ganti entry dari `moonbow`/`gobsmacked` menjadi `flummox` (penantang), simpan `gardyloo` sebagai Force_Last. Keputusan submit tetap milik koordinator/Bos.

## Keputusan koordinator (4 Des 2026, run 05:48)
Duel proxy putaran 2 (60 verdict): flummox/gardyloo/sundog semuanya kalah 0-4 dari defenestration dan 0-4 dari gobsmacked; incumbent menyapu penantang. Putaran 1 (60 verdict): gobsmacked vs referensi 14-2 (defenestration seri 2-2), H2H gobsmacked 4-0 atas moonbow. **Entry final: gobsmacked** (swap koordinator diterapkan ke main.ts + README). Reserve Force_Last: moonbow (7B, vs defenestration 2-2). Konfirmasi GLM gobsmacked vs defenestration wajib dicoba lagi saat Multos pulih, sebelum submit pasca-ACC.
