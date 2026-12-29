"use strict";
/* PopDEX Explorer — versi statis untuk GitHub Pages.
   Data publik PopDEX dibaca langsung dari peramban pengunjung.
   Tidak ada kunci, token, atau alamat pribadi di dalam berkas ini. */

const API = "https://api.popdex.xyz/api/v1";
const RPC = "https://api.popdex.xyz/api/v1/web3/rpc";
const MEGAPOP = "0x0000000000000000000000000000000000001013";
const VAULT_WALLET = "0xffffffffffffffffffffffffffffffffffffffff";

/* ---------- Bahasa: satu bahasa utuh per pilihan ---------- */
const T = {
  id: {
    home: "Beranda", wallet: "Wallet", ticket: "Cek Tiket", vault: "Vault", market: "Market",
    loading: "Memuat…", retry: "Coba lagi", loadError: "Data gagal dimuat. Periksa koneksimu lalu coba lagi.",
    currentEpoch: "Epoch berjalan", prizePool: "Kumpulan hadiah", drawIn: "Undian dalam",
    days: "Hari", hours: "Jam", minutes: "Menit", seconds: "Detik",
    tiers: "Tingkat hadiah", match: "Digit cocok", prize: "Hadiah", ofPool: "dari kumpulan hadiah",
    epochHistory: "Riwayat Epoch", epoch: "Epoch", status: "Status", winningNumber: "Nomor menang",
    winningTickets: "Tiket menang", winners: "Pemenang", paidOut: "Total dibayar", pool: "Kumpulan hadiah",
    statusAccumulating: "Berjalan", statusPending: "Menunggu undian", statusDrawing: "Sedang diundi", statusPaid: "Sudah diundi",
    searchWallet: "Lacak wallet PopDEX", walletPlaceholder: "Tempel alamat wallet 0x…",
    track: "Lacak", watchlist: "Wallet pantauan", watchEmpty: "Belum ada wallet pantauan. Lacak satu wallet lalu tambahkan ke pantauan.",
    addWatch: "Tambah ke pantauan", removeWatch: "Hapus dari pantauan",
    invalidAddress: "Alamat wallet tidak valid. Harus diawali 0x dan berisi 42 karakter.",
    accountValue: "Nilai akun", available: "Margin tersedia", unrealized: "PnL belum terealisasi",
    positions: "Posisi terbuka", noPositions: "Tidak ada posisi terbuka.",
    marketCol: "Market", side: "Arah", size: "Ukuran", entry: "Harga masuk", mark: "Harga sekarang",
    leverage: "Leverage", liqPrice: "Harga likuidasi", pnl: "PnL",
    activity30: "Aktivitas 30 hari", activeToday: "Aktif hari ini", notActiveToday: "Belum aktif hari ini",
    activeDays: "hari aktif dari 30", streak: "Rentetan sekarang", longestStreak: "Rentetan terpanjang",
    lastActive: "Terakhir aktif", trades: "trade", volume: "Volume",
    accountStats: "Statistik akun", rangeDay: "1 Hari", rangeWeek: "1 Minggu", rangeMonth: "1 Bulan", rangeAll: "Semua",
    cashflow: "Pembukuan arus kas", moneyIn: "Uang Masuk", moneyOut: "WD", fees: "Fees", ledger: "Pembukuan",
    transactions: "transaksi", noRecords: "Tidak ada catatan pada rentang ini.",
    recentTrades: "Trade terakhir", time: "Waktu", price: "Harga", qty: "Jumlah", fee: "Fee",
    megapopWallet: "MegaPop wallet ini", ticketsOwned: "Pop Ticket epoch ini", claimable: "Reward bisa diklaim",
    ambassador: "Poin dan status ambassador",
    ambassadorUnavailable: "Data ambassador gagal dimuat saat ini. Coba muat ulang halaman ini.",
    ambChecking: "Mengecek status ambassador alamat ini…",
    ambNotRegistered: "Bukan ambassador",
    ambNotRegisteredDesc: "Alamat ini belum terdaftar di program ambassador PopDEX, jadi belum punya poin ambassador. Poin hanya dihitung untuk wallet yang didaftarkan saat mendaftar dan sudah disetujui.",
    ambPending: "Sedang ditinjau", ambRejected: "Tidak disetujui",
    ambPendingDesc: "Alamat ini sudah mendaftar jadi ambassador, tapi masih menunggu peninjauan tim PopDEX. Poin baru mulai dihitung setelah disetujui.",
    ambRejectedDesc: "Pendaftaran ambassador alamat ini tidak disetujui, jadi tidak ada poin yang dihitung.",
    ambActive: "Ambassador aktif", ambMultiplier: "pengali hadiah",
    ambTotalPoints: "Total poin", ambEpoch: "Epoch", ambRank: "Peringkat", ambOf: "dari",
    ambThisWeek: "Poin minggu ini", ambContent: "Dari konten", ambTask: "Dari task",
    ambTrading: "Dari trading", ambInvite: "Dari invite", ambPoints: "poin",
    ambFeaturedIncl: "termasuk bonus featured", ambCash: "Layak cash pool",
    ticketCheck: "Cek tiket menang", ticketNumber: "Nomor tiket 6 digit", check: "Cek",
    ticketByWallet: "Cek pakai wallet", chooseEpoch: "Pilih Epoch",
    matchedDigits: "digit cocok di posisi yang sama", youWin: "Tiket ini menang", noWin: "Tiket ini belum menang",
    invalidTicket: "Nomor tiket harus tepat 6 digit angka.",
    epochNotDrawn: "Epoch ini belum diundi, jadi nomor menangnya belum ada.",
    vaultTitle: "PopDEX Liquidity Vault", tvl: "Total dana Vault", nav: "Harga per bagian",
    apr: "APR", totalShares: "Total bagian", allTimePnl: "PnL sepanjang masa",
    vaultPositions: "Posisi terbuka Vault", lockDays: "hari masa kunci",
    marketTitle: "Market", searchMarket: "Cari market…", change24: "Perubahan 24 jam",
    volume24: "Volume 24 jam", openInterest: "Open interest", funding: "Funding rate",
    sortVolume: "Urut volume", sortChange: "Urut perubahan", sortName: "Urut nama",
    dataLimits: "Batas data: riwayat trade publik 90 hari terakhir; pembukuan dibaca per 90 hari; agregasi wallet sangat aktif dibatasi catatan terbaru yang berhasil diambil.",
    backHome: "Kembali ke beranda", epochDetail: "Detail Epoch", rollover: "Bergulir dari Epoch sebelumnya",
    perTicket: "per tiket", totalPaidTier: "Total tingkat ini",
    deposit: "Deposit", withdraw: "Penarikan", transferIn: "Transfer masuk", transferOut: "Transfer keluar",
    reward: "Reward", rebate: "Rebate", realizedPnl: "PnL terealisasi", fundingFee: "Funding",
    tradeFee: "Fee trade", other: "Lainnya", balanceAfter: "Saldo sesudahnya",
    sourceNote: "Sumber: API publik dan kontrak MegaPop PopDEX.", lastResult: "Hasil Epoch terakhir", leaderboard: "Leaderboard", heroTitle: "Siapa yang <span class=\"win\">menang</span> minggu ini?", heroDesc: "MegaPop membagikan sebagian biaya trading PopDEX sebagai hadiah USDT. Trading, kumpulkan Pop Ticket, lalu cocokkan digit tiketmu dengan Pop Hash.", drawNote: "Draw tiap Senin 03.00 UTC", poolLabel: "Prize pool", rolloverStat: "Rollover masuk", winnersStat: "Wallet menang Epoch lalu", volumePerTicket: "volume / tiket", searchLabel: "Lacak wallet", searchNote: "Tanpa connect wallet pun posisi open, volume, tiket, dan kemenangan bisa dilihat karena datanya publik.", nextDraw: "Draw berikutnya", popHash: "Pop Hash", distributed: "Terbagi", leaderboardUnavailable: "Papan peringkat pemenang per wallet tidak bisa dibaca dari versi statis ini karena data pemenang per wallet tidak tersedia dari sumber publik yang bisa dipanggil lintas situs. Ringkasan tiap Epoch tetap bisa dilihat di beranda dan detail Epoch.", allEpochs: "Semua Epoch", viewDetail: "Lihat detail", drawnAt: "Diundi", ticketsTotal: "Total tiket"
  },
  en: {
    home: "Home", wallet: "Wallet", ticket: "Check Ticket", vault: "Vault", market: "Market",
    loading: "Loading…", retry: "Try again", loadError: "Data failed to load. Check your connection and try again.",
    currentEpoch: "Current epoch", prizePool: "Prize pool", drawIn: "Draw in",
    days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
    tiers: "Prize tiers", match: "Matching digits", prize: "Prize", ofPool: "of the prize pool",
    epochHistory: "Epoch history", epoch: "Epoch", status: "Status", winningNumber: "Winning number",
    winningTickets: "Winning tickets", winners: "Winners", paidOut: "Total paid", pool: "Prize pool",
    statusAccumulating: "Running", statusPending: "Waiting for draw", statusDrawing: "Drawing", statusPaid: "Drawn",
    searchWallet: "Track a PopDEX wallet", walletPlaceholder: "Paste a wallet address 0x…",
    track: "Track", watchlist: "Watchlist", watchEmpty: "No watched wallets yet. Track a wallet, then add it to the watchlist.",
    addWatch: "Add to watchlist", removeWatch: "Remove from watchlist",
    invalidAddress: "Invalid wallet address. It must start with 0x and be 42 characters long.",
    accountValue: "Account value", available: "Available margin", unrealized: "Unrealized PnL",
    positions: "Open positions", noPositions: "No open positions.",
    marketCol: "Market", side: "Side", size: "Size", entry: "Entry price", mark: "Mark price",
    leverage: "Leverage", liqPrice: "Liquidation price", pnl: "PnL",
    activity30: "30-day activity", activeToday: "Active today", notActiveToday: "Not active today yet",
    activeDays: "active days of 30", streak: "Current streak", longestStreak: "Longest streak",
    lastActive: "Last active", trades: "trades", volume: "Volume",
    accountStats: "Account statistics", rangeDay: "1 Day", rangeWeek: "1 Week", rangeMonth: "1 Month", rangeAll: "All",
    cashflow: "Cash-flow ledger", moneyIn: "Money In", moneyOut: "Withdrawals", fees: "Fees", ledger: "Ledger",
    transactions: "transactions", noRecords: "No records in this range.",
    recentTrades: "Recent trades", time: "Time", price: "Price", qty: "Quantity", fee: "Fee",
    megapopWallet: "This wallet in MegaPop", ticketsOwned: "Pop Tickets this epoch", claimable: "Claimable reward",
    ambassador: "Ambassador points and status",
    ambassadorUnavailable: "Ambassador data could not be loaded right now. Try reloading this page.",
    ambChecking: "Checking this address's ambassador status…",
    ambNotRegistered: "Not an ambassador",
    ambNotRegisteredDesc: "This address is not registered in the PopDEX ambassador program, so it has no ambassador points yet. Points only count for the wallet registered when applying, once approved.",
    ambPending: "Under review", ambRejected: "Not approved",
    ambPendingDesc: "This address has applied to become an ambassador but is still awaiting review by the PopDEX team. Points only start counting once approved.",
    ambRejectedDesc: "This address's ambassador application was not approved, so no points are counted.",
    ambActive: "Active ambassador", ambMultiplier: "reward multiplier",
    ambTotalPoints: "Total points", ambEpoch: "Epoch", ambRank: "Rank", ambOf: "of",
    ambThisWeek: "Points this week", ambContent: "From content", ambTask: "From tasks",
    ambTrading: "From trading", ambInvite: "From invites", ambPoints: "points",
    ambFeaturedIncl: "including featured bonus", ambCash: "Cash-pool eligible",
    ticketCheck: "Check a winning ticket", ticketNumber: "6-digit ticket number", check: "Check",
    ticketByWallet: "Check by wallet", chooseEpoch: "Choose epoch",
    matchedDigits: "digits match in the same position", youWin: "This ticket wins", noWin: "This ticket did not win",
    invalidTicket: "The ticket number must be exactly 6 digits.",
    epochNotDrawn: "This epoch has not been drawn yet, so there is no winning number.",
    vaultTitle: "PopDEX Liquidity Vault", tvl: "Total vault funds", nav: "Price per share",
    apr: "APR", totalShares: "Total shares", allTimePnl: "All-time PnL",
    vaultPositions: "Vault open positions", lockDays: "day lock period",
    marketTitle: "Markets", searchMarket: "Search markets…", change24: "24h change",
    volume24: "24h volume", openInterest: "Open interest", funding: "Funding rate",
    sortVolume: "Sort by volume", sortChange: "Sort by change", sortName: "Sort by name",
    dataLimits: "Data limits: public trade history covers the last 90 days; the ledger is read in 90-day windows; very active wallets are aggregated from the newest records that could be fetched.",
    backHome: "Back to home", epochDetail: "Epoch detail", rollover: "Rolled over from the previous epoch",
    perTicket: "per ticket", totalPaidTier: "Tier total",
    deposit: "Deposit", withdraw: "Withdrawal", transferIn: "Transfer in", transferOut: "Transfer out",
    reward: "Reward", rebate: "Rebate", realizedPnl: "Realized PnL", fundingFee: "Funding",
    tradeFee: "Trade fee", other: "Other", balanceAfter: "Balance after",
    sourceNote: "Source: PopDEX public API and MegaPop contract.", lastResult: "Latest epoch result", leaderboard: "Leaderboard", heroTitle: "Who <span class=\"win\">wins</span> this week?", heroDesc: "MegaPop shares part of PopDEX trading fees as USDT prizes. Trade, collect Pop Tickets, then match your ticket digits against the Pop Hash.", drawNote: "Draw every Monday 03:00 UTC", poolLabel: "Prize pool", rolloverStat: "Rollover in", winnersStat: "Winning wallets last epoch", volumePerTicket: "volume / ticket", searchLabel: "Track a wallet", searchNote: "Even without connecting a wallet, open positions, volume, tickets, and wins are visible because the data is public.", nextDraw: "Next draw", popHash: "Pop Hash", distributed: "Distributed", leaderboardUnavailable: "The per-wallet winners leaderboard cannot be read from this static version because per-wallet winner data is not available from a public source that allows cross-site calls. Epoch summaries remain available on the home page and epoch detail.", allEpochs: "All epochs", viewDetail: "View detail", drawnAt: "Drawn", ticketsTotal: "Total tickets"
  }
};
let lang = localStorage.getItem("popdex-lang") || ((navigator.language || "id").toLowerCase().startsWith("id") ? "id" : "en");
const t = () => T[lang];
const locale = () => (lang === "id" ? "id-ID" : "en-US");

/* ---------- Pembantu tampilan ---------- */
const app = document.getElementById("app");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
function fmt(v, digits = 2) {
  return num(v).toLocaleString(locale(), { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function fmtInt(v) { return Math.round(num(v)).toLocaleString(locale()); }
function fmtPrice(v) {
  const n = Math.abs(num(v));
  const d = n >= 1000 ? 2 : n >= 1 ? 4 : 6;
  return fmt(v, d);
}
function fmtDate(ms) {
  return new Date(Number(ms)).toLocaleString(locale(), { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function shortAddr(a) { return a && a.length > 14 ? a.slice(0, 8) + "…" + a.slice(-6) : a; }
function signed(v, digits = 2) {
  const n = num(v);
  return `<span class="${n > 0 ? "pos" : n < 0 ? "neg" : ""}">${n > 0 ? "+" : ""}${fmt(n, digits)}</span>`;
}
function loadingHtml() { return `<div class="loading"><div class="spinner"></div><div>${t().loading}</div></div>`; }
function errorHtml() {
  return `<div class="error">${t().loadError} <button class="btn small" onclick="location.reload()">${t().retry}</button></div>`;
}

/* ---------- Ambil data: langsung dulu, perantara publik sebagai cadangan ---------- */
/* Opsional: isi alamat perantara milikmu sendiri (lihat README) agar data
   wallet, Vault, dan Market lebih andal. Kosongkan bila tidak punya. */
const CUSTOM_PROXY = "";
let routeIdx = 0;
const ROUTES = [
  ...(CUSTOM_PROXY ? [(url) => CUSTOM_PROXY.replace(/\/$/, "") + "/?url=" + encodeURIComponent(url)] : []),
  (url) => "https://corsproxy.link/?" + encodeURIComponent(url),
  (url) => "https://corsproxy.site/?" + encodeURIComponent(url),
  (url) => url,
  (url) => "https://api.allorigins.win/raw?url=" + encodeURIComponent(url),
  (url) => "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(url)
];
async function fetchJson(url, options) {
  let lastErr;
  for (let i = 0; i < ROUTES.length; i++) {
    const idx = (routeIdx + i) % ROUTES.length;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 12000);
      const res = await fetch(ROUTES[idx](url), { ...options, signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      routeIdx = idx;
      return data;
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
async function apiGet(path) {
  const j = await fetchJson(API + path);
  if (j && j.code && j.code !== "200") throw new Error(j.msg || j.code);
  return j;
}
async function apiGetAll(path, maxPages = 10) {
  let rows = [], cursor = "";
  for (let page = 0; page < maxPages; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const j = await apiGet(path + (cursor ? sep + "cursor=" + encodeURIComponent(cursor) : ""));
    const data = Array.isArray(j.data) ? j.data : [];
    rows = rows.concat(data);
    if (!j.cursor || data.length === 0) break;
    cursor = j.cursor;
  }
  return rows;
}

/* ---------- MegaPop di rantai (RPC mengizinkan panggilan lintas situs) ---------- */
async function rpcCall(data) {
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      const res = await fetch(RPC, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: MEGAPOP, data }, "latest"] }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      const j = await res.json();
      if (!j.result) throw new Error("RPC");
      return j.result;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 600 * (attempt + 1)));
    }
  }
  throw lastErr;
}
const wordAt = (hex, i) => BigInt("0x" + hex.slice(2 + i * 64, 2 + (i + 1) * 64));
const uintArg = (n) => BigInt(n).toString(16).padStart(64, "0");
const addrArg = (a) => a.toLowerCase().replace(/^0x/, "").padStart(64, "0");
const epochCache = new Map();

async function latestEpoch() {
  return Number(wordAt(await rpcCall("0x3d537fb1"), 0));
}
async function epochInfo(epoch) {
  if (epochCache.has(epoch)) return epochCache.get(epoch);
  const [infoHex, poolHex] = await Promise.all([
    rpcCall("0xd6e45940" + uintArg(epoch)),
    rpcCall("0x04ebb693" + uintArg(epoch))
  ]);
  const base = Number(wordAt(infoHex, 0)) / 32;
  const w = (i) => wordAt(infoHex, base + i);
  const tiersAt = base + Number(w(16)) / 32;
  const resultsAt = base + Number(w(17)) / 32;
  const tiers = [];
  const tierCount = Number(wordAt(infoHex, tiersAt));
  for (let i = 0; i < tierCount; i++) {
    const o = tiersAt + 1 + i * 5;
    tiers.push({
      tier: Number(wordAt(infoHex, o)),
      match: Number(wordAt(infoHex, o + 1)),
      payoutType: Number(wordAt(infoHex, o + 2)),
      payoutValue: wordAt(infoHex, o + 3)
    });
  }
  const results = [];
  const resultCount = Number(wordAt(infoHex, resultsAt));
  for (let i = 0; i < resultCount; i++) {
    const o = resultsAt + 1 + i * 9;
    results.push({
      tier: Number(wordAt(infoHex, o)),
      match: Number(wordAt(infoHex, o + 1)),
      perTicket: Number(wordAt(infoHex, o + 5)) / 1e6,
      total: Number(wordAt(infoHex, o + 6)) / 1e6,
      tickets: Number(wordAt(infoHex, o + 7)),
      users: Number(wordAt(infoHex, o + 8))
    });
  }
  let pool = { total: 0, rollover: 0, payout: 0 };
  const poolBase = Number(wordAt(poolHex, 0)) / 32;
  if (Number(wordAt(poolHex, poolBase)) > 0) {
    pool = {
      total: Number(wordAt(poolHex, poolBase + 2)) / 1e6,
      rollover: Number(wordAt(poolHex, poolBase + 4)) / 1e6,
      payout: Number(wordAt(poolHex, poolBase + 6)) / 1e6
    };
  }
  const info = {
    epoch: Number(w(0)), status: Number(w(1)),
    startAt: Number(w(9)), endAt: Number(w(10)), drawAt: Number(w(11)),
    winningNumber: Number(w(12)),
    winningTickets: Number(w(14)), winningUsers: Number(w(15)),
    tiers, results, pool
  };
  epochCache.set(epoch, info);
  return info;
}
function statusLabel(s) {
  return [t().statusAccumulating, t().statusPending, t().statusDrawing, t().statusPaid][s] || "-";
}
function tierPrizeLabel(tier) {
  if (tier.payoutType === 1) return fmt(Number(tier.payoutValue) / 1e16, 0) + "% " + t().ofPool;
  return fmt(Number(tier.payoutValue) / 1e18, 0) + " USDT";
}

/* ---------- Daftar pantauan: lokal, mulai kosong ---------- */
function getWatchlist() {
  try { return JSON.parse(localStorage.getItem("popdex-watchlist") || "[]"); } catch { return []; }
}
function setWatchlist(list) { localStorage.setItem("popdex-watchlist", JSON.stringify(list)); }
const isAddress = (a) => /^0x[0-9a-fA-F]{40}$/.test((a || "").trim());

let countdownTimer = null;
function startCountdown(endAt) {
  clearInterval(countdownTimer);
  const tick = () => {
    const el = document.getElementById("countdown");
    if (!el) { clearInterval(countdownTimer); return; }
    let diff = Math.max(0, endAt - Date.now());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    el.innerHTML = [[d, t().days], [h, t().hours], [m, t().minutes], [s, t().seconds]]
      .map(([v, k]) => `<div><b>${v}</b><span>${k}</span></div>`).join("");
  };
  tick();
  countdownTimer = setInterval(tick, 1000);
}

function searchCardHtml() {
  return `<section class="card"><h2>${t().searchWallet}</h2>
    <form class="searchrow" id="walletSearch">
      <input id="walletInput" placeholder="${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
      <button class="btn" type="submit">${t().track}</button>
    </form>
    <p class="muted" id="walletSearchMsg"></p>
  </section>`;
}
function bindSearch() {
  const form = document.getElementById("walletSearch");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById("walletInput").value.trim();
    if (!isAddress(addr)) {
      document.getElementById("walletSearchMsg").textContent = t().invalidAddress;
      return;
    }
    location.hash = "#/wallet/" + addr;
  });
}
function watchlistHtml() {
  const list = getWatchlist();
  if (!list.length) return `<section class="card"><h2>${t().watchlist}</h2><p class="muted">${t().watchEmpty}</p></section>`;
  return `<section class="card"><h2>${t().watchlist}</h2><div class="chips">${list.map((a) =>
    `<span class="chip"><a href="#/wallet/${a}">${shortAddr(a)}</a><button type="button" data-unwatch="${a}" aria-label="${t().removeWatch}">×</button></span>`).join("")}</div></section>`;
}
function bindWatchlist() {
  document.querySelectorAll("[data-unwatch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setWatchlist(getWatchlist().filter((a) => a !== btn.dataset.unwatch));
      render();
    });
  });
}

async function renderHome() {
  app.innerHTML = loadingHtml();
  try {
    const latest = await latestEpoch();
    const current = await epochInfo(latest);
    const historyEpochs = [];
    for (let e = latest - 1; e >= 1; e--) historyEpochs.push(e);
    const history = [];
    for (const e of historyEpochs) history.push(await epochInfo(e));

    const last = history[0];
    const tierColors = ["#f5b301", "#ff6b4a", "#7c3aed", "#0d9488", "#b9c0ff"];
    app.innerHTML = `
      <section class="hero">
        <div class="hero-banner"><span class="epochlabel">${t().currentEpoch} · ${t().epoch} #${current.epoch} · ${fmt(current.pool.total, 0)} USDT</span></div>
        <div class="hero-body">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>MEGAPOP LIVE
              <span class="epoch-pill">${t().epoch} #${current.epoch}</span>
              <span class="draw-note">${t().drawNote}</span></div>
            <h1>${t().heroTitle}</h1>
            <p class="hero-desc">${t().heroDesc}</p>
            <div class="pool-label">${t().poolLabel} ${t().epoch} #${current.epoch}</div>
            <div class="pool">${fmt(current.pool.total)} <span class="usdt">USDT</span></div>
            <div class="ministats">
              <div class="ministat" style="--ac:#ff6b4a;--ac2:#c73e1d"><div class="k">${t().rolloverStat}</div><div class="v">${fmt(current.pool.rollover, 0)} USDT</div></div>
              <div class="ministat" style="--ac:#17a34a"><div class="k">${t().winnersStat}</div><div class="v">${last ? fmtInt(last.winningUsers) : "-"}</div></div>
              <div class="ministat" style="--ac:#f5b301;--ac2:#9a6b00"><div class="k">30.000 USDT</div><div class="v">${t().volumePerTicket}</div></div>
            </div>
          </div>
          <div class="countdown-card">
            <div class="countdown-title">${t().nextDraw}</div>
            <div class="countdown" id="countdown"></div>
          </div>
        </div>
        <div class="hero-search">
          <div class="search-label">${t().searchLabel}</div>
          <form class="searchrow" id="walletSearch">
            <input id="walletInput" placeholder="0x… ${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
            <button class="btn" type="submit">${t().track} →</button>
          </form>
          <p class="muted" id="walletSearchMsg"></p>
          <p class="note">${t().searchNote}</p>
        </div>
      </section>
      ${watchlistHtml()}
      ${last ? `<section class="card" style="border-top:8px solid #f5b301"><h2>${t().lastResult} · ${t().epoch} #${last.epoch}</h2>
        <div class="pool-label">${t().popHash}</div>
        <div class="hashdigits">${String(last.winningNumber).padStart(6, "0").split("").map((d) => `<span>${d}</span>`).join("")}</div>
        <div class="statgrid">
          <div class="stat"><div class="k">${t().distributed}</div><div class="v" style="color:#17a34a">${fmt(last.pool.payout)} USDT</div></div>
          <div class="stat"><div class="k">${t().winningTickets}</div><div class="v" style="color:#c73e1d">${fmtInt(last.winningTickets)}</div></div>
          <div class="stat"><div class="k">${t().winners}</div><div class="v" style="color:#0d9488">${fmtInt(last.winningUsers)}</div></div>
          <div class="stat"><div class="k">${t().rollover}</div><div class="v" style="color:#9a6b00">${fmt(last.pool.rollover)} USDT</div></div>
        </div>
        <div style="margin-top:16px">
          ${last.tiers.map((tier, i) => {
            const r = last.results.find((x) => x.tier === tier.tier);
            const pct = r && last.pool.payout ? Math.max(2, r.total / last.pool.payout * 100) : 0;
            return `<div class="tierbar-row"><span><span style="display:inline-block;width:12px;height:12px;border:2px solid #141414;border-radius:4px;background:${tierColors[i] || "#ccc"};vertical-align:-1px"></span> ${tier.match} digit</span>
              <span class="tierbar"><i style="width:${pct}%;background:${tierColors[i] || "#ccc"}"></i></span>
              <span class="mono">${r ? fmtInt(r.tickets) + " · " + fmt(r.total) + " USDT" : "-"}</span></div>`;
          }).join("")}
        </div>
        <p style="margin:14px 0 0"><a href="#/epoch/${last.epoch}">${t().viewDetail} →</a></p>
      </section>` : ""}
      <section class="card"><h2>${t().tiers}</h2>
        <div class="tiergrid">
          ${current.tiers.map((tier) => `<div class="tiercard">
            <div class="matchnum">${tier.match}</div>
            <div class="matchlabel">${t().match}</div>
            <div class="prizeval">${tierPrizeLabel(tier)}</div>
          </div>`).join("")}
        </div>
      </section>
      <section class="card"><h2>${t().allEpochs}</h2>
        <div class="epochlist">
          ${history.map((h) => `<div class="epochcard" data-epoch="${h.epoch}">
            <div class="epochbadge"><small>${t().epoch}</small>#${h.epoch}</div>
            <div>
              <b>${statusLabel(h.status)}</b>
              <div class="epochmeta">
                <span>${t().winningNumber}: <b class="mono">${h.winningNumber ? String(h.winningNumber).padStart(6, "0") : "-"}</b></span>
                <span>${t().pool}: <b>${fmt(h.pool.total)} USDT</b></span>
                <span>${t().winningTickets}: <b>${fmtInt(h.winningTickets)}</b></span>
                <span>${t().paidOut}: <b>${fmt(h.pool.payout)} USDT</b></span>
              </div>
            </div>
            <div class="epoch-arrow muted">→</div>
          </div>`).join("")}
        </div>
        <p class="muted">${t().sourceNote}</p>
      </section>`;
    bindSearch();
    bindWatchlist();
    startCountdown(current.endAt);
    document.querySelectorAll("[data-epoch]").forEach((row) => {
      row.addEventListener("click", () => { location.hash = "#/epoch/" + row.dataset.epoch; });
    });
  } catch (e) {
    console.error(e);
    app.innerHTML = searchCardHtml() + watchlistHtml() + errorHtml();
    bindSearch(); bindWatchlist();
  }
}

async function renderEpoch(epoch) {
  app.innerHTML = loadingHtml();
  try {
    const h = await epochInfo(epoch);
    app.innerHTML = `
      <p><a href="#/">← ${t().backHome}</a></p>
      <section class="hero">
        <div class="hero-banner"><span class="epochlabel">${t().epochDetail} · ${statusLabel(h.status)}</span></div>
        <div class="hero-body">
          <div>
            <h1>${t().epoch} #${h.epoch}</h1>
            <div class="pool">${fmt(h.pool.total)} <span class="usdt">USDT</span></div>
            <div class="hero-sub">${t().prizePool}</div>
          </div>
          
        </div>
      </section>
      <section class="card">
        <div class="statgrid">
          <div class="stat"><div class="k">${t().winningNumber}</div><div class="v mono">${h.winningNumber ? String(h.winningNumber).padStart(6, "0") : "-"}</div></div>
          <div class="stat"><div class="k">${t().winningTickets}</div><div class="v">${fmtInt(h.winningTickets)}</div></div>
          <div class="stat"><div class="k">${t().winners}</div><div class="v">${fmtInt(h.winningUsers)}</div></div>
          <div class="stat"><div class="k">${t().paidOut}</div><div class="v">${fmt(h.pool.payout)} USDT</div></div>
          <div class="stat"><div class="k">${t().rollover}</div><div class="v">${fmt(h.pool.rollover)} USDT</div></div>
        </div>
      </section>
      <section class="card"><h2>${t().tiers}</h2>
        <div class="tablewrap"><table>
          <tr><th>${t().match}</th><th>${t().prize}</th><th>${t().winningTickets}</th><th>${t().winners}</th><th>${t().totalPaidTier}</th></tr>
          ${h.tiers.map((tier) => {
            const r = h.results.find((x) => x.tier === tier.tier);
            return `<tr><td><b>${tier.match}</b></td>
              <td>${r && r.perTicket ? fmt(r.perTicket) + " USDT " + t().perTicket : tierPrizeLabel(tier)}</td>
              <td>${r ? fmtInt(r.tickets) : "-"}</td><td>${r ? fmtInt(r.users) : "-"}</td>
              <td>${r ? fmt(r.total) + " USDT" : "-"}</td></tr>`;
          }).join("")}
        </table></div>
        <p class="muted">${t().sourceNote}</p>
      </section>`;
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Profil wallet ---------- */
function positionsTable(positions) {
  if (!positions.length) return `<p class="muted">${t().noPositions}</p>`;
  return `<div class="tablewrap"><table>
    <tr><th>${t().marketCol}</th><th>${t().side}</th><th>${t().size}</th><th>${t().entry}</th><th>${t().mark}</th><th>${t().leverage}</th><th>${t().liqPrice}</th><th>${t().pnl} (USDT)</th></tr>
    ${positions.map((p) => {
      const isLong = String(p.positionSide).toLowerCase().includes("long");
      const liq = num(p.liquidationPrice);
      return `<tr><td><b>${esc(p.symbol)}</b></td>
        <td><span class="badge ${isLong ? "long" : "short"}">${isLong ? "Long" : "Short"}</span></td>
        <td>${fmt(p.holdQty, 4)}</td><td>${fmtPrice(p.avgOpenPrice)}</td><td>${fmtPrice(p.markPrice)}</td>
        <td>${fmt(p.symbolLeverage, 0)}x</td><td>${liq > 0 ? fmtPrice(liq) : "-"}</td>
        <td>${signed(p.unPnl)}</td></tr>`;
    }).join("")}
  </table></div>`;
}

function activityHtml(fills) {
  const days = [];
  const now = new Date(); now.setHours(0, 0, 0, 0);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    days.push({ date: d, trades: 0, volume: 0 });
  }
  const byKey = new Map(days.map((d) => [d.date.toDateString(), d]));
  let lastActive = null;
  for (const f of fills) {
    const when = new Date(Number(f.createdAt));
    const key = new Date(when); key.setHours(0, 0, 0, 0);
    const slot = byKey.get(key.toDateString());
    if (slot) { slot.trades++; slot.volume += num(f.execValue); }
    if (!lastActive || when > lastActive) lastActive = when;
  }
  const maxVol = Math.max(1, ...days.map((d) => d.volume));
  const activeCount = days.filter((d) => d.trades > 0).length;
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) { if (days[i].trades > 0) streak++; else if (i < days.length - 1) break; }
  let longest = 0, run = 0;
  for (const d of days) { run = d.trades > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  const today = days[days.length - 1];
  return `
    <div class="chips" style="margin-bottom:6px">
      <span class="badge ${today.trades ? "long" : "gold"}">${today.trades ? t().activeToday : t().notActiveToday}</span>
      <span class="badge indigo">${activeCount} ${t().activeDays}</span>
    </div>
    <div class="activity">${days.map((d) =>
      `<div class="${d.trades ? "on" : ""}" style="height:${Math.max(7, Math.round(d.volume / maxVol * 100))}%"
        title="${d.date.toLocaleDateString(locale())} · ${d.trades} ${t().trades} · ${fmt(d.volume)} USDT"></div>`).join("")}
    </div>
    <div class="statgrid">
      <div class="stat"><div class="k">${t().streak}</div><div class="v">${streak}</div></div>
      <div class="stat"><div class="k">${t().longestStreak}</div><div class="v">${longest}</div></div>
      <div class="stat"><div class="k">${t().lastActive}</div><div class="v" style="font-size:15px">${lastActive ? fmtDate(lastActive.getTime()) : "-"}</div></div>
      <div class="stat"><div class="k">${t().volume} (30)</div><div class="v">${fmt(days.reduce((s, d) => s + d.volume, 0))} USDT</div></div>
    </div>`;
}

function drawStatsChart(canvas, history, periodName) {
  const period = (history || []).find((h) => h.period === periodName) || (history || [])[2] || (history || [])[0];
  if (!period || !canvas) return;
  const values = (period.accountValueHistory || []).map((r) => [Number(r[0]), num(r[1])]);
  const pnls = (period.pnlHistory || []).map((r) => [Number(r[0]), num(r[1])]);
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  if (values.length < 2) return;
  const lineH = H * 0.62, barTop = H * 0.68, barH = H * 0.3;
  const minV = Math.min(...values.map((v) => v[1])), maxV = Math.max(...values.map((v) => v[1]));
  const span = (maxV - minV) || 1;
  const x = (i, n) => 8 + i / (n - 1) * (W - 16);
  ctx.beginPath();
  values.forEach((v, i) => {
    const y = 8 + (1 - (v[1] - minV) / span) * (lineH - 16);
    i ? ctx.lineTo(x(i, values.length), y) : ctx.moveTo(x(i, values.length), y);
  });
  ctx.strokeStyle = "#4b3df5"; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.lineTo(x(values.length - 1, values.length), lineH); ctx.lineTo(x(0, values.length), lineH); ctx.closePath();
  ctx.fillStyle = "rgba(75,61,245,.12)"; ctx.fill();
  const diffs = pnls.map((p, i) => i ? p[1] - pnls[i - 1][1] : 0);
  const maxD = Math.max(1e-9, ...diffs.map((d) => Math.abs(d)));
  const bw = Math.max(1, (W - 16) / Math.max(1, diffs.length) - 1);
  diffs.forEach((d, i) => {
    const h = Math.abs(d) / maxD * (barH / 2);
    ctx.fillStyle = d >= 0 ? "#159947" : "#d93a3a";
    const mid = barTop + barH / 2;
    ctx.fillRect(x(i, diffs.length), d >= 0 ? mid - h : mid, bw, Math.max(1, h));
  });
  ctx.strokeStyle = "#d8d2c2"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(8, barTop + barH / 2); ctx.lineTo(W - 8, barTop + barH / 2); ctx.stroke();
}

const RECORD_LABELS = [
  [/deposit/i, "deposit"], [/withdraw/i, "withdraw"], [/transferin/i, "transferIn"],
  [/transferout/i, "transferOut"], [/megapop|reward|prize/i, "reward"], [/rebate|referral/i, "rebate"],
  [/realizedpnl/i, "realizedPnl"], [/funding/i, "fundingFee"], [/fee/i, "tradeFee"]
];
function recordLabel(r) {
  const key = String(r.subBusinessType || r.businessType || "");
  for (const [re, label] of RECORD_LABELS) if (re.test(key)) return t()[label];
  return t().other;
}
function recordCategory(r) {
  const key = String(r.subBusinessType || "");
  if (/fee|funding/i.test(key)) return "fees";
  if (/deposit|transferin|megapop|reward|prize|rebate|referral/i.test(key) && num(r.amount) > 0) return "in";
  if (/withdraw|transferout/i.test(key) && num(r.amount) < 0) return "out";
  return "ledger";
}

/* ---------- Poin dan status ambassador (popdex.org) ----------
   Layanan ambassador menolak panggilan langsung lintas situs, jadi data
   diambil lewat perantara publik yang sama dengan data wallet. Alamat
   tujuan ditulis apa adanya (tidak dikodekan): bentuk terkode membuat
   perantara menggantung pada permintaan POST, bentuk apa adanya teruji
   mengembalikan data asli. */
const AMB_API = "https://www.popdex.org/api/ambassador";
const AMB_TIER = {
  V1: { name: "Pop Scout", multiplier: 1 },
  V2: { name: "Pop Creator", multiplier: 1.2 },
  V3: { name: "Pop Trader", multiplier: 1.5 },
  V4: { name: "Pop Partner", multiplier: 1.8 }
};
async function ambFetch(path, options) {
  const url = AMB_API + path;
  const routes = [
    ...(CUSTOM_PROXY ? [(u) => CUSTOM_PROXY.replace(/\/$/, "") + "/?url=" + encodeURIComponent(u)] : []),
    (u) => "https://corsproxy.link/?" + u,
    (u) => "https://corsproxy.site/?" + u
  ];
  let lastErr;
  for (const route of routes) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch(route(url), { ...options, signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      return await res.json();
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
async function fetchAmbassador(addr) {
  const statusBody = await ambFetch("/status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address: addr })
  });
  if (!statusBody || statusBody.found !== true) return { found: false };
  const base = {
    found: true,
    status: String(statusBody.status || ""),
    tier: String(statusBody.tier || ""),
    handle: String(statusBody.handle || "")
  };
  if (base.status !== "approved" || !base.handle) return base;
  const [person, board] = await Promise.all([
    ambFetch(`/person?handle=${encodeURIComponent(base.handle)}`),
    ambFetch("/leaderboard").catch(() => null)
  ]);
  const epoch = num(person.epoch) || null;
  const weeks = (Array.isArray(person.weeks) ? person.weeks : []).map((w) => ({
    label: String(w.label || ""),
    start: Date.parse(w.start) || 0,
    end: Date.parse(w.end) || 0,
    points: {
      total: num(w.total), content: num(w.content), featuredBonus: num(w.featuredBonus),
      trading: num(w.trading), invite: num(w.invite), task: num(w.task)
    }
  }));
  const epochWeeks = epoch ? weeks.filter((w) => w.label.startsWith(`Epoch ${epoch} `)) : weeks;
  const sum = (key) => epochWeeks.reduce((acc, w) => acc + w.points[key], 0);
  const now = Date.now();
  const current = epochWeeks.find((w) => w.start <= now && now < w.end) || epochWeeks[epochWeeks.length - 1] || null;
  const entries = board && Array.isArray(board.entries) ? board.entries : [];
  const entry = entries.find((e) => String(e.handle || "").toLowerCase() === base.handle.toLowerCase());
  return {
    ...base,
    tier: base.tier || String(person.tier || ""),
    epoch,
    epochPoints: {
      total: sum("total"), content: sum("content"), featuredBonus: sum("featuredBonus"),
      trading: sum("trading"), invite: sum("invite"), task: sum("task")
    },
    currentWeek: current ? { label: current.label, points: current.points } : null,
    rank: entry ? num(entry.rank) || null : null,
    totalAmbassadors: entries.length || null,
    cashEligible: entry && typeof entry.cashEligible === "boolean" ? entry.cashEligible : null
  };
}
function ambassadorHtml(data) {
  if (!data) return `<p class="muted">${t().ambassadorUnavailable}</p>`;
  if (!data.found) {
    return `<div class="chips"><span class="badge">${t().ambNotRegistered}</span></div>
      <p class="muted">${t().ambNotRegisteredDesc}</p>`;
  }
  if (data.status !== "approved") {
    const pending = data.status === "pending";
    return `<div class="chips"><span class="badge gold">${pending ? t().ambPending : t().ambRejected}</span>
      ${data.handle ? `<b>@${esc(data.handle)}</b>` : ""}</div>
      <p class="muted">${pending ? t().ambPendingDesc : t().ambRejectedDesc}</p>`;
  }
  const tierInfo = AMB_TIER[data.tier];
  const pts = data.epochPoints;
  const week = data.currentWeek;
  const stat = (label, value, sub) => `<div class="stat"><div class="k">${label}</div><div class="v">${value}</div>${sub ? `<div class="muted" style="font-size:12px">${sub}</div>` : ""}</div>`;
  return `<div class="chips">
      <span class="badge long">✓ ${t().ambActive}</span>
      ${data.tier ? `<span class="badge gold">${esc(data.tier)}${tierInfo ? " · " + tierInfo.name : ""}</span>` : ""}
      ${data.handle ? `<b>@${esc(data.handle)}</b>` : ""}
      ${data.cashEligible ? `<span class="badge long">${t().ambCash}</span>` : ""}
    </div>
    ${tierInfo ? `<p class="muted">${t().ambMultiplier} ${fmt(tierInfo.multiplier, 1)}×</p>` : ""}
    ${pts ? `<div class="statgrid wallet-stats">
      ${stat(`${t().ambTotalPoints}${data.epoch ? " " + t().ambEpoch + " " + data.epoch : ""}`,
        `${fmtInt(pts.total)} ${t().ambPoints}`,
        data.rank ? `${t().ambRank} #${fmtInt(data.rank)}${data.totalAmbassadors ? " " + t().ambOf + " " + fmtInt(data.totalAmbassadors) : ""}` : "")}
      ${stat(week ? `${t().ambThisWeek} (${esc(week.label)})` : t().ambThisWeek,
        week ? `${fmtInt(week.points.total)} ${t().ambPoints}` : "-")}
      ${stat(t().ambContent, `${fmtInt(pts.content + pts.featuredBonus)} ${t().ambPoints}`,
        pts.featuredBonus > 0 ? `${t().ambFeaturedIncl} +${fmtInt(pts.featuredBonus)}` : "")}
      ${stat(t().ambTask, `${fmtInt(pts.task)} ${t().ambPoints}`)}
      ${stat(t().ambTrading, `${fmtInt(pts.trading)} ${t().ambPoints}`)}
      ${stat(t().ambInvite, `${fmtInt(pts.invite)} ${t().ambPoints}`)}
    </div>` : ""}`;
}

async function renderWallet(address) {
  if (!isAddress(address)) { app.innerHTML = `<div class="error">${t().invalidAddress}</div>` + searchCardHtml(); bindSearch(); return; }
  app.innerHTML = loadingHtml();
  const addr = address.toLowerCase();
  try {
    const [overview, positions, fills, history, ambassador] = await Promise.all([
      apiGet(`/account/${addr}/overview`).then((j) => j.data).catch(() => null),
      apiGet(`/account/${addr}/positions`).then((j) => j.data || []).catch(() => []),
      apiGetAll(`/account/${addr}/trade/fills?limit=100`, 4).catch(() => []),
      apiGet(`/account/${addr}/history/portfolio`).then((j) => j.data || []).catch(() => []),
      fetchAmbassador(addr).catch(() => null)
    ]);
    const now = Date.now();
    const records = await apiGetAll(
      `/account/${addr}/financial-records?startTime=${now - 90 * 86400000}&endTime=${now}&limit=100`, 4
    ).catch(() => []);

    let megapopHtml = "";
    try {
      const latest = await latestEpoch();
      const [ticketHex, claimHex] = await Promise.all([
        rpcCall("0xb9ee7bac" + uintArg(latest) + addrArg(addr)),
        rpcCall("0xa583024b" + addrArg(addr))
      ]);
      const tickets = wordAt(ticketHex, 0);
      const claimable = Number(wordAt(claimHex, 0)) / 1e6;
      megapopHtml = `<div class="statgrid">
        <div class="stat"><div class="k">${t().ticketsOwned} (#${latest})</div><div class="v">${tickets > 1000000n ? "-" : tickets.toString()}</div></div>
        <div class="stat"><div class="k">${t().claimable}</div><div class="v">${fmt(claimable)} USDT</div></div>
      </div>`;
    } catch { megapopHtml = `<p class="muted">-</p>`; }

    const totalVolume = fills.reduce((sum, f) => sum + num(f.execValue), 0);
    const realizedPnl = fills.reduce((sum, f) => sum + num(f.execPnl), 0);
    const totalFees = records.filter((r) => /fee|funding/i.test(String(r.subBusinessType || ""))).reduce((sum, r) => sum + num(r.amount), 0);
    const watched = getWatchlist().includes(addr);
    const cats = { in: [], out: [], fees: [], ledger: records };
    for (const r of records) { const c = recordCategory(r); if (c !== "ledger") cats[c].push(r); }
    const catTotal = (list) => list.reduce((s, r) => s + num(r.amount), 0);

    app.innerHTML = `
      <p><a href="#/">← ${t().backHome}</a></p>
      <section class="card wallet-profile">
        <div class="wallet-head">
          <div class="wallet-avatar">P</div>
          <div style="flex:1;min-width:min(320px,100%)">
            <h2 class="mono wallet-address" title="${esc(addr)}">${esc(shortAddr(addr))}</h2>
            <button class="btn small ${watched ? "ghost" : ""}" id="watchBtn">${watched ? t().removeWatch : t().addWatch}</button>
          </div>
        </div>
        <div class="statgrid wallet-stats">
          <div class="stat"><div class="k">${t().accountValue}</div><div class="v">${overview ? fmt(overview.accountEquity) + " USDT" : "-"}</div></div>
          <div class="stat"><div class="k">${t().available}</div><div class="v">${overview ? fmt(overview.availableMargin) + " USDT" : "-"}</div></div>
          <div class="stat"><div class="k">${t().unrealized}</div><div class="v">${overview && overview.balances && overview.balances[0] ? signed(overview.balances[0].upl) + " USDT" : "-"}</div></div>
        </div>
        ${overview ? "" : `<div class="notice" style="margin-top:10px">${t().loadError}</div>`}
        <div class="statgrid wallet-stats" style="margin-top:8px">
          <div class="stat"><div class="k">${t().volume} 90</div><div class="v">${fmt(totalVolume, 0)} USDT</div></div>
          <div class="stat"><div class="k">${t().realizedPnl}</div><div class="v">${signed(realizedPnl)} USDT</div></div>
          <div class="stat"><div class="k">${t().fees}</div><div class="v">${signed(totalFees, 4)} USDT</div></div>
        </div>
      </section>
      <section class="card"><h2>${t().megapopWallet}</h2>${megapopHtml}</section>
      <section class="card"><h2>${t().positions}</h2>${positionsTable(positions)}</section>
      <section class="card"><h2>${t().activity30}</h2>${activityHtml(fills)}</section>
      <section class="card"><h2>${t().accountStats}</h2>
        <div class="catrow" id="rangeRow">
          ${[["Day", t().rangeDay], ["Week", t().rangeWeek], ["Month", t().rangeMonth], ["Alltime", t().rangeAll]]
            .map(([k, label]) => `<button type="button" class="catbtn ${k === "Month" ? "active" : ""}" data-range="${k}" style="text-align:center"><b style="font-size:14px">${label}</b></button>`).join("")}
        </div>
        <canvas class="chart" id="statsChart" width="1000" height="360"></canvas>
      </section>
      <section class="card"><h2>${t().cashflow}</h2>
        <div class="catrow" id="catRow">
          ${[["in", t().moneyIn], ["out", t().moneyOut], ["fees", t().fees], ["ledger", t().ledger]]
            .map(([k, label]) => `<button type="button" class="catbtn" data-cat="${k}"><span>${label}</span><b>${catTotal(cats[k]) > 0 ? "+" : ""}${fmt(catTotal(cats[k]))} USDT</b><span>${cats[k].length} ${t().transactions}</span></button>`).join("")}
        </div>
        <div id="catDetail"></div>
        <p class="muted">${t().dataLimits}</p>
      </section>
      <section class="card"><h2>${t().recentTrades}</h2>
        ${fills.length ? `<div class="tablewrap"><table>
          <tr><th>${t().time}</th><th>${t().marketCol}</th><th>${t().side}</th><th>${t().price}</th><th>${t().qty}</th><th>${t().volume} (USDT)</th><th>${t().pnl}</th></tr>
          ${fills.slice(0, 25).map((f) => `<tr><td>${fmtDate(f.createdAt)}</td><td><b>${esc(f.symbol)}</b></td>
            <td>${esc(f.side)}</td><td>${fmtPrice(f.execPrice)}</td><td>${fmt(f.execQty, 4)}</td>
            <td>${fmt(f.execValue)}</td><td>${signed(f.execPnl)}</td></tr>`).join("")}
        </table></div>` : `<p class="muted">${t().noRecords}</p>`}
      </section>
      <section class="card"><h2>${t().ambassador}</h2>${ambassadorHtml(ambassador)}</section>`;

    document.getElementById("watchBtn").addEventListener("click", () => {
      const list = getWatchlist();
      setWatchlist(list.includes(addr) ? list.filter((a) => a !== addr) : [...list, addr]);
      renderWallet(addr);
    });
    const canvas = document.getElementById("statsChart");
    drawStatsChart(canvas, history, "Month");
    document.querySelectorAll("[data-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-range]").forEach((b) => b.classList.toggle("active", b === btn));
        drawStatsChart(canvas, history, btn.dataset.range);
      });
    });
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wasActive = btn.classList.contains("active");
        document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
        const detail = document.getElementById("catDetail");
        if (wasActive) { detail.innerHTML = ""; return; }
        btn.classList.add("active");
        const list = cats[btn.dataset.cat];
        detail.innerHTML = list.length ? `<div class="tablewrap"><table>
          <tr><th>${t().time}</th><th></th><th>${t().marketCol}</th><th>USDT</th><th>${t().balanceAfter}</th></tr>
          ${list.slice(0, 60).map((r) => `<tr><td>${fmtDate(r.createdAt)}</td><td>${recordLabel(r)}</td>
            <td>${esc(r.symbol || "-")}</td><td>${signed(r.amount, 4)}</td><td>${fmt(r.balanceAfter)}</td></tr>`).join("")}
        </table></div>` : `<p class="muted">${t().noRecords}</p>`;
      });
    });
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Cek tiket ---------- */
async function renderTicket() {
  app.innerHTML = loadingHtml();
  try {
    const latest = await latestEpoch();
    const options = [];
    for (let e = latest; e >= 1; e--) options.push(`<option value="${e}">${t().epoch} #${e}</option>`);
    app.innerHTML = `
      <section class="card"><h2>${t().ticketCheck}</h2>
        <form class="searchrow" id="ticketForm">
          <input id="ticketInput" inputmode="numeric" maxlength="6" placeholder="${t().ticketNumber}">
          <select id="ticketEpoch" style="flex:0 1 170px">${options.join("")}</select>
          <button class="btn" type="submit">${t().check}</button>
        </form>
        <div id="ticketResult" style="margin-top:14px"></div>
      </section>
      <section class="card"><h2>${t().ticketByWallet}</h2>
        <form class="searchrow" id="ticketWalletForm">
          <input id="ticketWalletInput" placeholder="${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
          <select id="ticketWalletEpoch" style="flex:0 1 170px">${options.join("")}</select>
          <button class="btn" type="submit">${t().check}</button>
        </form>
        <div id="ticketWalletResult" style="margin-top:14px"></div>
      </section>`;
    document.getElementById("ticketForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = document.getElementById("ticketResult");
      const number = document.getElementById("ticketInput").value.trim();
      if (!/^\d{6}$/.test(number)) { out.innerHTML = `<div class="error">${t().invalidTicket}</div>`; return; }
      out.innerHTML = loadingHtml();
      try {
        const info = await epochInfo(Number(document.getElementById("ticketEpoch").value));
        if (!info.winningNumber) { out.innerHTML = `<div class="notice">${t().epochNotDrawn}</div>`; return; }
        const winning = String(info.winningNumber).padStart(6, "0");
        let matches = 0;
        for (let i = 0; i < 6; i++) if (number[i] === winning[i]) matches++;
        const tier = info.tiers.find((x) => x.match === matches);
        const result = tier ? info.results.find((x) => x.tier === tier.tier) : null;
        out.innerHTML = `<div class="statgrid">
          <div class="stat"><div class="k">${t().winningNumber}</div><div class="v mono">${winning}</div></div>
          <div class="stat"><div class="k">${matches} ${t().matchedDigits}</div>
            <div class="v" style="font-size:16px">${tier ? `${t().youWin}: ${result && result.perTicket ? fmt(result.perTicket) + " USDT" : tierPrizeLabel(tier)}` : t().noWin}</div></div>
        </div>`;
      } catch { out.innerHTML = errorHtml(); }
    });
    document.getElementById("ticketWalletForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = document.getElementById("ticketWalletResult");
      const addr = document.getElementById("ticketWalletInput").value.trim();
      if (!isAddress(addr)) { out.innerHTML = `<div class="error">${t().invalidAddress}</div>`; return; }
      out.innerHTML = loadingHtml();
      try {
        const epoch = Number(document.getElementById("ticketWalletEpoch").value);
        const [ticketHex, claimHex] = await Promise.all([
          rpcCall("0xb9ee7bac" + uintArg(epoch) + addrArg(addr)),
          rpcCall("0xa583024b" + addrArg(addr))
        ]);
        const tickets = wordAt(ticketHex, 0);
        out.innerHTML = `<div class="statgrid">
          <div class="stat"><div class="k">${t().ticketsOwned} (#${epoch})</div><div class="v">${tickets > 1000000n ? "-" : tickets.toString()}</div></div>
          <div class="stat"><div class="k">${t().claimable}</div><div class="v">${fmt(Number(wordAt(claimHex, 0)) / 1e6)} USDT</div></div>
        </div>`;
      } catch { out.innerHTML = errorHtml(); }
    });
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Vault ---------- */
async function renderVault() {
  app.innerHTML = loadingHtml();
  try {
    const [vaults, positions] = await Promise.all([
      apiGet("/vaults?vaultType=Protocol&limit=20").then((j) => j.data || []),
      apiGet(`/account/${VAULT_WALLET}/positions`).then((j) => j.data || []).catch(() => [])
    ]);
    const v = vaults[0];
    if (!v) throw new Error("vault");
    app.innerHTML = `
      <section class="hero">
        <div class="hero-banner" style="background:#ece2ff;border-bottom-color:#7c3aed"><span class="epochlabel" style="background:#7c3aed">Vault</span></div>
        <div class="hero-body">
          <div>
            <h1>${t().vaultTitle}</h1>
            <div class="pool">${fmt(v.totalEquity)} <span class="usdt">USDT</span></div>
            <div class="hero-sub">${t().tvl}</div>
          </div>
          
        </div>
      </section>
      <section class="card">
        <div class="statgrid">
          <div class="stat"><div class="k">${t().nav}</div><div class="v">${fmt(v.nav, 4)}</div></div>
          <div class="stat"><div class="k">${t().apr}</div><div class="v">${fmt(num(v.apr) * 100)}%</div></div>
          <div class="stat"><div class="k">${t().totalShares}</div><div class="v">${fmt(v.totalShares)}</div></div>
          <div class="stat"><div class="k">${t().allTimePnl}</div><div class="v">${signed(v.allTimePnl)} USDT</div></div>
          <div class="stat"><div class="k">${t().status}</div><div class="v" style="font-size:16px">${esc(v.status)} · ${fmtInt(num(v.lockPeriodSeconds) / 86400)} ${t().lockDays}</div></div>
        </div>
      </section>
      <section class="card"><h2>${t().vaultPositions}</h2>${positionsTable(positions)}</section>`;
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Market ---------- */
async function renderMarket() {
  app.innerHTML = loadingHtml();
  try {
    let tickers = await apiGetAll("/public/market/tickers?category=Futures&limit=100", 3);
    tickers = tickers.filter((x) => x.status === "Trading" || !x.status);
    app.innerHTML = `
      <section class="card"><h2>${t().marketTitle} (${tickers.length})</h2>
        <div class="searchrow" style="margin-bottom:14px">
          <input id="marketSearch" placeholder="${t().searchMarket}">
          <select id="marketSort" style="flex:0 1 200px">
            <option value="volume">${t().sortVolume}</option>
            <option value="change">${t().sortChange}</option>
            <option value="name">${t().sortName}</option>
          </select>
        </div>
        <div class="tablewrap"><table>
          <tr><th>${t().marketCol}</th><th>${t().price}</th><th>${t().change24}</th><th>${t().volume24}</th><th>${t().openInterest}</th><th>${t().funding}</th></tr>
          <tbody id="marketRows"></tbody>
        </table></div>
      </section>`;
    const draw = () => {
      const q = document.getElementById("marketSearch").value.trim().toUpperCase();
      const sort = document.getElementById("marketSort").value;
      let rows = tickers.filter((x) => x.symbol.toUpperCase().includes(q));
      rows.sort((a, b) =>
        sort === "change" ? num(b.price24hPcnt) - num(a.price24hPcnt) :
        sort === "name" ? a.symbol.localeCompare(b.symbol) :
        num(b.turnover24h) - num(a.turnover24h));
      document.getElementById("marketRows").innerHTML = rows.map((x) => `<tr>
        <td><b>${esc(x.symbol)}</b></td><td>${fmtPrice(x.lastPrice)}</td>
        <td>${signed(num(x.price24hPcnt) * 100)}%</td><td>${fmt(x.turnover24h, 0)} USDT</td>
        <td>${fmt(num(x.openInterest) * num(x.markPrice), 0)} USDT</td>
        <td>${fmt(num(x.fundingRate) * 100, 4)}%</td></tr>`).join("");
    };
    document.getElementById("marketSearch").addEventListener("input", draw);
    document.getElementById("marketSort").addEventListener("change", draw);
    draw();
  } catch (e) { app.innerHTML = errorHtml(); }
}

async function renderLeaderboard() {
  app.innerHTML = `<section class="card" style="border-top:8px solid #f5b301"><h2>${t().leaderboard}</h2>
    <div class="notice">${t().leaderboardUnavailable}</div>
    <p><a href="#/">${t().backHome} →</a></p></section>`;
}

/* ---------- Kerangka dan rute ---------- */
function renderChrome() {
  document.documentElement.lang = lang;
  const tabs = [["#/", t().home, "#3b2fe0", ""], ["#/market", t().market, "#0f766e", ""], ["#/leaderboard", t().leaderboard, "#f5b301", "goldtab"], ["#/ticket", t().ticket, "#c73e1d", ""], ["#/vault", t().vault, "#7c3aed", ""]];
  const hash = location.hash || "#/";
  document.getElementById("tabs").innerHTML = tabs.map(([href, label, color, extra]) =>
    `<a href="${href}" style="--tabc:${color}" class="${extra} ${hash === href || (href === "#/" && hash.startsWith("#/wallet")) || (href === "#/" && hash.startsWith("#/epoch")) ? "active" : ""}">${label}</a>`).join("");
  document.getElementById("langId").classList.toggle("active", lang === "id");
  document.getElementById("langEn").classList.toggle("active", lang === "en");
}
function render() {
  renderChrome();
  clearInterval(countdownTimer);
  const hash = location.hash || "#/";
  window.scrollTo(0, 0);
  if (hash.startsWith("#/wallet/")) renderWallet(decodeURIComponent(hash.slice(9)));
  else if (hash.startsWith("#/epoch/")) renderEpoch(Number(hash.slice(8)));
  else if (hash === "#/ticket") renderTicket();
  else if (hash === "#/vault") renderVault();
  else if (hash === "#/market") renderMarket();
  else if (hash === "#/leaderboard") renderLeaderboard();
  else renderHome();
}
document.getElementById("langId").addEventListener("click", () => { lang = "id"; localStorage.setItem("popdex-lang", lang); render(); });
document.getElementById("langEn").addEventListener("click", () => { lang = "en"; localStorage.setItem("popdex-lang", lang); render(); });
window.addEventListener("hashchange", render);
render();

/* Layar pembuka memudar setelah Rubik jadi dan halaman mulai tampil. */
(function hideSplash() {
  const started = window.__splashStart || performance.now();
  const check = () => {
    const solved = window.__cubeSolvedAt || 0;
    const elapsed = performance.now() - started;
    if ((solved && elapsed > 2400) || elapsed > 5200) {
      document.getElementById("splash").classList.add("done");
      setTimeout(() => document.getElementById("splash").remove(), 700);
    } else setTimeout(check, 120);
  };
  check();
})();
