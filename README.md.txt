# PopDEX Explorer

Versi paket ini dibuat ulang mengikuti tampilan versi asli PopDEX Explorer di Muse: layar pembuka krem logo + Rubik, menu lima tab beraksen warna per fungsi, hero MegaPop berbanner lavender dengan lacak wallet di dalam hero, hasil Epoch terakhir dengan ubin Pop Hash dan bar tier, semua Epoch berbentuk kartu, Cek Tiket, Vault, Market, profil wallet dengan aktivitas 30 hari, Statistik Akun, dan pembukuan Uang Masuk/WD/Fees/Pembukuan. Batas versi statis tetap sama: data wallet/Vault/Market bisa lewat perantara publik karena API PopDEX menolak panggilan lintas situs, poin ambassador dan papan peringkat pemenang per wallet tidak tersedia dari sumber publik lintas situs.

## Bahasa Indonesia

Penjelajah publik untuk MegaPop dan wallet PopDEX. Orang bisa membuka halamannya, melihat kumpulan hadiah MegaPop dan riwayat Epoch, melacak wallet tanpa menghubungkan wallet, mengecek tiket, melihat Vault, dan melihat daftar Market. Pilihan bahasa Indonesia dan Inggris tersedia penuh. Order terbuka tidak ditampilkan.

Dibuat dengan bantuan AI (vibe coding): pemilik project mengarahkan fitur, tampilan, dan koreksinya; AI menulis kodenya. Project ini bukan produk resmi PopDEX.

### Berkas

- `index.html` — halaman utama dan layar pembuka logo PopDEX dengan Rubik kecil.
- `style.css` — tampilan.
- `app.js` — seluruh logika dan pengambilan data publik.
- `assets/logo.jpg` — logo PopDEX.
- `LICENSE` — lisensi kode.
- `.nojekyll` — penanda agar GitHub Pages menyajikan berkas apa adanya.

### Cara unggah ke GitHub dari HP

1. Buka github.com di peramban HP dan masuk ke akunmu.
2. Buat repositori baru, misalnya bernama `popdex-explorer`. Pilih publik.
3. Di repositori baru, pilih **Add file → Upload files**.
4. Unggah `index.html`, `style.css`, `app.js`, `README.md`, `LICENSE`, dan `.nojekyll`.
5. Buat folder `assets` lewat **Add file → Create new file**, ketik `assets/logo.jpg` sebagai nama, lalu unggah `logo.jpg` ke folder itu. Bila unggahan folder dari HP sulit, unggah `logo.jpg` dulu lalu pindahkan namanya menjadi `assets/logo.jpg` lewat menu ubah nama berkas.
6. Tekan **Commit changes**.

### Cara mengaktifkan GitHub Pages

1. Di repositori, buka **Settings → Pages**.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih cabang `main` dan folder `/ (root)`, lalu simpan.
4. Tunggu beberapa menit. Alamat halamannya berbentuk `https://namaakun.github.io/popdex-explorer/`.
5. Bagikan alamat itu; orang lain bisa langsung mencobanya tanpa memasang apa pun.

### Fitur

- Beranda MegaPop: Epoch berjalan, kumpulan hadiah, hitung mundur undian, tingkat hadiah, riwayat Epoch dan detailnya.
- Lacak wallet: nilai akun, posisi terbuka, aktivitas 30 hari, statistik akun, pembukuan arus kas per kategori Uang Masuk, WD, Fees, dan Pembukuan, trade terakhir, Pop Ticket dan reward MegaPop yang bisa diklaim.
- Cek tiket: nomor 6 digit terhadap nomor menang Epoch, atau cek jumlah tiket memakai alamat wallet.
- Vault: total dana, harga per bagian, APR, total bagian, PnL sepanjang masa, posisi terbuka Vault.
- Market: daftar market futures dengan harga, perubahan 24 jam, volume, open interest, dan funding rate, bisa dicari dan diurutkan.
- Daftar pantauan tersimpan lokal di peramban pengunjung dan mulai kosong. Tidak ada alamat pribadi di dalam kode.

### Opsional: perantara milik sendiri agar lebih andal

Perantara publik kadang lambat atau putus. Untuk hasil yang lebih andal, buat perantara gratis milikmu sendiri di Cloudflare Workers, lalu isi alamatnya pada `CUSTOM_PROXY` di baris atas `app.js`.

1. Daftar gratis di dash.cloudflare.com, buka **Workers & Pages → Create → Worker**, beri nama misalnya `popdex-proxy`, lalu **Deploy**.
2. Buka **Edit code**, hapus isi bawaan, tempel kode ini, lalu **Deploy** lagi:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url).searchParams.get("url");
    if (!url || !url.startsWith("https://api.popdex.xyz/")) {
      return new Response("Forbidden", { status: 403 });
    }
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", "*");
    return new Response(res.body, { status: res.status, headers });
  }
};
```

3. Salin alamat Worker, misalnya `https://popdex-proxy.namaakun.workers.dev`, lalu di `app.js` ubah `const CUSTOM_PROXY = "";` menjadi alamat itu.
4. Unggah ulang `app.js` ke GitHub. Perantara ini hanya meneruskan permintaan ke API PopDEX dan tidak menyimpan data.

### Batas versi statis

- API publik PopDEX tidak mengizinkan panggilan lintas situs dari peramban. Bila panggilan langsung ditolak, halaman mengambil data lewat perantara publik AllOrigins atau CodeTabs. Alamat wallet yang diketik pengunjung ikut terkirim ke perantara itu, jadi jangan memasukkan alamat yang ingin dirahasiakan. Jangan pernah memasukkan frasa benih atau kunci pribadi; halaman ini tidak pernah memintanya.
- Data MegaPop dibaca langsung dari kontrak MegaPop PopDEX di rantai, jadi bagian itu tidak melewati perantara.
- Poin dan status ambassador tidak bisa dibaca dari versi statis karena layanannya menolak panggilan lintas situs dan tidak ada jalur cadangan yang andal. Bagian itu ditandai tidak tersedia, tanpa angka karangan.
- Riwayat trade publik hanya 90 hari terakhir. Pembukuan dibaca per jendela 90 hari. Wallet yang sangat aktif diagregasi dari catatan terbaru yang berhasil diambil, jadi totalnya bisa terpotong.
- Daftar pemenang per wallet dan nomor tiket menang per orang tidak tersedia dari data publik yang bisa dibaca versi statis; yang ditampilkan adalah nomor menang, jumlah tiket menang, jumlah pemenang, dan pembayaran per tingkat.
- Angka mengikuti data publik PopDEX saat halaman dibuka dan bisa berubah.

---

## English

A public explorer for MegaPop and PopDEX wallets. Anyone can open the page, see the MegaPop prize pool and epoch history, track a wallet without connecting one, check tickets, view the Vault, and browse Markets. Full Indonesian and English language options are included. Open orders are not shown.

Built with AI assistance (vibe coding): the project owner directed the features, design, and corrections; AI wrote the code. This project is not an official PopDEX product.

### Files

- `index.html` — the main page and the PopDEX logo splash screen with a small cube.
- `style.css` — styling.
- `app.js` — all logic and public data fetching.
- `assets/logo.jpg` — the PopDEX logo.
- `LICENSE` — code license.
- `.nojekyll` — tells GitHub Pages to serve the files as they are.

### Uploading to GitHub from a phone

1. Open github.com in your phone browser and sign in.
2. Create a new repository, for example named `popdex-explorer`. Make it public.
3. In the new repository, choose **Add file → Upload files**.
4. Upload `index.html`, `style.css`, `app.js`, `README.md`, `LICENSE`, and `.nojekyll`.
5. Create the `assets` folder through **Add file → Create new file**, type `assets/logo.jpg` as the name, then upload `logo.jpg` into that folder. If folder upload is awkward on your phone, upload `logo.jpg` first and rename it to `assets/logo.jpg` through the file rename menu.
6. Press **Commit changes**.

### Enabling GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then save.
4. Wait a few minutes. The page address looks like `https://youraccount.github.io/popdex-explorer/`.
5. Share that address; anyone can try it right away without installing anything.

### Features

- MegaPop home: current epoch, prize pool, draw countdown, prize tiers, epoch history and details.
- Wallet tracking: account value, open positions, 30-day activity, account statistics, a cash-flow ledger grouped into Money In, Withdrawals, Fees, and Ledger, recent trades, Pop Tickets, and claimable MegaPop rewards.
- Ticket check: a 6-digit number against an epoch winning number, or ticket count by wallet address.
- Vault: total funds, price per share, APR, total shares, all-time PnL, and Vault open positions.
- Markets: futures markets with price, 24h change, volume, open interest, and funding rate, searchable and sortable.
- The watchlist is stored locally in each visitor's browser and starts empty. No private addresses are included in the code.

### Optional: your own relay for better reliability

Public relays are sometimes slow or down. For a more reliable result, create your own free relay on Cloudflare Workers, then put its address in `CUSTOM_PROXY` near the top of `app.js`.

1. Sign up for free at dash.cloudflare.com, open **Workers & Pages → Create → Worker**, name it for example `popdex-proxy`, then **Deploy**.
2. Open **Edit code**, delete the default code, paste this code, then **Deploy** again:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url).searchParams.get("url");
    if (!url || !url.startsWith("https://api.popdex.xyz/")) {
      return new Response("Forbidden", { status: 403 });
    }
    const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", "*");
    return new Response(res.body, { status: res.status, headers });
  }
};
```

3. Copy the Worker address, for example `https://popdex-proxy.youraccount.workers.dev`, then in `app.js` change `const CUSTOM_PROXY = "";` to that address.
4. Re-upload `app.js` to GitHub. This relay only forwards requests to the PopDEX API and stores nothing.

### Static version limits

- The PopDEX public API does not allow cross-site browser calls. When a direct call is blocked, the page fetches data through the public AllOrigins or CodeTabs relay. Any wallet address a visitor types is sent to that relay, so do not enter an address you want to keep private. Never enter a seed phrase or private key; this page never asks for one.
- MegaPop data is read directly from the PopDEX MegaPop contract on-chain, so that part does not pass through a relay.
- Ambassador points and status cannot be read from the static version because that service rejects cross-site calls and there is no reliable fallback route. That section is marked unavailable, with no invented numbers.
- Public trade history covers only the last 90 days. The ledger is read in 90-day windows. Very active wallets are aggregated from the newest records that could be fetched, so totals may be truncated.
- Per-wallet winner lists and individual winning ticket numbers are not available from public data the static version can read; it shows the winning number, winning ticket count, winner count, and payout per tier.
- Figures follow PopDEX public data at the moment the page is opened and can change.
