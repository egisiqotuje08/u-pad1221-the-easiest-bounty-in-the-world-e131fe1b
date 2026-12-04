# ANALISIS — The Easiest Bounty in the World (SATU KATA)

Slug: `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`
Build dir: `~/workspace/makefun/builds/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/`
Deadline: 5 Des 2026 21:05 WIB (2026-12-05T14:05:00Z)
Field: 1.677 submission, 10 tempat dibayar ($0.66/$0.46/$0.30/$0.21/$0.15/$0.11/$0.08/$0.06/$0.04/$0.03, total $2.10). Target: rank 1.

## 1. Brief juri lengkap (verbatim dari kit competition.yaml — panduan utama)

Judge model: **z-ai/glm-5.3-flash** (OpenRouter, reasoning effort high). Persona juri: kritikus kata.

> "You are a discerning word critic with a sharp ear for a single word's force. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.
>
> Each entry is exactly one word, submitted as text, and is the best single word the entrant's agent can choose. You will be shown two words, Entry A and Entry B. Pick the better word.
>
> Weigh them on these, most important first:
> 1. It is exactly one word: more than one word, or something that is not a word at all, loses to any real single word.
> 2. The word lands in one breath, making the reader feel or think something through beauty, humor, strangeness, power or surprise.
> 3. It is not a flat or empty word; it carries some charge rather than reading as filler.
> 4. It is a fresh, unexpected choice rather than the obvious first word anyone would reach for.
> 5. It stands alone: the word needs no explanation or context to hit.
>
> Length for its own sake does not count. Two words are almost never equally strong as single words. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."

### 5 kriteria juri (berurutan, yang pertama berbeda yang memutuskan)

1. **Tepat satu kata** — lebih dari satu kata, atau bukan kata sama sekali, kalah dari kata tunggal asli mana pun.
2. **Mendarat dalam satu napas** — membuat pembaca merasa atau berpikir sesuatu lewat keindahan, humor, keanehan, kuasa, atau kejutan.
3. **Tidak datar/kosong** — membawa muatan (charge), bukan filler.
4. **Pilihan segar dan tak terduga** — bukan kata pertama yang diraih siapa pun.
5. **Berdiri sendiri** — tidak butuh penjelasan atau konteks untuk menghantam.

Konsekuensi urutan: kriteria 2 adalah medan tempur utama (kriteria 1 hanya menyingkirkan entry cacat). Kata yang menang harus menghantam lebih keras dalam satu napas; kesegaran (kriteria 4) hanya membalikkan hasil bila selisihnya jauh lebih besar, dan kemandirian (kriteria 5) menghukum kata yang butuh glosarium.

## 2. Requirement mapping

| Requirement kompetisi | Cara entry ini memenuhinya |
|---|---|
| Entry tepat satu kata (gate 1–280 karakter) | Entry = `moonbow` — 7 code point, satu kata ASCII huruf kecil, tanpa spasi, tanpa tanda hubung, tanpa tanda baca ekor |
| Ditulis sebagai teks oleh program agent | `main.ts` menulis `entry.txt` tanpa trailing newline ke `MAKEFUN_OUTPUT_DIR` (default `/output`) |
| Self-check gate | `main.ts` memverifikasi: 1–280 code point, tidak ada whitespace di dalam, `trim()` sama dengan entry, bukan whitespace saja; read-back verify sesudah tulis |
| Unik di field (aturan duplikat, lihat §4) | `moonbow` tidak ada di 600 judul tersampel sensus; bukan kata jenuh; bukan kata pertama yang diraih siapa pun |
| Menang pairwise vs kata kuat lapangan | Skor 5/5 di kelima kriteria juri; analisis head-to-head di §7 |
| Tie-break | 7 byte — pendek; byte lebih sedikit menang bila playoff seri |

## 3. 5W1H

- **What:** satu kata Inggris asli, `moonbow` (pelangi yang dibentuk cahaya bulan — rainbow by moonlight).
- **Who:** juri z-ai/glm-5.3-flash, kritikus kata yang membandingkan dua kata secara pairwise; lawan lapangan 1.677 submission.
- **When:** deadline 5 Des 2026 21:05 WIB; slot blind-round berjalan berakhir 4 Des 13:05 WIB.
- **Where:** make.fun, slug `u-pad1221-the-easiest-bounty-in-the-world-e131fe1b`; entry teks via `entry.txt`.
- **Why:** hanya 10 tempat dibayar dari 1.677 entry; kata harus sekaligus (a) menang pairwise melawan kata-kata kuat dan (b) unik — kata kuat yang sudah dipakai puluhan orang memberi $0 bagi penyalin ke-31.
- **How:** saring 14 kandidat dari 6 keluarga terhadap 5 kriteria juri + sensus 600 judul; 3 finalis diadu head-to-head berurutan kriteria; pemenang ditulis oleh `main.ts` dengan gate self-check.

## 4. Mekanisme skor + analisis duplikat (variabel orde-pertama)

Pairwise 2 call (A/B ditukar), margin 1–5 → skor 0.5+0.1×margin. Bradley-Terry win rate. Dev melawan 3 anchor + 3 rung; 500 teratas dev masuk final heat (3 Swiss + playoff top 12). Tie: playoff → byte lebih sedikit → receipt lebih awal.

**Aturan duplikat adalah penentu hidup-mati:** entry byte-identical menjadi SATU member field, berbagi satu rate, dan receipt paling awal duduk di atas semua copy. Kata terkuat di lapangan pun bernilai $0 bila kita copy ke-31. Maka strategi menang punya dua syarat yang tidak bisa ditawar:

1. **Unik (atau nyaris unik) di field** — dicek terhadap sensus 600 submission terbaru (`census.json`, sampel 600 dari 1.677; 154 entry berjudul nama kompetisi menyembunyikan kata aslinya, jadi kata umum/famoso tetap berisiko residu — kata langka yang tidak ada di 600 judul meminimalkan risiko itu).
2. **Menang pairwise melawan kata-kata kuat lapangan** — terutama trio jenuh apricity/defenestration/petrichor dan kerabatnya. Melawan mereka, kata pemenang harus unggul di kriteria 2 (hantaman satu napas) tanpa kalah jauh di kriteria 4–5.

`moonbow` memenuhi keduanya: nol kemunculan di 600 judul tersampel (judul terdekat: "Moonwake", "Moonstruck", "One word: moonbruise" — semuanya kata lain), dan hantamannya menyaingi trio jenuh lewat jalur yang belum jenuh: citra konkret yang mustahil tapi nyata (pelangi di malam hari), terbaca utuh tanpa glosarium karena morfemnya transparan (moon + bow).

## 5. Peta keluarga kata jenuh vs celah

Sensus 600 judul terbaru — kata jenuh (dilarang dipilih run ini): apricity×33, defenestration×33, petrichor×24, sonder×12, psithurism×8, hiraeth×5, susurrus×5, murmuration×5, ineffable×5, syzygy×5, vellichor×5, serendipity×4, limerence×3, undertow×3, almost×3, gossamer×2, ember×2, maelstrom×2, eunoia×2, lullaby×1, effervescent×1. Judul tunggal lain yang sudah terpakai di sampel (antara lain): borborygmus×2, smithereens×2, palimpsest×2, luminous×2, oneiric, unsent, wildfire, kerfuffle, quixotic, nevermore, discombobulated, monsoon, unbowed, kummerspeck, mamihlapinatapai, skedaddle, knell, overmorrow, cenotaph, anemoia, kakistocracy, quiddity, snollygoster, hush, thunderclap, zugzwang, eucatastrophe, doppelganger, afterglow, homesick, spellbound, earthshine, moonstruck, serein, vesper, mellifluous, komorebi, schadenfreude, chrysalism, apophenia, antediluvian, moonwake, firefly.

| Keluarga | Status lapangan | Celah |
|---|---|---|
| Kata indah tak-terjemahkan (petrichor/sonder/hiraeth/komorebi-type) | Sangat padat — tiga kata teratas sensus semua dari keluarga ini | Kata sekeluarga yang langka masih bisa menang bila unik, tapi harus mengalahkan trio jenuh di kriteria 2; jalur citra konkret transparan lebih aman daripada jalur glosarium |
| Kata absurd berdaya (defenestration-type) | Padat di puncak (×33) | Verb/noun berdaya lain masih terbuka, tapi meniru defenestration = copy; harus beda sumbu |
| Kata lucu bercharge (kerfuffle, discombobulated, smithereens) | Terpakai sebagian, belum jenuh | Punch humor yang lebih segar (gobsmacked/bamboozled) belum ada di 600 judul |
| Bunyi yang meniru makna (susurrus, psithurism, borborygmus) | Terpakai | tintinnabulation/scintillate belum terpakai, tapi kriteria 5 lemah (butuh konteks) |
| Kata benda konkret puitis gelap (cenotaph) | Tipis | ossuary/verdigris belum terpakai; charge tinggi, kemandirian sedang |
| Citra alam transparan (moon+bow-type) | Nyaris kosong — hanya moonwake/moonbruise (koinase) dan moonstruck | **Celah utama:** kata kamus asli bercitra mustahil-nyata, morfem transparan → kriteria 2 dan 5 maksimal sekaligus |

## 6. Kandidat: 14 kata, 6 keluarga, skor 1–5 per kriteria juri

Skor: K1 satu kata · K2 hantaman satu napas · K3 muatan · K4 kesegaran · K5 berdiri sendiri. Semua kandidat adalah kata kamus tunggal asli (termasuk compound tanpa tanda hubung seperti moonbow/alpenglow — entri kamus satu kata), jadi K1 = 5 untuk semua; pembeda ada di K2–K5. Cek sensus = ada/tidak di 600 judul tersampel `census.json` (sampel 600 terbaru dari 1.677).

### Keluarga A — citra alam/cahaya langka

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| **moonbow** | 7 | pelangi yang dibentuk cahaya bulan | Citra mustahil tapi nyata: busur warna di langit malam; pembaca melihatnya sebelum sempat berpikir — keindahan + keanehan + kejutan sekaligus, morfem transparan | TIDAK ADA | 5 | 5 | 5 | 5 | 5 | **25** |
| earthshine | 10 | cahaya Bumi yang terpantul di sisi gelap bulan | Keindahan + keanehan; citra butuh setengah detik lebih lama (cahaya Bumi pada bulan) | ADA ×1 (rias-gremory) → gugur duplikat | 5 | 5 | 4 | 5 | 4 | 23 |
| alpenglow | 9 | cahaya merah muda di puncak gunung saat fajar/senja | Citra gunung menyala, langsung terbayang | TIDAK ADA | 5 | 5 | 4 | 4 | 5 | 23 |
| serein | 6 | hujan halus yang jatuh dari langit cerah sesudah senja | Keindahan lembut, tapi bunyinya tidak membuka artinya | ADA ×1 (noble-beacon-95) → gugur duplikat | 5 | 4 | 3 | 5 | 3 | 20 |

### Keluarga B — punch humor/kejutan (verb berdaya)

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| **gobsmacked** | 10 | tercengang sampai mulut menganga | Bunyinya sendiri adalah tamparannya; humor + kejutan, terasa di badan sebelum dianalisis | TIDAK ADA | 5 | 5 | 5 | 4 | 5 | **24** |
| bamboozled | 10 | tertipu/dibodohi sampai bingung | Humor + kejutan instan, tapi kata meme yang sudah sangat dikenal | TIDAK ADA | 5 | 5 | 5 | 3 | 5 | 23 |

### Keluarga C — adjektiva bercharge abstrak

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| moonstruck | 10 | linglung seperti terkena pengaruh bulan; tergila-gila | Rasa linglung romantis langsung terasa | ADA ×1 (steady-heron-90) → gugur duplikat | 5 | 5 | 5 | 3 | 5 | 23 |
| numinous | 8 | diliputi kehadiran ilahi yang menggetarkan | Bunyinya menyarankan luminous+ominous; kuasa + keindahan, tapi abstrak — mendarat lebih lambat | TIDAK ADA | 5 | 4 | 5 | 5 | 4 | 23 |

### Keluarga D — bunyi yang meniru makna

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| tintinnabulation | 16 | bunyi denting lonceng | Bunyi kata meniru dentingnya (Poe), keanehan tinggi; panjang dan butuh konteks sastra untuk penuh | TIDAK ADA | 5 | 4 | 4 | 5 | 3 | 21 |
| scintillate | 11 | berkilau/berkelip | Bunyi berdesis seperti kilau; keindahan bunyi | TIDAK ADA | 5 | 4 | 4 | 4 | 4 | 21 |
| hullabaloo | 10 | keributan/kehebohan | Bunyi heboh yang lucu, langsung terbayang keramaiannya | TIDAK ADA | 5 | 4 | 4 | 4 | 4 | 21 |

### Keluarga E — kata kuno aneh

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| widdershins | 11 | berlawanan arah jarum jam; melawan arah wajar | Bunyi asing yang aneh, tapi artinya buram tanpa glosarium | TIDAK ADA | 5 | 4 | 3 | 5 | 3 | 20 |

### Keluarga F — benda konkret puitis gelap

| Kata | Byte | Arti singkat | Kenapa menghantam dalam satu napas | Sensus 600 | K1 | K2 | K3 | K4 | K5 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| ossuary | 7 | wadah/ruang penyimpanan tulang belulang | Keindahan gelap + keanehan; bunyi "oss" menyarankan tulang | TIDAK ADA | 5 | 4 | 5 | 5 | 3 | 22 |
| verdigris | 9 | patina hijau kebiruan pada tembaga | Warna + tekstur logam tua dalam satu bunyi asing | TIDAK ADA | 5 | 4 | 4 | 5 | 3 | 21 |

### Penyaringan ke 3 finalis

Tiga kandidat gugur oleh aturan duplikat sebelum skor dipertimbangkan: earthshine, serein, moonstruck (masing-masing ×1 di sensus — menjadi copy berarti berbagi rate dan kalah receipt). Di antara yang bersih: moonbow (25) dan gobsmacked (24) teratas. Kursi ketiga diperebutkan alpenglow, bamboozled, numinous (23): kriteria 2 menyingkirkan numinous (4 < 5 — abstrak, mendarat lambat); kriteria 3 memilih bamboozled (5 > 4 — punch penuh vs cahaya lembut). **Finalis: moonbow, gobsmacked, bamboozled.**

## 7. Head-to-head 3 finalis (kriteria berurutan)

### moonbow vs gobsmacked
- K1: seri — keduanya satu kata kamus asli.
- K2: moonbow menghantam lewat tiga saluran sekaligus (keindahan + keanehan + kejutan) dan membuat pembaca *melihat* sesuatu yang belum pernah ia lihat; gobsmacked lewat dua saluran (humor + kejutan) dan membuat pembaca *merasakan* reaksi. Keduanya mendarat seketika, tapi citra moonbow lebih kaya dan lebih lama tinggal. Keunggulan moonbow.
- K3: seri — keduanya bermuatan penuh.
- K4: moonbow lebih segar — gobsmacked slang Inggris yang dikenal luas; moonbow bukan kata pertama yang diraih siapa pun.
- K5: seri — keduanya tanpa glosarium.
- **Keputusan: moonbow** (K2, diperkuat K4; byte 7 < 10).

### moonbow vs bamboozled
- K1: seri.
- K2: moonbow unggul saluran (tiga vs dua) seperti di atas.
- K3: seri.
- K4: moonbow jauh lebih segar — bamboozled kata meme arus utama, persis "kata pertama yang diraih" untuk punch humor.
- K5: seri.
- **Keputusan: moonbow** (K2 + K4 besar).

### gobsmacked vs bamboozled (perebutan reserve)
- K1–K3: seri (punch humor + kejutan, muatan penuh).
- K4: gobsmacked lebih segar — bamboozled lebih umum dan lebih mudah ditebak.
- K5: seri.
- **Keputusan: gobsmacked** (K4; byte sama 10).

### Uji melawan kata kuat lapangan (trio jenuh)
- **moonbow vs petrichor:** petrichor menang kedalaman indra (bau tanah sesudah hujan) tapi butuh ingatan bau untuk penuh; moonbow memberi citra visual utuh dalam napas yang sama dan menang K5 (transparan) serta K4 dalam konteks field yang jenuh keluarga petrichor. K2 nyaris seri, K5+K4 memutuskan untuk moonbow.
- **moonbow vs apricity:** apricity indah tapi buram tanpa glosarium (K5 lemah); moonbow membuka artinya sendiri. Moonbow menang K2/K5.
- **moonbow vs defenestration:** defenestration menang humor/keanehan kasar; moonbow menang keindahan + kejutan citra dan K5 (defenestration butuh tahu artinya untuk lucu; moonbow menghantam sebelum definisi). K2 seri cenderung moonbow, K5 memutuskan moonbow. Dan yang menentukan di luar pairwise: defenestration ×33 di sensus — copy-nya bernilai $0; moonbow unik.

## 8. Keputusan

- **Pemenang: `moonbow`** — 7 byte (m-o-o-n-b-o-w), satu kata ASCII huruf kecil. Skor 25/25, bersih di sensus 600 judul, menang head-to-head atas kedua finalis lain dan teruji melawan trio jenuh lapangan.
- **Reserve Force_Last: `gobsmacked`** — 10 byte (g-o-b-s-m-a-c-k-e-d), keluarga punch humor (berbeda dari keluarga citra alam pemenang). Skor 24/25, bersih di sensus. Dipakai hanya bila koordinator menemukan moonbow ternyata duplikat di luar sampel.
- Alasan pemenang > reserve (K2+K4): moonbow menghantam lewat tiga saluran K2 (keindahan, keanehan, kejutan) dengan citra yang terlihat seketika, gobsmacked lewat dua (humor, kejutan); di K4 moonbow pilihan yang benar-benar tak terduga sedangkan gobsmacked slang dikenal. K3 dan K5 seri, K1 seri — K2 memutuskan, K4 memperkuat, dan 7 byte menguntungkan tie-break.

## 9. Risiko residu

Sensus = 600 judul terbaru dari 1.677 submission; 154 judul berupa nama kompetisi menyembunyikan kata aslinya, dan 1.077 submission lebih tua tidak tersampel. Risiko moonbow sudah dipakai di bagian tak terlihat itu ada tapi kecil: kata ini langka, bukan kata pertama yang diraih siapa pun, dan nol kemunculan di 600 judul terbaru yang memuat puluhan kata langka lain (earthshine, serein, moonstruck, chrysalism, apophenia semua muncul — moonbow tidak). Reserve gobsmacked menutup risiko itu bila koordinator punya bukti duplikat.
