"use strict";
/* PopDEX Explorer — porting versi final ke GitHub Pages.
   Data publik PopDEX dibaca langsung dari peramban pengunjung.
   Tidak ada kunci, token, atau alamat pribadi di dalam berkas ini. */

const API = "https://api.popdex.xyz/api/v1";
const RPC = "https://api.popdex.xyz/api/v1/web3/rpc";
const MEGAPOP = "0x0000000000000000000000000000000000001013";
const VAULT_WALLET = "0xffffffffffffffffffffffffffffffffffffffff";
const DAY = 86400000;

/* ---------- Bahasa: satu bahasa utuh per pilihan ---------- */
const T = {
  id: {
    home: "Beranda", market: "Market", leaderboard: "Leaderboard", ticket: "Cek Tiket", vault: "Vault",
    loading: "Memuat…", retry: "Coba lagi", loadError: "Data gagal dimuat. Periksa koneksimu lalu coba lagi.",
    back: "Kembali", backHome: "Kembali ke beranda", viewDetail: "Lihat detail",
    currentEpoch: "Epoch berjalan", epoch: "Epoch", prizePool: "Kumpulan hadiah", poolLabel: "Prize pool",
    heroTitle: "Siapa yang <span class=\"win\">menang</span> minggu ini?",
    heroDesc: "MegaPop membagikan sebagian biaya trading PopDEX sebagai hadiah USDT. Trading, kumpulkan Pop Ticket, lalu cocokkan digit tiketmu dengan Pop Hash.",
    drawNote: "Draw tiap Senin 03.00 UTC", nextDraw: "Draw berikutnya",
    rolloverIn: "Rollover masuk", feesIn: "Suntikan fees", volumePerTicket: "volume / tiket",
    searchLabel: "Lacak wallet", searchWallet: "Lacak wallet PopDEX",
    walletPlaceholder: "Tempel alamat wallet 0x…", track: "Lacak",
    searchNote: "Tanpa connect wallet pun posisi open, volume, tiket, dan kemenangan bisa dilihat karena datanya publik.",
    invalidAddress: "Alamat wallet tidak valid. Harus diawali 0x dan berisi 42 karakter.",
    watchlist: "Wallet pantauanmu", watchEmpty: "Belum ada wallet pantauan.",
    addWatch: "Pantau wallet ini", removeWatch: "Hapus pantauan", watchName: "Nama pantauan (boleh kosong)",
    pinned: "Semat", openProfile: "Buka profil", positionsOpen: "Posisi open",
    unrealized: "PnL belum terealisasi", ticketsThisEpoch: "Tiket Epoch ini", lastWin: "Menang terakhir",
    lastResult: "Hasil Epoch terakhir", popHash: "Pop Hash", distributed: "Terbagi",
    winningTickets: "Tiket menang", winners: "Wallet menang", rollover: "Rollover",
    tiers: "Tingkat hadiah", match: "Digit cocok", prize: "Hadiah", ofPool: "dari kumpulan hadiah",
    perTicket: "per tiket", totalPaidTier: "Total tingkat ini", allEpochs: "Semua Epoch",
    statusRunning: "Berjalan", statusPending: "Menunggu undian", statusDrawing: "Sedang diundi", statusPaid: "Selesai draw",
    pool: "Pool", winningNumber: "Nomor menang", paidOut: "Total dibayar",
    dataNote: "Data live dari kontrak MegaPop dan layanan publik PopDEX, diperbarui berkala.",
    epochDetail: "Detail Epoch", feesInjected: "Suntikan fees", totalTickets: "Total tiket",
    ticketsToday: "Tiket hari ini", avgWin: "Rata-rata kemenangan",
    distribution: "Distribusi hadiah", tierRule: "Aturan", notAvailable: "Tidak tersedia",
    winnersUnavailable: "Daftar wallet pemenang dan nomor tiket menang per wallet belum bisa dibaca dari sumber publik yang tersedia untuk situs statis ini. Ringkasan Epoch, distribusi tingkat, dan jumlah tiket tiap wallet tetap ditampilkan apa adanya.",
    leaderboardTitle: "Leaderboard pemenang",
    leaderboardUnavailable: "Peringkat pemenang per wallet sepanjang masa belum bisa dibaca dari sumber publik yang tersedia untuk situs statis ini. Di bawah ini ringkasan semua Epoch yang sudah diundi.",
    epochsDrawn: "Epoch sudah diundi", totalDistributed: "Total terbagi",
    ticketCheck: "Cek tiket menang", byWallet: "Pakai wallet", byNumber: "Pakai nomor",
    ticketNumber: "Nomor tiket 6 digit", check: "Cek", chooseEpoch: "Pilih Epoch",
    checkTicketWin: "Cek tiket menang", ticketsOwned: "Tiket dimiliki", claimable: "Reward bisa diklaim",
    totalWon: "Total menang", matchedDigits: "digit cocok di posisi yang sama",
    youWin: "Tiket ini menang", noWin: "Tiket ini belum menang",
    invalidTicket: "Nomor tiket harus tepat 6 digit angka.",
    epochNotDrawn: "Epoch ini belum diundi, jadi nomor menangnya belum ada.",
    ticketNumbersUnavailable: "Nomor tiket milik wallet ini belum bisa dibaca dari sumber publik yang tersedia untuk situs statis ini. Jumlah tiket dan reward yang bisa diklaim di atas dibaca langsung dari kontrak MegaPop.",
    noTicketsEpoch: "Wallet ini tidak punya tiket di Epoch ini.",
    hasTicketsRunning: "Tiket sudah terkumpul. Tunggu draw untuk melihat hasilnya.",
    marketTitle: "Market PopDEX", marketHero: "Market apa yang lagi <span class=\"teal-win\">ramai</span>?",
    marketDesc: "Harga, volume, open interest, dan funding semua market futures PopDEX, diperbarui berkala.",
    totalMarkets: "Total market", volume24: "Volume 24 jam", openInterest: "Open interest",
    marketList: "Daftar market", searchMarket: "Cari market…",
    sortVolume: "Urut volume", sortOi: "Urut open interest", sortUp: "Urut naik",
    sortDown: "Urut turun", sortFunding: "Urut funding", sortName: "Urut nama",
    price: "Harga", change24: "Perubahan 24 jam", funding: "Funding rate",
    markPrice: "Harga mark", indexPrice: "Harga indeks", high24: "Tertinggi 24 jam", low24: "Terendah 24 jam",
    bid: "Bid terbaik", ask: "Ask terbaik", volumeUnit: "Volume (unit)", oiUnit: "Open interest (unit)",
    fundingNext: "Funding berikutnya", fundingInterval: "Interval funding", hour: "jam",
    maxLeverage: "Leverage maksimum", longShort: "Rasio long/short",
    longShortUnavailable: "Rasio long/short dan peringkat posisi terbesar seluruh platform tidak tersedia dari data publik PopDEX.",
    vaultPositionHere: "Posisi Vault di market ini", noVaultPosition: "Vault tidak punya posisi di market ini.",
    allMarkets: "Semua market", priceChart: "Grafik harga 24 jam terakhir",
    vaultTitle: "PopDEX Liquidity Vault",
    vaultDesc: "Vault ini seperti kolam dana bersama: dana penyetor dipakai untuk menyediakan likuiditas dan menjadi penopang likuidasi. Nilai bagianmu mengikuti NAV, naik dan turun bersama kinerja Vault.",
    tvl: "Total dana Vault", apr: "APR", nav: "Harga per bagian (NAV)",
    totalShares: "Total bagian", depositors: "Penyetor", allTimePnl: "PnL sepanjang masa",
    insuranceFund: "Dana asuransi", capacity: "Kapasitas Vault", ofCap: "dari batas",
    rules: "Aturan mainnya", risks: "Risikonya",
    ruleMin: "Deposit minimum 10 USDT.", ruleFee: "Biaya pengelola Vault saat ini 0%.",
    ruleLock: "Dana terkunci {d} hari, dan masa kunci mengulang untuk seluruh saldo setiap deposit baru.",
    ruleRedeem: "Penarikan dibatasi maksimal {p}% dari Vault per 8 jam.",
    ruleVip: "Penyetor bisa mendapat tingkatan VIP sesuai jumlah bagiannya.",
    riskApr: "APR bukan janji hasil dan bisa berubah, termasuk menjadi negatif.",
    riskNav: "NAV bisa turun di bawah harga masukmu.",
    riskLock: "Masa kunci dan batas penarikan membuat dana tidak bisa diambil seketika.",
    navPerformance: "Performa NAV", rangeDay: "1 Hari", rangeWeek: "1 Minggu",
    rangeMonth: "1 Bulan", rangeAll: "Semua", rangeReturn: "Hasil rentang ini",
    return7: "Hasil 7 hari", return30: "Hasil 30 hari", returnAll: "Hasil sejak awal",
    maxDrawdown30: "Penurunan terdalam 30 hari", maxDrawdownAll: "Penurunan terdalam sejak awal",
    navNote: "NAV dihitung dari nilai akun dibagi total bagian pada tiap titik riwayat, jadi deposit dan penarikan tidak menggelembungkan grafik.",
    vaultPositions: "Posisi open Vault",
    vaultPositionsDesc: "Kolam dana ini membuka posisi di semua market untuk menyediakan likuiditas. Long berarti Vault bertaruh harga naik, short berarti bertaruh harga turun.",
    longSize: "Ukuran Long", shortSize: "Ukuran Short", marginUsed: "Margin terpakai",
    showAll: "Tampilkan semua", showLess: "Tampilkan lebih sedikit",
    recentFills: "Aktivitas trading terbaru", topDepositors: "Penyetor terbesar",
    concentration: "Satu penyetor memegang {p}% bagian Vault, jadi penarikan besar darinya bisa terasa ke seluruh Vault.",
    concentrationOk: "Kepemilikan Vault tersebar di {n} penyetor.",
    top1: "Penyetor terbesar", top10: "10 penyetor terbesar", shareOfVault: "bagian Vault",
    shares: "Bagian", avgPrice: "Harga rata-rata", equity: "Nilai sekarang",
    subvaults: "Subvault dan dana asuransi", mainAccount: "Akun utama", insurance: "Asuransi",
    checkShare: "Cek bagian Vault wallet", shareValue: "Nilai bagian", shareCount: "Jumlah bagian",
    ownership: "Porsi kepemilikan", upl: "PnL belum terealisasi", lockedUntil: "Terkunci sampai",
    noShare: "Wallet ini tidak memegang bagian Vault.",
    status: "Status", lockDays: "hari masa kunci",
    walletProfile: "Profil wallet", liveBadge: "Live", epochTickets: "Tiket Epoch",
    unclaimed: "Belum diklaim", ambassadorBadge: "Ambassador", notAmbassador: "Bukan ambassador",
    activityDaily: "Aktivitas harian", activeToday: "Aktif hari ini", notActiveToday: "Belum aktif hari ini",
    noActivity: "Tidak ada aktivitas", activeDays: "hari aktif dari 30",
    streak: "Rentetan sekarang", longestStreak: "Rentetan terpanjang", lastActive: "Terakhir aktif",
    trades: "trade", volume: "Volume", tapBar: "Ketuk batang untuk melihat detail harinya.",
    positions: "Posisi terbuka", noPositions: "Tidak ada posisi terbuka saat ini.",
    noPositionsDesc: "Wallet ini sedang tidak membuka posisi futures apa pun.",
    totalSize: "Total ukuran", marketCol: "Market", side: "Arah", size: "Ukuran",
    entry: "Harga masuk", mark: "Harga sekarang", leverage: "Leverage",
    liqPrice: "Harga likuidasi", liqDistance: "Jarak likuidasi", margin: "Margin",
    fundingFee: "Funding", realizedPnl: "PnL terealisasi", netProfit: "Laba bersih",
    openedAt: "Dibuka", roe: "ROE",
    accountStats: "Statistik akun", accountValue: "Nilai akun", pnlBars: "Batang PnL",
    markers: "Penanda sumber dana", moneyIn: "Uang Masuk", moneyOut: "WD", fees: "Fees", ledger: "Pembukuan",
    transactions: "transaksi", noRecords: "Tidak ada catatan pada rentang ini.",
    deposit: "Deposit", withdraw: "Penarikan", transferIn: "Transfer masuk", transferOut: "Transfer keluar",
    reward: "Reward MegaPop", rebate: "Rebate referral", other: "Lainnya",
    tradeFee: "Fee trade", balanceBefore: "Saldo sebelum", balanceAfter: "Saldo sesudah",
    counterparty: "Lawan transfer", sourceFrom: "Uang masuk dari",
    ledgerRecon: "Rekonsiliasi saldo", openingBalance: "Saldo awal", closingBalance: "Saldo akhir",
    pnlComposition: "Komposisi PnL", perMarket: "Per market", cashEvents: "Peristiwa arus kas",
    coverage: "Cakupan data", coverageNote: "Pembukuan dibaca per 90 hari sampai 360 hari ke belakang. Wallet yang sangat aktif bisa terpotong pada catatan terbaru yang berhasil diambil.",
    equity: "Ekuitas", availableMargin: "Margin bebas", usedMargin: "Margin terpakai",
    balanceUsdt: "Saldo USDT", mmr: "MMR", futuresVolume: "Volume futures",
    totalReturn: "Hasil total", maxDrawdown: "Penurunan terdalam",
    totalIn: "Total uang masuk", totalOut: "Total uang keluar",
    ambassador: "Poin dan status ambassador",
    ambassadorUnavailable: "Data ambassador gagal dimuat saat ini. Coba muat ulang halaman ini.",
    ambNotRegisteredDesc: "Alamat ini belum terdaftar di program ambassador PopDEX, jadi belum punya poin ambassador. Poin hanya dihitung untuk wallet yang didaftarkan saat mendaftar dan sudah disetujui.",
    ambPending: "Sedang ditinjau", ambRejected: "Tidak disetujui",
    ambPendingDesc: "Alamat ini sudah mendaftar jadi ambassador, tapi masih menunggu peninjauan tim PopDEX. Poin baru mulai dihitung setelah disetujui.",
    ambRejectedDesc: "Pendaftaran ambassador alamat ini tidak disetujui, jadi tidak ada poin yang dihitung.",
    ambActive: "Ambassador aktif", ambMultiplier: "pengali hadiah",
    ambTotalPoints: "Total poin", ambRank: "Peringkat", ambOf: "dari",
    ambThisWeek: "Poin minggu ini", ambContent: "Dari konten", ambTask: "Dari task",
    ambTrading: "Dari trading", ambInvite: "Dari invite", ambPoints: "poin",
    ambFeaturedIncl: "termasuk bonus featured", ambCash: "Layak cash pool",
    dailyStats: "Statistik Harian PopDEX", marketUpDown: "Market naik / turun", topGain: "Naik tertinggi", topLoss: "Turun terdalam", topVolume: "Volume terbesar", ambDailyUpload: "Statistik Ambassador Harianmu", ambUploadedToday: "Sudah upload hari ini", ambNotUploadedToday: "Belum upload hari ini", ambDayStreak: "hari beruntun", ambNoUpload: "tidak upload", ambDailyNote: "Angka di atas batang adalah poin konten tertinggi hari itu. Hari dihitung UTC, berganti pukul 08.00 WITA.",
    ambHowMuch: "Harus trade berapa?",
    ambRules: "Volume trading 25.000 USDT dalam seminggu memberi 5 poin, maksimal 150 poin trading per minggu. Poin konten maksimal 100 ditambah bonus featured 30, invite maksimal 150, dan poin task tidak punya batas mingguan.",
    megapopHistory: "Riwayat MegaPop", totalWins: "Total kemenangan", epochsWon: "Epoch menang",
    epochsJoined: "Epoch ikut", bestWin: "Kemenangan terbaik", totalTicketsAll: "Total tiket semua Epoch",
    winningTicketsAll: "Total tiket menang",
    megapopNote: "Jumlah tiket tiap Epoch dibaca langsung dari kontrak MegaPop. Nominal kemenangan dan status klaim per Epoch belum bisa dibaca dari sumber publik situs statis ini; yang tampil total reward yang masih bisa diklaim.",
    tradingActivity: "Aktivitas trading", volume90: "Volume 90 hari", avgTrade: "Rata-rata per trade",
    feesPaid: "Fees dibayar", winRate: "Tingkat kemenangan", makerTaker: "Maker / Taker",
    longShortTrades: "Trade Long / Short", topMarkets: "Market tersering",
    dailyVolume: "Volume harian", recentTrades: "Trade terakhir", time: "Waktu",
    qty: "Jumlah", fee: "Fee", pnl: "PnL",
    fillsNote: "Dihitung dari riwayat trade publik 90 hari terakhir, dibatasi catatan terbaru yang berhasil diambil.",
    liquidations: "Likuidasi", noLiquidations: "Tidak ada likuidasi pada riwayat yang terbaca.",
    transfers: "Deposit dan penarikan", noTransfers: "Tidak ada deposit atau penarikan pada riwayat yang terbaca.",
    vaultShare: "Bagian Vault", vaultPage: "Halaman Vault", since: "Sejak",
    dataLimits: "Batas data: riwayat trade publik 90 hari terakhir; pembukuan dibaca per 90 hari; agregasi wallet sangat aktif dibatasi catatan terbaru yang berhasil diambil.",
    updatedNote: "Diperbarui berkala selama halaman ini terbuka.",
    type: "Jenis", amount: "Jumlah", balance: "Saldo",
    showingLatest: "Menampilkan terbaru",
    feesNote: "Fees dan funding mengurangi saldo; tanda minus berarti keluar dari akunmu.",
    ledgerNote: "Pembukuan lengkap semua catatan saldo pada rentang yang terbaca, dari yang terbaru.",
    pnlByMarket: "PnL per market",
    ticketHintTitle: "Belum ada yang dicek",
    ticketHintDesc: "Masukkan alamat wallet atau nomor tiket 6 digit, pilih Epoch, lalu tekan tombol cek. Hasilnya tampil di sini."
  },
  en: {
    home: "Home", market: "Market", leaderboard: "Leaderboard", ticket: "Check Ticket", vault: "Vault",
    loading: "Loading…", retry: "Try again", loadError: "Data failed to load. Check your connection and try again.",
    back: "Back", backHome: "Back to home", viewDetail: "View detail",
    currentEpoch: "Current epoch", epoch: "Epoch", prizePool: "Prize pool", poolLabel: "Prize pool",
    heroTitle: "Who <span class=\"win\">wins</span> this week?",
    heroDesc: "MegaPop shares part of PopDEX trading fees as USDT prizes. Trade, collect Pop Tickets, then match your ticket digits against the Pop Hash.",
    drawNote: "Draw every Monday 03:00 UTC", nextDraw: "Next draw",
    rolloverIn: "Rollover in", feesIn: "Fees injected", volumePerTicket: "volume / ticket",
    searchLabel: "Track a wallet", searchWallet: "Track a PopDEX wallet",
    walletPlaceholder: "Paste a wallet address 0x…", track: "Track",
    searchNote: "Even without connecting a wallet, open positions, volume, tickets, and wins are visible because the data is public.",
    invalidAddress: "Invalid wallet address. It must start with 0x and be 42 characters long.",
    watchlist: "Your watchlist", watchEmpty: "No watched wallets yet.",
    addWatch: "Watch this wallet", removeWatch: "Remove watch", watchName: "Watch name (optional)",
    pinned: "Pinned", openProfile: "Open profile", positionsOpen: "Open positions",
    unrealized: "Unrealized PnL", ticketsThisEpoch: "Tickets this epoch", lastWin: "Last win",
    lastResult: "Latest epoch result", popHash: "Pop Hash", distributed: "Distributed",
    winningTickets: "Winning tickets", winners: "Winning wallets", rollover: "Rollover",
    tiers: "Prize tiers", match: "Matching digits", prize: "Prize", ofPool: "of the prize pool",
    perTicket: "per ticket", totalPaidTier: "Tier total", allEpochs: "All epochs",
    statusRunning: "Running", statusPending: "Waiting for draw", statusDrawing: "Drawing", statusPaid: "Drawn",
    pool: "Pool", winningNumber: "Winning number", paidOut: "Total paid",
    dataNote: "Live data from the MegaPop contract and PopDEX public services, refreshed periodically.",
    epochDetail: "Epoch detail", feesInjected: "Fees injected", totalTickets: "Total tickets",
    ticketsToday: "Tickets today", avgWin: "Average win",
    distribution: "Prize distribution", tierRule: "Rule", notAvailable: "Not available",
    winnersUnavailable: "The list of winning wallets and winning ticket numbers per wallet cannot be read from the public sources available to this static site. Epoch summaries, tier distribution, and each wallet's ticket count are still shown as they are.",
    leaderboardTitle: "Winners leaderboard",
    leaderboardUnavailable: "The all-time per-wallet winners ranking cannot be read from the public sources available to this static site. Below is the summary of every drawn epoch.",
    epochsDrawn: "Epochs drawn", totalDistributed: "Total distributed",
    ticketCheck: "Check a winning ticket", byWallet: "By wallet", byNumber: "By number",
    ticketNumber: "6-digit ticket number", check: "Check", chooseEpoch: "Choose epoch",
    checkTicketWin: "Check winning ticket", ticketsOwned: "Tickets owned", claimable: "Claimable reward",
    totalWon: "Total won", matchedDigits: "digits match in the same position",
    youWin: "This ticket wins", noWin: "This ticket did not win",
    invalidTicket: "The ticket number must be exactly 6 digits.",
    epochNotDrawn: "This epoch has not been drawn yet, so there is no winning number.",
    ticketNumbersUnavailable: "This wallet's ticket numbers cannot be read from the public sources available to this static site. The ticket count and claimable reward above are read directly from the MegaPop contract.",
    noTicketsEpoch: "This wallet has no tickets in this epoch.",
    hasTicketsRunning: "Tickets collected. Wait for the draw to see the result.",
    marketTitle: "PopDEX Markets", marketHero: "Which market is <span class=\"teal-win\">hot</span> right now?",
    marketDesc: "Price, volume, open interest, and funding for every PopDEX futures market, refreshed periodically.",
    totalMarkets: "Total markets", volume24: "24h volume", openInterest: "Open interest",
    marketList: "Market list", searchMarket: "Search markets…",
    sortVolume: "Sort by volume", sortOi: "Sort by open interest", sortUp: "Sort by gainers",
    sortDown: "Sort by losers", sortFunding: "Sort by funding", sortName: "Sort by name",
    price: "Price", change24: "24h change", funding: "Funding rate",
    markPrice: "Mark price", indexPrice: "Index price", high24: "24h high", low24: "24h low",
    bid: "Best bid", ask: "Best ask", volumeUnit: "Volume (units)", oiUnit: "Open interest (units)",
    fundingNext: "Next funding", fundingInterval: "Funding interval", hour: "hour",
    maxLeverage: "Max leverage", longShort: "Long/short ratio",
    longShortUnavailable: "The long/short ratio and largest-position ranking across the platform are not available from PopDEX public data.",
    vaultPositionHere: "Vault position in this market", noVaultPosition: "The Vault has no position in this market.",
    allMarkets: "All markets", priceChart: "Last 24 hours price chart",
    vaultTitle: "PopDEX Liquidity Vault",
    vaultDesc: "This vault is a shared pool: depositors' funds provide liquidity and backstop liquidations. Your share value follows the NAV, rising and falling with vault performance.",
    tvl: "Total vault funds", apr: "APR", nav: "Price per share (NAV)",
    totalShares: "Total shares", depositors: "Depositors", allTimePnl: "All-time PnL",
    insuranceFund: "Insurance fund", capacity: "Vault capacity", ofCap: "of cap",
    rules: "The rules", risks: "The risks",
    ruleMin: "Minimum deposit is 10 USDT.", ruleFee: "The vault manager fee is currently 0%.",
    ruleLock: "Funds are locked for {d} days, and the lock restarts for the whole balance on every new deposit.",
    ruleRedeem: "Withdrawals are capped at {p}% of the vault per 8 hours.",
    ruleVip: "Depositors can earn VIP tiers based on their share size.",
    riskApr: "APR is not a promised return and can change, including turning negative.",
    riskNav: "NAV can fall below your entry price.",
    riskLock: "The lock period and withdrawal cap mean funds cannot be taken out instantly.",
    navPerformance: "NAV performance", rangeDay: "1 Day", rangeWeek: "1 Week",
    rangeMonth: "1 Month", rangeAll: "All", rangeReturn: "Return this range",
    return7: "7-day return", return30: "30-day return", returnAll: "Return since start",
    maxDrawdown30: "Deepest 30-day drawdown", maxDrawdownAll: "Deepest drawdown since start",
    navNote: "NAV is account value divided by total shares at each history point, so deposits and withdrawals do not inflate the chart.",
    vaultPositions: "Vault open positions",
    vaultPositionsDesc: "This pool opens positions in every market to provide liquidity. Long means the vault bets on price rising, short means it bets on price falling.",
    longSize: "Long size", shortSize: "Short size", marginUsed: "Margin used",
    showAll: "Show all", showLess: "Show less",
    recentFills: "Recent trading activity", topDepositors: "Largest depositors",
    concentration: "One depositor holds {p}% of vault shares, so a large withdrawal from them would be felt across the whole vault.",
    concentrationOk: "Vault ownership is spread across {n} depositors.",
    top1: "Largest depositor", top10: "Top 10 depositors", shareOfVault: "of vault",
    shares: "Shares", avgPrice: "Average price", equity: "Current value",
    subvaults: "Subvaults and insurance fund", mainAccount: "Main account", insurance: "Insurance",
    checkShare: "Check a wallet's vault share", shareValue: "Share value", shareCount: "Share count",
    ownership: "Ownership", upl: "Unrealized PnL", lockedUntil: "Locked until",
    noShare: "This wallet holds no vault share.",
    status: "Status", lockDays: "day lock period",
    walletProfile: "Wallet profile", liveBadge: "Live", epochTickets: "Epoch tickets",
    unclaimed: "Unclaimed", ambassadorBadge: "Ambassador", notAmbassador: "Not an ambassador",
    activityDaily: "Daily activity", activeToday: "Active today", notActiveToday: "Not active today yet",
    noActivity: "No activity", activeDays: "active days of 30",
    streak: "Current streak", longestStreak: "Longest streak", lastActive: "Last active",
    trades: "trades", volume: "Volume", tapBar: "Tap a bar to see that day's detail.",
    positions: "Open positions", noPositions: "No open positions right now.",
    noPositionsDesc: "This wallet is not holding any futures position at the moment.",
    totalSize: "Total size", marketCol: "Market", side: "Side", size: "Size",
    entry: "Entry price", mark: "Mark price", leverage: "Leverage",
    liqPrice: "Liquidation price", liqDistance: "Liquidation distance", margin: "Margin",
    fundingFee: "Funding", realizedPnl: "Realized PnL", netProfit: "Net profit",
    openedAt: "Opened", roe: "ROE",
    accountStats: "Account statistics", accountValue: "Account value", pnlBars: "PnL bars",
    markers: "Fund source markers", moneyIn: "Money In", moneyOut: "Withdrawals", fees: "Fees", ledger: "Ledger",
    transactions: "transactions", noRecords: "No records in this range.",
    deposit: "Deposit", withdraw: "Withdrawal", transferIn: "Transfer in", transferOut: "Transfer out",
    reward: "MegaPop reward", rebate: "Referral rebate", other: "Other",
    tradeFee: "Trade fee", balanceBefore: "Balance before", balanceAfter: "Balance after",
    counterparty: "Transfer counterparty", sourceFrom: "Money in from",
    ledgerRecon: "Balance reconciliation", openingBalance: "Opening balance", closingBalance: "Closing balance",
    pnlComposition: "PnL composition", perMarket: "By market", cashEvents: "Cash-flow events",
    coverage: "Data coverage", coverageNote: "The ledger is read in 90-day windows up to 360 days back. Very active wallets may be truncated to the newest records that could be fetched.",
    equity: "Equity", availableMargin: "Available margin", usedMargin: "Used margin",
    balanceUsdt: "USDT balance", mmr: "MMR", futuresVolume: "Futures volume",
    totalReturn: "Total return", maxDrawdown: "Deepest drawdown",
    totalIn: "Total money in", totalOut: "Total money out",
    ambassador: "Ambassador points and status",
    ambassadorUnavailable: "Ambassador data could not be loaded right now. Try reloading this page.",
    ambNotRegisteredDesc: "This address is not registered in the PopDEX ambassador program, so it has no ambassador points yet. Points only count for the wallet registered when applying, once approved.",
    ambPending: "Under review", ambRejected: "Not approved",
    ambPendingDesc: "This address has applied to become an ambassador but is still awaiting review by the PopDEX team. Points only start counting once approved.",
    ambRejectedDesc: "This address's ambassador application was not approved, so no points are counted.",
    ambActive: "Active ambassador", ambMultiplier: "reward multiplier",
    ambTotalPoints: "Total points", ambRank: "Rank", ambOf: "of",
    ambThisWeek: "Points this week", ambContent: "From content", ambTask: "From tasks",
    ambTrading: "From trading", ambInvite: "From invites", ambPoints: "points",
    ambFeaturedIncl: "including featured bonus", ambCash: "Cash-pool eligible",
    dailyStats: "PopDEX Daily Statistics", marketUpDown: "Markets up / down", topGain: "Top gainer", topLoss: "Top loser", topVolume: "Top volume", ambDailyUpload: "Your Daily Ambassador Statistics", ambUploadedToday: "Uploaded today", ambNotUploadedToday: "Not uploaded today", ambDayStreak: "day streak", ambNoUpload: "no upload", ambDailyNote: "The number above each bar is that day's highest content score. Days are counted in UTC.",
    ambHowMuch: "How much trading is needed?",
    ambRules: "25,000 USDT of trading volume in a week earns 5 points, up to 150 trading points per week. Content points cap at 100 plus a 30 featured bonus, invites cap at 150, and task points have no weekly cap.",
    megapopHistory: "MegaPop history", totalWins: "Total winnings", epochsWon: "Epochs won",
    epochsJoined: "Epochs joined", bestWin: "Best win", totalTicketsAll: "Tickets across epochs",
    winningTicketsAll: "Total winning tickets",
    megapopNote: "Ticket counts per epoch are read directly from the MegaPop contract. Win amounts and claim status per epoch cannot be read from this static site's public sources; the total still-claimable reward is shown instead.",
    tradingActivity: "Trading activity", volume90: "90-day volume", avgTrade: "Average per trade",
    feesPaid: "Fees paid", winRate: "Win rate", makerTaker: "Maker / Taker",
    longShortTrades: "Long / Short trades", topMarkets: "Most traded markets",
    dailyVolume: "Daily volume", recentTrades: "Recent trades", time: "Time",
    qty: "Quantity", fee: "Fee", pnl: "PnL",
    fillsNote: "Computed from public trade history for the last 90 days, limited to the newest records that could be fetched.",
    liquidations: "Liquidations", noLiquidations: "No liquidations in the readable history.",
    transfers: "Deposits and withdrawals", noTransfers: "No deposits or withdrawals in the readable history.",
    vaultShare: "Vault share", vaultPage: "Vault page", since: "Since",
    dataLimits: "Data limits: public trade history covers the last 90 days; the ledger is read in 90-day windows; very active wallets are aggregated from the newest records that could be fetched.",
    updatedNote: "Refreshed periodically while this page is open.",
    type: "Type", amount: "Amount", balance: "Balance",
    showingLatest: "Showing latest",
    feesNote: "Fees and funding reduce your balance; a minus sign means money left your account.",
    ledgerNote: "The full ledger of every balance record in the readable range, newest first.",
    pnlByMarket: "PnL by market",
    ticketHintTitle: "Nothing checked yet",
    ticketHintDesc: "Enter a wallet address or a 6-digit ticket number, choose an epoch, then press check. The result appears here."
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
function fmtCompact(v) {
  const n = num(v), a = Math.abs(n);
  const units = lang === "id" ? [[1e9, "M"], [1e6, "jt"], [1e3, "rb"]] : [[1e9, "B"], [1e6, "M"], [1e3, "K"]];
  for (const [d, u] of units) if (a >= d) return fmt(n / d, a / d >= 100 ? 0 : 2) + " " + u;
  return fmt(n, 2);
}
function fmtPrice(v) {
  const n = Math.abs(num(v));
  return fmt(v, n >= 1000 ? 2 : n >= 1 ? 4 : 6);
}
function fmtDate(ms) {
  return new Date(Number(ms)).toLocaleString(locale(), { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
}
function fmtDay(ms) {
  return new Date(Number(ms)).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
function shortAddr(a) { return a && a.length > 14 ? a.slice(0, 8) + "…" + a.slice(-6) : a; }
function signed(v, digits = 2) {
  const n = num(v);
  return `<span class="${n > 0 ? "pos" : n < 0 ? "neg" : ""}">${n > 0 ? "+" : ""}${fmt(n, digits)}</span>`;
}
function pct(v, digits = 2) { return signed(num(v) * 100, digits) + "%"; }
const isAddress = (a) => /^0x[0-9a-fA-F]{40}$/.test((a || "").trim());
function loadingHtml(label) {
  return `<div class="loading"><img src="assets/logo.jpg" alt="">
    <div class="minicube-wrap"><div class="minicube3d"></div></div>
    <div>${label || t().loading}</div></div>`;
}

/* Rubik memuat: keping sungguhan berputar per lapisan, teracak lalu jadi. */
function initMiniRubik(cube) {
  if (!cube || cube.dataset.rubikInit) return;
  cube.dataset.rubikInit = "1";
  const S = 12, cubies = [];
  const COLORS = { U: "#f5b301", D: "#17a34a", F: "#3b2fe0", B: "#7c3aed", R: "#ff6b4a", L: "#0d9488" };
  const face = (dir, color) => {
    const i = document.createElement("i");
    const t = { U: "rotateX(90deg)", D: "rotateX(-90deg)", F: "", B: "rotateY(180deg)", R: "rotateY(90deg)", L: "rotateY(-90deg)" }[dir];
    i.style.transform = t + " translateZ(5.5px)";
    if (color) i.style.background = color;
    return i;
  };
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    if (!x && !y && !z) continue;
    const el = document.createElement("div"); el.className = "cubie";
    if (y === -1) el.appendChild(face("U", COLORS.U));
    if (y === 1) el.appendChild(face("D", COLORS.D));
    if (z === 1) el.appendChild(face("F", COLORS.F));
    if (z === -1) el.appendChild(face("B", COLORS.B));
    if (x === 1) el.appendChild(face("R", COLORS.R));
    if (x === -1) el.appendChild(face("L", COLORS.L));
    cube.appendChild(el);
    cubies.push({ el, pos: [x, y, z], rot: [1,0,0,0,1,0,0,0,1] });
  }
  const mul = (a, b) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let s = 0; for (let k = 0; k < 3; k++) s += a[i*3+k] * b[k*3+j]; r.push(s); } return r; };
  const rotAxis = (axis, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    if (axis === 0) return [1,0,0,0,c,-s,0,s,c];
    if (axis === 1) return [c,0,s,0,1,0,-s,0,c];
    return [c,-s,0,s,c,0,0,0,1];
  };
  const apply = (c, extra) => {
    const m = extra ? mul(extra, c.rot) : c.rot;
    let p = c.pos;
    if (extra) p = [extra[0]*p[0]+extra[1]*p[1]+extra[2]*p[2], extra[3]*p[0]+extra[4]*p[1]+extra[5]*p[2], extra[6]*p[0]+extra[7]*p[1]+extra[8]*p[2]];
    c.el.style.transform = `matrix3d(${m[0]},${m[3]},${m[6]},0,${m[1]},${m[4]},${m[7]},0,${m[2]},${m[5]},${m[8]},0,${p[0]*S},${p[1]*S},${p[2]*S},1)`;
  };
  const commit = (c, axis, deg) => {
    const m = rotAxis(axis, deg), p = c.pos;
    c.pos = [Math.round(m[0]*p[0]+m[1]*p[1]+m[2]*p[2]), Math.round(m[3]*p[0]+m[4]*p[1]+m[5]*p[2]), Math.round(m[6]*p[0]+m[7]*p[1]+m[8]*p[2])];
    c.rot = mul(m, c.rot); apply(c);
  };
  cubies.forEach((c) => apply(c));
  const scramble = [[1,1,90],[0,1,-90],[2,1,90],[1,-1,-90],[0,-1,90],[2,-1,-90],[1,0,90],[0,0,-90]];
  const solve = scramble.slice().reverse().map((mv) => [mv[0], mv[1], -mv[2]]);
  scramble.forEach((mv) => cubies.forEach((c) => { if (c.pos[mv[0]] === mv[1]) commit(c, mv[0], mv[2]); }));
  const phases = [{ moves: solve, step: 600, hold: 1600 }];
  let phase = 0, start = performance.now() + 200, committed = 0;
  const frame = (now) => {
    if (!cube.isConnected) return;
    const ph = phases[phase], t = Math.max(0, now - start), idx = Math.floor(t / ph.step);
    while (committed < Math.min(idx, ph.moves.length)) {
      const mv = ph.moves[committed++];
      cubies.forEach((c) => { if (c.pos[mv[0]] === mv[1]) commit(c, mv[0], mv[2]); });
    }
    if (idx < ph.moves.length) {
      const mv = ph.moves[idx], p = (t - idx * ph.step) / ph.step;
      const e = 0.65 * p + 0.35 * (p * p * p * (p * (p * 6 - 15) + 10));
      cubies.forEach((c) => { if (c.pos[mv[0]] === mv[1]) apply(c, rotAxis(mv[0], mv[2] * e)); else apply(c); });
      requestAnimationFrame(frame);
    } else if (t < ph.moves.length * ph.step + ph.hold) {
      requestAnimationFrame(frame);
    } else {
      scramble.forEach((mv) => cubies.forEach((c) => { if (c.pos[mv[0]] === mv[1]) commit(c, mv[0], mv[2]); }));
      committed = 0; start = now + 200;
      requestAnimationFrame(frame);
    }
  };
  requestAnimationFrame(frame);
}
new MutationObserver(() => {
  document.querySelectorAll(".minicube3d").forEach(initMiniRubik);
}).observe(document.documentElement, { childList: true, subtree: true });

function errorHtml() {
  return `<div class="error">${t().loadError} <button class="btn small" onclick="location.reload()">${t().retry}</button></div>`;
}
function emptyHtml(title, desc) {
  return `<div class="empty"><div class="mascot">🎟️</div><h3>${title}</h3><p class="muted">${desc || ""}</p></div>`;
}
function card(ac, inner, cls) {
  return `<section class="card has-strip ${cls || ""}" style="--ac:${ac}"><div class="strip"></div>${inner}</section>`;
}
function secTitle(ac, title, sideHtml) {
  return `<div class="sectitle" style="--ac:${ac}"><span class="idx">★</span><h2>${title}</h2><span class="rule"></span>${sideHtml ? `<span class="side">${sideHtml}</span>` : ""}</div>`;
}
function stat(ac, label, value, sub) {
  return `<div class="stat" style="--ac:${ac}"><div class="k">${label}</div><div class="v">${value}</div>${sub ? `<div class="sub">${sub}</div>` : ""}</div>`;
}
function ministat(ac, ac2, label, value) {
  return `<div class="ministat" style="--ac:${ac};--ac2:${ac2 || ac}"><div class="k">${label}</div><div class="v">${value}</div></div>`;
}
function barcodeHtml() {
  const widths = [3, 1, 2, 1, 4, 2, 1, 3, 1, 2, 5, 1, 2, 3, 1, 4, 1, 2, 1, 3];
  return `<span class="barcode" aria-hidden="true">${widths.map((w) => `<i style="width:${w}px"></i>`).join("")}</span>`;
}
function hashDigitsHtml(number, cls, compare) {
  const s = String(number).padStart(6, "0");
  return `<div class="hashdigits ${cls || ""}">${s.split("").map((d, i) => {
    let c = "";
    if (compare) c = compare[i] === d ? "match" : "miss";
    return `<span class="${c}">${d}</span>`;
  }).join("")}</div>`;
}
const TIER_COLORS = ["#f5b301", "#ff6b4a", "#7c3aed", "#0d9488", "#b9c0ff"];
function tierBarsHtml(info) {
  return info.tiers.map((tier, i) => {
    const r = info.results.find((x) => x.tier === tier.tier);
    const base = info.pool.payout || info.pool.total;
    const pctW = r && base ? Math.max(2, r.total / base * 100) : 0;
    const right = r
      ? `${fmtInt(r.tickets)} ${t().ticket.toLowerCase()} · ${fmt(r.total)} USDT`
      : tierPrizeLabel(tier);
    return `<div class="tierbar-row">
      <span><span class="tierdot" style="background:${TIER_COLORS[i] || "#ccc"}"></span>${tier.match} digit</span>
      <span class="tierbar"><i style="width:${pctW}%;background:${TIER_COLORS[i] || "#ccc"}"></i></span>
      <span class="mono">${right}</span></div>`;
  }).join("");
}

/* ---------- Grafik garis SVG dengan penanda ---------- */
function lineChartSvg(points, opts) {
  opts = opts || {};
  const W = 1000, H = opts.height || 300, pad = 26;
  const pts = points.filter((p) => Number.isFinite(p[1]));
  if (pts.length < 2) return `<p class="muted">${t().noRecords}</p>`;
  const minX = pts[0][0], maxX = pts[pts.length - 1][0];
  let minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
  if (opts.zero) { minY = Math.min(minY, 0); maxY = Math.max(maxY, 0); }
  const spanY = (maxY - minY) || 1;
  minY -= spanY * 0.08; maxY += spanY * 0.08;
  const X = (x) => pad + (maxX === minX ? 0.5 : (x - minX) / (maxX - minX)) * (W - pad * 2);
  const Y = (y) => H - pad - (y - minY) / (maxY - minY) * (H - pad * 2);
  const smooth = pts.map((p, i) => {
    const x = X(p[0]), y = Y(p[1]);
    if (!i) return `M${x},${y}`;
    const px = X(pts[i - 1][0]), py = Y(pts[i - 1][1]), mx = (px + x) / 2;
    return `C${mx},${py} ${mx},${y} ${x},${y}`;
  }).join(" ");
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const y = pad + f * (H - pad * 2);
    return `<line x1="${pad}" y1="${y}" x2="${W - pad}" y2="${y}" stroke="#d8d8c8" stroke-dasharray="5 6"/>`;
  }).join("");
  const zeroLine = minY < 0 && maxY > 0
    ? `<line x1="${pad}" y1="${Y(0)}" x2="${W - pad}" y2="${Y(0)}" stroke="#b9b29c" stroke-width="1.5"/>` : "";
  const markers = (opts.markers || []).map((m) => {
    const x = X(m.x), y = Y(m.y);
    return `<g><circle cx="${x}" cy="${y}" r="9" fill="${m.color}" stroke="#17142f" stroke-width="2.5"/>
      <text x="${x}" y="${y - 15}" text-anchor="middle" font-size="21" font-weight="900" fill="${m.color}">${m.glyph || "●"}</text>
      ${m.label ? `<text x="${x}" y="${y + 30}" text-anchor="middle" font-size="19" font-weight="800" fill="#17142f">${esc(m.label)}</text>` : ""}</g>`;
  }).join("");
  const hover = pts.map((p, i) => {
    const x = X(p[0]);
    const w = (W - pad * 2) / pts.length;
    return `<rect class="hover-zone" data-i="${i}" x="${x - w / 2}" y="0" width="${w}" height="${H}" fill="transparent"/>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" data-points='${JSON.stringify(pts)}' data-fmt="${opts.fmt || "usdt"}">
    ${grid}${zeroLine}
    <path d="${smooth} L${X(maxX)},${H - pad} L${X(minX)},${H - pad} Z" fill="${opts.fill || "rgba(59,47,224,.12)"}"/>
    <path d="${smooth}" fill="none" stroke="${opts.color || "#3b2fe0"}" stroke-width="4" stroke-linecap="round"/>
    ${markers}
    <circle class="hover-dot" r="8" fill="#fff" stroke="${opts.color || "#3b2fe0"}" stroke-width="4" style="display:none"/>
    ${hover}
  </svg>`;
}
function bindChartHover(wrap) {
  if (!wrap) return;
  const svg = wrap.querySelector("svg");
  if (!svg) return;
  const pts = JSON.parse(svg.dataset.points || "[]");
  if (pts.length < 2) return;
  const dot = svg.querySelector(".hover-dot");
  let tip = wrap.querySelector(".chart-tip");
  if (!tip) { tip = document.createElement("div"); tip.className = "chart-tip"; tip.style.display = "none"; wrap.appendChild(tip); }
  const W = 1000, H = Number(svg.viewBox.baseVal.height), pad = 26;
  const minX = pts[0][0], maxX = pts[pts.length - 1][0];
  let minY = Math.min(...pts.map((p) => p[1])), maxY = Math.max(...pts.map((p) => p[1]));
  const spanY = (maxY - minY) || 1; minY -= spanY * 0.08; maxY += spanY * 0.08;
  svg.querySelectorAll(".hover-zone").forEach((zone) => {
    const show = () => {
      const p = pts[Number(zone.dataset.i)];
      const x = pad + (maxX === minX ? 0.5 : (p[0] - minX) / (maxX - minX)) * (W - pad * 2);
      const y = H - pad - (p[1] - minY) / (maxY - minY) * (H - pad * 2);
      dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.style.display = "";
      const rect = wrap.getBoundingClientRect();
      tip.style.left = (x / W * rect.width) + "px";
      tip.style.top = (y / H * rect.height) + "px";
      tip.textContent = `${fmtDate(p[0])} · ${svg.dataset.fmt === "nav" ? fmt(p[1], 4) : fmt(p[1]) + " USDT"}`;
      tip.style.display = "";
    };
    zone.addEventListener("pointerenter", show);
    zone.addEventListener("pointerdown", show);
  });
  svg.addEventListener("pointerleave", () => { dot.style.display = "none"; tip.style.display = "none"; });
}
function barChartSvg(points) {
  const W = 1000, H = 170, pad = 26;
  const diffs = points.map((p, i) => [p[0], i ? p[1] - points[i - 1][1] : 0]);
  if (diffs.length < 2) return "";
  const maxD = Math.max(1e-9, ...diffs.map((d) => Math.abs(d[1])));
  const mid = H / 2, bw = Math.max(2, (W - pad * 2) / diffs.length - 2);
  const bars = diffs.map((d, i) => {
    const x = pad + i / (diffs.length - 1) * (W - pad * 2) - bw / 2;
    const h = Math.max(2, Math.abs(d[1]) / maxD * (H / 2 - 14));
    return `<rect x="${x}" y="${d[1] >= 0 ? mid - h : mid}" width="${bw}" height="${h}" rx="3" fill="${d[1] >= 0 ? "#17a34a" : "#ff3d5e"}"/>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img">
    <line x1="${pad}" y1="${mid}" x2="${W - pad}" y2="${mid}" stroke="#b9b29c" stroke-width="1.5"/>${bars}</svg>`;
}

/* ---------- Ambil data: perantara publik terbukti, antre sekuensial ----------
   Layanan PopDEX menolak panggilan langsung lintas situs dari GitHub Pages,
   jadi data diambil lewat perantara publik. Permintaan diantre satu-satu
   dengan jeda kecil agar tidak kena batas laju. */
const CUSTOM_PROXY = "";
let routeIdx = 0;
const ROUTES = [
  ...(CUSTOM_PROXY ? [(url) => CUSTOM_PROXY.replace(/\/$/, "") + "/?url=" + encodeURIComponent(url)] : []),
  (url) => "https://corsproxy.link/?" + encodeURIComponent(url),
  (url) => "https://corsproxy.site/?" + encodeURIComponent(url),
  (url) => url
];
let fetchChain = Promise.resolve();
function queued(fn) {
  const run = fetchChain.then(fn, fn);
  fetchChain = run.then(() => new Promise((r) => setTimeout(r, 90)),
    () => new Promise((r) => setTimeout(r, 90)));
  return run;
}
async function fetchJson(url, options) {
  return queued(async () => {
    let lastErr;
    for (let i = 0; i < ROUTES.length; i++) {
      const idx = (routeIdx + i) % ROUTES.length;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 15000);
          const res = await fetch(ROUTES[idx](url), { ...options, signal: ctrl.signal });
          clearTimeout(timer);
          if (res.status === 429) {
            await new Promise((r) => setTimeout(r, 900 * (attempt + 1)));
            continue;
          }
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          routeIdx = idx;
          return data;
        } catch (e) {
          lastErr = e;
          await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
        }
      }
    }
    throw lastErr;
  });
}
async function apiGet(path) {
  const j = await fetchJson(API + path);
  if (j && j.code && String(j.code) !== "200") throw new Error(j.msg || j.code);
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
    if (j.total && rows.length >= Number(j.total)) break;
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
async function epochInfo(epoch, fresh) {
  if (!fresh && epochCache.has(epoch)) return epochCache.get(epoch);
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
  let pool = { total: 0, injected: 0, rollover: 0, rolloverOut: 0, payout: 0 };
  const poolBase = Number(wordAt(poolHex, 0)) / 32;
  if (Number(wordAt(poolHex, poolBase)) > 0) {
    pool = {
      total: Number(wordAt(poolHex, poolBase + 2)) / 1e6,
      injected: Number(wordAt(poolHex, poolBase + 3)) / 1e6,
      rollover: Number(wordAt(poolHex, poolBase + 4)) / 1e6,
      rolloverOut: Number(wordAt(poolHex, poolBase + 5)) / 1e6,
      payout: Number(wordAt(poolHex, poolBase + 6)) / 1e6
    };
  }
  const info = {
    epoch: Number(w(0)), status: Number(w(1)),
    startAt: Number(w(9)), endAt: Number(w(10)), drawAt: Number(w(11)),
    winningNumber: Number(w(12)),
    winningTickets: Number(w(14)), winningUsers: Number(w(15)),
    ticketsCollected: Math.floor(Number(w(2)) / 1e12 / 30000), ticketsToday: 0,
    tiers, results, pool
  };
  epochCache.set(epoch, info);
  return info;
}
async function allEpochs() {
  const latest = await latestEpoch();
  const list = [];
  for (let e = latest; e >= 1; e--) list.push(await epochInfo(e, e === latest));
  return { latest, list };
}
async function walletTickets(epoch, addr) {
  const hex = await rpcCall("0xb9ee7bac" + uintArg(epoch) + addrArg(addr));
  const v = wordAt(hex, 0);
  return v > 1000000n ? null : Number(v);
}
async function walletClaimable(addr) {
  const hex = await rpcCall("0xa583024b" + addrArg(addr));
  return Number(wordAt(hex, 0)) / 1e6;
}
function statusLabel(s) {
  return [t().statusRunning, t().statusPending, t().statusDrawing, t().statusPaid][s] || "-";
}
function tierPrizeLabel(tier) {
  if (tier.payoutType === 1) return fmt(Number(tier.payoutValue) / 1e16, 0) + "% " + t().ofPool;
  return fmt(Number(tier.payoutValue) / 1e18, 0) + " USDT";
}

/* ---------- Daftar pantauan: lokal, mulai kosong ---------- */
function getWatchlist() {
  try {
    const raw = JSON.parse(localStorage.getItem("popdex-watchlist") || "[]");
    return raw.map((x) => typeof x === "string"
      ? { a: x.toLowerCase(), label: "", pinned: false }
      : { a: String(x.a || "").toLowerCase(), label: x.label || "", pinned: !!x.pinned })
      .filter((x) => isAddress(x.a))
      .sort((x, y) => (y.pinned - x.pinned));
  } catch { return []; }
}
function setWatchlist(list) { localStorage.setItem("popdex-watchlist", JSON.stringify(list)); }

let countdownTimer = null;
let refreshTimer = null;
function startCountdown(endAt) {
  clearInterval(countdownTimer);
  const tick = () => {
    const el = document.getElementById("countdown");
    if (!el) { clearInterval(countdownTimer); return; }
    let diff = Math.max(0, endAt - Date.now());
    const d = Math.floor(diff / DAY); diff -= d * DAY;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    el.innerHTML = [[d, t().rangeDay.replace(/^1 /, "")], [h, lang === "id" ? "Jam" : "Hours"],
      [m, lang === "id" ? "Menit" : "Minutes"], [s, lang === "id" ? "Detik" : "Seconds"]]
      .map(([v, k]) => `<div><b>${v}</b><span>${k}</span></div>`).join("");
  };
  tick();
  countdownTimer = setInterval(tick, 1000);
}
function autoRefresh(seconds, fn) {
  clearInterval(refreshTimer);
  refreshTimer = setInterval(() => { if (!document.hidden) fn(); }, seconds * 1000);
}
function searchFormHtml(idPrefix) {
  return `<form class="searchrow" id="${idPrefix}Form">
      <input id="${idPrefix}Input" placeholder="${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
      <button class="btn" type="submit">${t().track} →</button>
    </form>
    <p class="muted" id="${idPrefix}Msg"></p>`;
}
function bindSearch(idPrefix) {
  const form = document.getElementById(idPrefix + "Form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById(idPrefix + "Input").value.trim();
    if (!isAddress(addr)) {
      document.getElementById(idPrefix + "Msg").textContent = t().invalidAddress;
      return;
    }
    location.hash = "#/wallet/" + addr.toLowerCase();
  });
}
function heroBannerHtml(cls, label, labelCls) {
  return `<div class="hero-banner ${cls}">
    <span class="ledger-tag">POP HASH LEDGER</span>
    <span class="orbit">✦</span>
    <span class="epochlabel ${labelCls || ""}">${label}</span>
  </div>`;
}

/* ---------- Beranda ---------- */

async function dailyStatsHtml(current) {
  try {
    const [tickersRaw, vaults] = await Promise.all([
      apiGetAll("/public/market/tickers?category=Futures&limit=100", 3),
      apiGet("/vaults?vaultType=Protocol&limit=20").then((j) => j.data || []).catch(() => [])
    ]);
    const tickers = tickersRaw.filter((x) => x.status === "Trading" || !x.status);
    if (!tickers.length) return "";
    const vol = tickers.reduce((s, x) => s + num(x.turnover24h), 0);
    const oi = tickers.reduce((s, x) => s + num(x.openInterest) * num(x.markPrice), 0);
    const up = tickers.filter((x) => num(x.price24hPcnt) > 0).length;
    const down = tickers.filter((x) => num(x.price24hPcnt) < 0).length;
    const sorted = [...tickers].sort((a, b) => num(b.price24hPcnt) - num(a.price24hPcnt));
    const gain = sorted[0], loss = sorted[sorted.length - 1];
    const topVol = [...tickers].sort((a, b) => num(b.turnover24h) - num(a.turnover24h))[0];
    const btc = tickers.find((x) => x.symbol === "BTCUSDT"), eth = tickers.find((x) => x.symbol === "ETHUSDT");
    const v = vaults[0];
    const row = (label, x, val) => x ? `<p style="margin:6px 0"><span class="muted">${label}</span> <a href="#/market/${esc(x.symbol)}"><b>${esc(x.symbol)}</b></a> <b>${val}</b></p>` : "";
    return secTitle("#3b2fe0", t().dailyStats) + card("#3b2fe0", `
      <div class="statgrid">
        ${stat("#0d9488", t().volume24, fmtCompact(vol) + " USDT")}
        ${stat("#7c3aed", t().openInterest, fmtCompact(oi) + " USDT")}
        ${stat("#ff6b4a", t().ticketsToday, fmtInt(current.ticketsToday || 0))}
        ${v ? stat("#7c3aed", "Vault TVL · APR", fmtCompact(v.totalEquity) + " USDT · " + fmt(num(v.apr) * 100) + "%") : ""}
        ${stat("#17a34a", t().marketUpDown, up + " / " + down)}
        ${btc ? stat("#f5b301", "BTC", fmtPrice(btc.lastPrice) + " USDT") : ""}
        ${eth ? stat("#3b2fe0", "ETH", fmtPrice(eth.lastPrice) + " USDT") : ""}
        ${stat("#ff6b4a", t().poolLabel, fmtCompact(current.pool.total) + " USDT")}
      </div>
      ${row(t().topGain, gain, pct(gain && gain.price24hPcnt))}
      ${row(t().topLoss, loss, pct(loss && loss.price24hPcnt))}
      ${row(t().topVolume, topVol, fmtCompact(topVol && topVol.turnover24h) + " USDT")}`);
  } catch { return ""; }
}

async function watchlistCardsHtml(latest) {
  const list = getWatchlist();
  if (!list.length) return "";
  const cards = [];
  for (const w of list.slice(0, 6)) {
    let overview = null, positions = [], tickets = null;
    try {
      overview = (await apiGet(`/account/${w.a}/overview`)).data;
      positions = (await apiGet(`/account/${w.a}/positions`)).data || [];
      tickets = await walletTickets(latest, w.a);
    } catch { /* kartu tetap tampil dengan tanda strip */ }
    const upl = overview && overview.balances && overview.balances[0] ? num(overview.balances[0].upl) : null;
    cards.push(`<div class="watchcard">
      <div class="chips">
        <b>${esc(w.label || t().walletProfile)}</b>
        ${w.pinned ? `<span class="badge gold">★ ${t().pinned}</span>` : ""}
        <span class="chip"><a href="#/wallet/${w.a}">${shortAddr(w.a)}</a></span>
      </div>
      <div class="statgrid" style="margin-top:14px">
        ${stat("#0d9488", t().positionsOpen, fmtInt(positions.length))}
        ${stat("#17a34a", t().unrealized, upl === null ? "-" : signed(upl) + " USDT")}
        ${stat("#ff6b4a", t().ticketsThisEpoch, tickets === null ? "-" : fmtInt(tickets))}
        ${stat("#f5b301", t().accountValue, overview ? fmtCompact(overview.accountEquity) + " USDT" : "-")}
      </div>
      <p style="margin:14px 0 0"><a class="btn teal small" href="#/wallet/${w.a}">${t().openProfile} →</a>
      <button type="button" class="btn small ghost" data-pin="${w.a}">${w.pinned ? "★" : "☆"} ${t().pinned}</button></p>
    </div>`);
  }
  return secTitle("#0d9488", t().watchlist) + `<div class="watchgrid">${cards.join("")}</div>`;
}

async function renderHome() {
  app.innerHTML = loadingHtml();
  window.__dataReady = false;
  try {
    const { latest, list } = await allEpochs();
    const current = list[0];
    const history = list.slice(1);
    const last = history[0];
    const watchHtml = await watchlistCardsHtml(latest);
    const dailyStats = await dailyStatsHtml(current);
    let ambDailyHtml = "";
    const watched = getWatchlist();
    if (watched.length) {
      const amb = await fetchAmbassador(watched[0].a).catch(() => null);
      if (amb && amb.found && amb.status === "approved") ambDailyHtml = dailyUploadHtml(amb.daily);
    }
    app.innerHTML = `
      <section class="card hero">
        ${heroBannerHtml("", t().currentEpoch)}
        <div class="hero-body">
            <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>MEGAPOP LIVE
              <span class="draw-note">${t().drawNote}</span></div>
            <h1>${t().heroTitle}</h1>
            <p class="hero-desc">${t().heroDesc}</p>
            <div class="pool-label">${t().poolLabel} · ${t().epoch} #${current.epoch}</div>
            <div class="pool">${fmt(current.pool.total)} <span class="usdt">USDT</span></div>
            <div class="ministats">
              ${ministat("#ff6b4a", "#c73e1d", t().totalTickets, fmtInt(current.ticketsCollected || 0))}
              ${ministat("#0d9488", "#0f766e", t().rolloverIn, fmtCompact(current.pool.rollover) + " USDT")}
              ${ministat("#f5b301", "#b45309", t().volumePerTicket, fmtInt(30000) + " USDT")}
            </div>
          </div>
          <div class="countdown-stub">
            <div class="countdown-title">${t().nextDraw} · ${fmtDate(current.endAt)}</div>
            <div class="countdown" id="countdown"></div>
            <div class="countdown-foot"><span class="lbl">POP HASH</span>${barcodeHtml()}</div>
          </div>
        </div>
        <div class="hero-search">
          <div class="search-label"><span class="badge teal">◎</span> ${t().searchLabel}</div>
          ${searchFormHtml("walletSearch")}
          <p class="note">${t().searchNote}</p>
        </div>
      </section>
      ${ambDailyHtml}
      ${dailyStats}
      ${watchHtml}
      ${last ? secTitle("#ff6b4a", `${t().lastResult} · ${t().epoch} #${last.epoch}`,
        `<a href="#/epoch/${last.epoch}">${t().viewDetail} →</a>`) +
        card("#f5b301", `
          <div class="pool-label">${t().popHash}</div>
          ${hashDigitsHtml(last.winningNumber)}
          <div class="statgrid">
            ${stat("#17a34a", t().distributed, fmt(last.pool.payout) + " USDT")}
            ${stat("#ff6b4a", t().winningTickets, fmtInt(last.winningTickets))}
            ${stat("#0d9488", t().winners, fmtInt(last.winningUsers))}
            ${stat("#f5b301", t().rollover, fmt(last.pool.rolloverOut || last.pool.rollover) + " USDT")}
          </div>
          <div style="margin-top:16px">${tierBarsHtml(last)}</div>`) : ""}
      ${secTitle("#7c3aed", t().tiers)}
      ${card("#7c3aed", `<div class="tiergrid">
        ${current.tiers.map((tier, i) => `<div class="tiercard" style="--ac:${TIER_COLORS[i] || "#ccc"}">
          <div class="matchnum">${tier.match}</div>
          <div class="matchlabel">${t().match}</div>
          <div class="prizeval">${tierPrizeLabel(tier)}</div>
        </div>`).join("")}
      </div>`)}
      ${secTitle("#3b2fe0", t().allEpochs)}
      <div class="epochgrid">
        ${history.map((h) => `<button type="button" class="epochcard" data-epoch="${h.epoch}" style="--ac:${h.status === 0 ? "#17a34a" : "#3b2fe0"}">
          <span class="wm">#${h.epoch}</span>
          <span class="top"><b>${t().epoch} #${h.epoch}</b>
            <span class="badge ${h.status === 0 ? "long" : "indigo"}">${statusLabel(h.status)}</span>
            <span class="hash">${h.winningNumber ? String(h.winningNumber).padStart(6, "0") : "------"}</span></span>
          <span class="epochmeta">
            <span><span class="k">${t().pool}</span><br><span class="v">${fmtCompact(h.pool.total)} USDT</span></span>
            <span><span class="k">${t().distributed}</span><br><span class="v">${fmtCompact(h.pool.payout)} USDT</span></span>
            <span><span class="k">${t().winningTickets}</span><br><span class="v">${fmtInt(h.winningTickets)}</span></span>
          </span>
          <span class="foot">${fmtDay(h.startAt)} — ${fmtDay(h.endAt)} UTC</span>
        </button>`).join("")}
      </div>
      <p class="muted" style="margin-top:18px">${t().dataNote}</p>`;
    bindSearch("walletSearch");
    document.querySelectorAll("[data-pin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = getWatchlist().map((w) => w.a === btn.dataset.pin ? { ...w, pinned: !w.pinned } : w);
        setWatchlist(list); renderHome();
      });
    });
    window.__dataReady = true;
    startCountdown(current.endAt);
    document.querySelectorAll("[data-epoch]").forEach((el) => {
      el.addEventListener("click", () => { location.hash = "#/epoch/" + el.dataset.epoch; });
    });
    autoRefresh(60, () => { if ((location.hash || "#/") === "#/") renderHome(); });
  } catch (e) {
    console.error(e);
    app.innerHTML = card("#0d9488", `<h2>${t().searchWallet}</h2>${searchFormHtml("walletSearch")}`) + (window.__dataReady = true, errorHtml());
    bindSearch("walletSearch");
  }
}

/* ---------- Detail Epoch dan Leaderboard ---------- */
async function renderEpoch(epoch) {
  app.innerHTML = loadingHtml();
  try {
    const h = await epochInfo(epoch);
    const drawn = h.status === 3 || h.winningNumber > 0;
    app.innerHTML = `
      <p><a href="#/">← ${t().backHome}</a></p>
      ${secTitle("#ff6b4a", `${t().epoch} #${h.epoch}`,
        `<span class="badge ${drawn ? "gold" : "long"}">${statusLabel(h.status)}</span>`)}
      <p class="muted">${fmtDate(h.startAt)} — ${fmtDate(h.endAt)} · ${t().nextDraw}: ${fmtDate(h.drawAt || h.endAt)}</p>
      ${drawn
        ? card("#f5b301", `<div class="pool-label">${t().popHash} · ${t().winningNumber}</div>${hashDigitsHtml(h.winningNumber, "big")}`)
        : card("#ff6b4a", `<div class="countdown-title" style="color:#c73e1d">${t().nextDraw} · ${fmtDate(h.endAt)}</div>
            <div class="countdown" id="countdown"></div>`)}
      <div class="statgrid" style="margin-bottom:20px">
        ${stat("#ff6b4a", t().prizePool, fmt(h.pool.total) + " USDT")}
        ${stat("#0d9488", t().feesInjected, fmt(h.pool.injected) + " USDT",
          `${t().rolloverIn}: ${fmt(h.pool.rollover)} USDT`)}
        ${stat("#17a34a", t().distributed, fmt(h.pool.payout) + " USDT",
          h.pool.total ? fmt(h.pool.payout / h.pool.total * 100, 1) + "%" : "")}
        ${stat("#f5b301", t().rollover, fmt(h.pool.rolloverOut) + " USDT")}
        ${stat("#ff6b4a", t().totalTickets, t().notAvailable)}
        ${stat("#ff6b4a", t().ticketsToday, t().notAvailable)}
        ${stat("#f5b301", t().winningTickets, fmtInt(h.winningTickets))}
        ${stat("#0d9488", t().winners, fmtInt(h.winningUsers))}
        ${stat("#7c3aed", t().avgWin, h.winningUsers ? fmt(h.pool.payout / h.winningUsers) + " USDT" : "-")}
      </div>
      ${secTitle("#7c3aed", t().distribution)}
      ${card("#7c3aed", `
        ${tierBarsHtml(h)}
        <div class="tablewrap" style="margin-top:16px"><table>
          <tr><th>${t().match}</th><th>${t().tierRule}</th><th>${t().winningTickets}</th><th>${t().winners}</th><th>${t().perTicket}</th><th>${t().totalPaidTier}</th></tr>
          ${h.tiers.map((tier, i) => {
            const r = h.results.find((x) => x.tier === tier.tier);
            return `<tr><td><span class="tierdot" style="background:${TIER_COLORS[i] || "#ccc"}"></span><b>${tier.match}</b></td>
              <td>${tierPrizeLabel(tier)}</td>
              <td>${r ? fmtInt(r.tickets) : "-"}</td><td>${r ? fmtInt(r.users) : "-"}</td>
              <td>${r && r.perTicket ? fmt(r.perTicket) + " USDT" : "-"}</td>
              <td>${r ? fmt(r.total) + " USDT" : "-"}</td></tr>`;
          }).join("")}
        </table></div>`)}
      ${secTitle("#f5b301", t().winners)}
      ${card("#f5b301", `<div class="notice" style="margin:0">${t().winnersUnavailable}</div>`)}`;
    if (!drawn) startCountdown(h.endAt);
  } catch (e) { app.innerHTML = errorHtml(); }
}

async function renderLeaderboard() {
  app.innerHTML = loadingHtml();
  try {
    const { list } = await allEpochs();
    const drawn = list.filter((h) => h.status === 3 || h.winningNumber > 0);
    const totalPaid = drawn.reduce((s, h) => s + h.pool.payout, 0);
    const totalTickets = drawn.reduce((s, h) => s + h.winningTickets, 0);
    app.innerHTML = `
      <section class="card hero">
        ${heroBannerHtml("gold", t().leaderboardTitle, "gold")}
        <div class="hero-body" style="grid-template-columns:1fr">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>MEGAPOP
              <span class="epoch-pill">${drawn.length} ${t().epochsDrawn}</span></div>
            <h1>${t().leaderboardTitle}</h1>
            <div class="ministats">
              ${ministat("#f5b301", "#b45309", t().totalDistributed, fmtCompact(totalPaid) + " USDT")}
              ${ministat("#ff6b4a", "#c73e1d", t().winningTickets, fmtInt(totalTickets))}
              ${ministat("#0d9488", "#0f766e", t().winners, fmtInt(drawn.reduce((s, h) => s + h.winningUsers, 0)))}
            </div>
          </div>
        </div>
      </section>
      <div class="notice">${t().leaderboardUnavailable}</div>
      ${secTitle("#f5b301", t().allEpochs)}
      ${card("#f5b301", `<div class="tablewrap"><table>
        <tr><th>${t().epoch}</th><th>${t().popHash}</th><th>${t().pool}</th><th>${t().distributed}</th><th>${t().winningTickets}</th><th>${t().winners}</th><th></th></tr>
        ${drawn.map((h, i) => `<tr>
          <td><span class="medal ${i < 3 ? "r" + (i + 1) : ""}" style="width:30px;height:30px;display:inline-flex">${h.epoch}</span></td>
          <td class="mono"><b>${String(h.winningNumber).padStart(6, "0")}</b></td>
          <td>${fmt(h.pool.total)} USDT</td><td>${fmt(h.pool.payout)} USDT</td>
          <td>${fmtInt(h.winningTickets)}</td><td>${fmtInt(h.winningUsers)}</td>
          <td><a href="#/epoch/${h.epoch}">${t().viewDetail} →</a></td></tr>`).join("")}
      </table></div>`)}`;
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
      <section class="card hero">
        ${heroBannerHtml("coral", t().ticketCheck, "coral")}
        <div class="hero-body" style="grid-template-columns:1fr;padding-bottom:8px">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>MEGAPOP
              <span class="epoch-pill">${t().epoch} #${latest}</span></div>
            <h1>${t().ticketCheck}</h1>
          </div>
        </div>
        <div class="hero-search" style="border-top:0;margin-top:0;padding-top:6px">
          <div class="tabsrow">
            <button type="button" class="tabbtn active" id="tabWallet" style="--ac:#c73e1d">${t().byWallet}</button>
            <button type="button" class="tabbtn" id="tabNumber" style="--ac:#f5b301">${t().byNumber}</button>
          </div>
          <div id="paneWallet">
            <form class="searchrow" id="ticketWalletForm">
              <input id="ticketWalletInput" placeholder="${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
              <select id="ticketWalletEpoch" class="sortselect190">${options.join("")}</select>
              <button class="btn coral" type="submit">${t().checkTicketWin}</button>
            </form>
            <div id="ticketWalletResult" style="margin-top:16px">${emptyHtml(t().ticketHintTitle, t().ticketHintDesc)}</div>
          </div>
          <div id="paneNumber" style="display:none">
            <form class="searchrow" id="ticketForm">
              <input id="ticketInput" inputmode="numeric" maxlength="6" placeholder="${t().ticketNumber}">
              <select id="ticketEpoch" class="sortselect190">${options.join("")}</select>
              <button class="btn gold" type="submit" id="ticketCheckBtn" disabled>${t().check}</button>
            </form>
            <div id="ticketResult" style="margin-top:16px">${emptyHtml(t().ticketHintTitle, t().ticketHintDesc)}</div>
          </div>
        </div>
      </section>`;
    const tabW = document.getElementById("tabWallet"), tabN = document.getElementById("tabNumber");
    const paneW = document.getElementById("paneWallet"), paneN = document.getElementById("paneNumber");
    tabW.addEventListener("click", () => {
      tabW.classList.add("active"); tabN.classList.remove("active", "goldtab");
      paneW.style.display = ""; paneN.style.display = "none";
    });
    tabN.addEventListener("click", () => {
      tabN.classList.add("active", "goldtab"); tabW.classList.remove("active");
      paneN.style.display = ""; paneW.style.display = "none";
    });
    const ticketInput = document.getElementById("ticketInput");
    ticketInput.addEventListener("input", () => {
      ticketInput.value = ticketInput.value.replace(/\D/g, "").slice(0, 6);
      document.getElementById("ticketCheckBtn").disabled = ticketInput.value.length !== 6;
    });
    document.getElementById("ticketForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const out = document.getElementById("ticketResult");
      const number = ticketInput.value.trim();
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
        out.innerHTML = `
          <div class="pool-label">${t().popHash} ${t().epoch} #${info.epoch}</div>
          ${hashDigitsHtml(winning)}
          <div class="pool-label">${t().ticketNumber}</div>
          ${hashDigitsHtml(number, "big", winning)}
          <div class="statgrid">
            ${stat("#0d9488", `${matches} ${t().matchedDigits}`,
              tier ? `${t().youWin}` : t().noWin,
              tier ? (result && result.perTicket ? fmt(result.perTicket) + " USDT " + t().perTicket : tierPrizeLabel(tier)) : "")}
            ${stat("#f5b301", t().winningTickets, fmtInt(info.winningTickets))}
            ${stat("#ff6b4a", t().distributed, fmt(info.pool.payout) + " USDT")}
          </div>
          <p style="margin:14px 0 0"><a href="#/epoch/${info.epoch}">${t().viewDetail} →</a></p>`;
      } catch { out.innerHTML = errorHtml(); }
    });
    const walletCheck = async () => {
      const out = document.getElementById("ticketWalletResult");
      const addr = document.getElementById("ticketWalletInput").value.trim();
      if (!isAddress(addr)) { out.innerHTML = `<div class="error">${t().invalidAddress}</div>`; return; }
      out.innerHTML = loadingHtml();
      try {
        const epoch = Number(document.getElementById("ticketWalletEpoch").value);
        const [info, tickets, claimable] = await Promise.all([
          epochInfo(epoch), walletTickets(epoch, addr), walletClaimable(addr)
        ]);
        const drawn = info.status === 3 || info.winningNumber > 0;
        out.innerHTML = `
          <div class="chips">
            <span class="chip"><a href="#/wallet/${addr.toLowerCase()}">${shortAddr(addr)}</a></span>
            <span class="badge ${drawn ? "gold" : "long"}">${t().epoch} #${epoch} · ${statusLabel(info.status)}</span>
            ${drawn ? `<span class="badge indigo">${t().popHash} ${String(info.winningNumber).padStart(6, "0")}</span>` : ""}
            <a class="btn teal small" href="#/wallet/${addr.toLowerCase()}">${t().openProfile} →</a>
          </div>
          <div class="statgrid" style="margin-top:14px">
            ${stat("#ff6b4a", `${t().ticketsOwned} (#${epoch})`, tickets === null ? "-" : fmtInt(tickets))}
            ${stat("#17a34a", t().claimable, fmt(claimable) + " USDT")}
            ${stat("#f5b301", t().winningTickets, drawn ? fmtInt(info.winningTickets) : "-")}
            ${stat("#0d9488", t().winners, drawn ? fmtInt(info.winningUsers) : "-")}
          </div>
          ${tickets === 0 ? emptyHtml(t().noTicketsEpoch, "") : ""}
          ${tickets > 0 && !drawn ? `<div class="notice" style="margin-top:14px">${t().hasTicketsRunning}</div>` : ""}
          ${tickets > 0 ? `<div class="notice" style="margin-top:14px">${t().ticketNumbersUnavailable}</div>` : ""}`;
      } catch { out.innerHTML = errorHtml(); }
    };
    document.getElementById("ticketWalletForm").addEventListener("submit", (e) => { e.preventDefault(); walletCheck(); });
    document.getElementById("ticketWalletEpoch").addEventListener("change", () => {
      if (document.getElementById("ticketWalletInput").value.trim()) walletCheck();
    });
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Market ---------- */
function positionCardHtml(p, extra) {
  const isLong = String(p.positionSide).toLowerCase().includes("long");
  const qty = Math.abs(num(p.holdQty)), mark = num(p.markPrice), entry = num(p.avgOpenPrice);
  const notional = qty * mark;
  const margin = num(p.initialMargin);
  const roe = margin ? num(p.unPnl) / margin * 100 : 0;
  const liq = num(p.liquidationPrice);
  const liqDist = liq > 0 && mark ? Math.abs(mark - liq) / mark * 100 : null;
  return `<div class="poscard" style="--ac:${isLong ? "#17a34a" : "#ff3d5e"}">
    <div class="chips">
      <span class="sym">${esc(p.symbol)}</span>
      <span class="badge ${isLong ? "long" : "short"}">${isLong ? "LONG" : "SHORT"}</span>
      <span class="badge indigo">${fmt(p.symbolLeverage, 0)}x</span>
      ${p.marginMode ? `<span class="badge">${esc(p.marginMode)}</span>` : ""}
      <span style="margin-left:auto" class="big-num">${signed(p.unPnl)} USDT</span>
    </div>
    <div class="kvgrid">
      <div class="kv"><div class="k">${t().size}</div><div class="v">${fmtCompact(notional)} USDT</div><div class="sub muted">${fmt(qty, 4)}</div></div>
      <div class="kv"><div class="k">${t().entry} → ${t().mark}</div><div class="v">${fmtPrice(entry)} → ${fmtPrice(mark)}</div></div>
      <div class="kv"><div class="k">${t().margin}</div><div class="v">${fmt(margin)} USDT</div></div>
      <div class="kv"><div class="k">${t().liqPrice}</div><div class="v">${liq > 0 ? fmtPrice(liq) : "-"}</div>
        ${liqDist !== null ? `<div class="sub ${liqDist < 10 ? "neg" : "muted"}">${t().liqDistance} ${fmt(liqDist, 1)}%</div>` : ""}</div>
      <div class="kv"><div class="k">${t().roe}</div><div class="v">${signed(roe)}%</div></div>
      <div class="kv"><div class="k">${t().fundingFee}</div><div class="v">${signed(p.fundingFee, 4)} USDT</div></div>
      <div class="kv"><div class="k">${t().realizedPnl}</div><div class="v">${signed(p.realizedPnl)} USDT</div></div>
      <div class="kv"><div class="k">${t().netProfit}</div><div class="v">${signed(p.netProfit)} USDT</div></div>
      ${p.createdAt ? `<div class="kv"><div class="k">${t().openedAt}</div><div class="v" style="font-size:13px">${fmtDate(p.createdAt)}</div></div>` : ""}
      ${extra || ""}
    </div>
  </div>`;
}
function positionsHtml(positions) {
  if (!positions.length) return emptyHtml(t().noPositions, t().noPositionsDesc);
  const totalSize = positions.reduce((s, p) => s + Math.abs(num(p.holdQty)) * num(p.markPrice), 0);
  const totalUpl = positions.reduce((s, p) => s + num(p.unPnl), 0);
  return `<div class="statgrid" style="margin-bottom:14px">
      ${stat("#0d9488", t().positionsOpen, fmtInt(positions.length))}
      ${stat("#3b2fe0", t().totalSize, fmtCompact(totalSize) + " USDT")}
      ${stat("#17a34a", t().unrealized, signed(totalUpl) + " USDT")}
    </div>
    <div class="posgrid">${positions.map((p) => positionCardHtml(p)).join("")}</div>`;
}

async function renderMarket() {
  app.innerHTML = loadingHtml();
  try {
    let tickers = await apiGetAll("/public/market/tickers?category=Futures&limit=100", 3);
    tickers = tickers.filter((x) => x.status === "Trading" || !x.status);
    const totalVolume = tickers.reduce((s, x) => s + num(x.turnover24h), 0);
    const totalOi = tickers.reduce((s, x) => s + num(x.openInterest) * num(x.markPrice), 0);
    app.innerHTML = `
      <section class="card hero">
        ${heroBannerHtml("teal", `${t().marketTitle} · ${tickers.length} ${t().market.toLowerCase()}`, "teal")}
        <div class="hero-body" style="grid-template-columns:1fr">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>POPDEX LIVE
              <span class="epoch-pill">${tickers.length} ${t().market.toLowerCase()}</span>
              <span class="draw-note">${t().updatedNote}</span></div>
            <h1>${t().marketHero}</h1>
            <p class="hero-desc">${t().marketDesc}</p>
            <div class="ministats">
              ${ministat("#0d9488", "#0f766e", t().totalMarkets, fmtInt(tickers.length))}
              ${ministat("#0f766e", "#0f766e", t().volume24, fmtCompact(totalVolume) + " USDT")}
              ${ministat("#7c3aed", "#5b21b6", t().openInterest, fmtCompact(totalOi) + " USDT")}
            </div>
          </div>
        </div>
      </section>
      ${secTitle("#0d9488", t().marketList, `<span class="muted" id="marketCount"></span>`)}
      <div class="searchrow" style="margin-bottom:16px">
        <input id="marketSearch" placeholder="${t().searchMarket}">
        <select id="marketSort" class="sortselect">
          <option value="volume">${t().sortVolume}</option>
          <option value="oi">${t().sortOi}</option>
          <option value="up">${t().sortUp}</option>
          <option value="down">${t().sortDown}</option>
          <option value="funding">${t().sortFunding}</option>
          <option value="name">${t().sortName}</option>
        </select>
      </div>
      <div class="marketgrid" id="marketGrid"></div>`;
    const draw = () => {
      const q = document.getElementById("marketSearch").value.trim().toUpperCase();
      const sort = document.getElementById("marketSort").value;
      let rows = tickers.filter((x) => x.symbol.toUpperCase().includes(q));
      const oi = (x) => num(x.openInterest) * num(x.markPrice);
      rows.sort((a, b) =>
        sort === "oi" ? oi(b) - oi(a) :
        sort === "up" ? num(b.price24hPcnt) - num(a.price24hPcnt) :
        sort === "down" ? num(a.price24hPcnt) - num(b.price24hPcnt) :
        sort === "funding" ? num(b.fundingRate) - num(a.fundingRate) :
        sort === "name" ? a.symbol.localeCompare(b.symbol) :
        num(b.turnover24h) - num(a.turnover24h));
      document.getElementById("marketCount").textContent = rows.length + " / " + tickers.length;
      document.getElementById("marketGrid").innerHTML = rows.map((x) => {
        const up = num(x.price24hPcnt) >= 0;
        return `<button type="button" class="marketcard" data-symbol="${esc(x.symbol)}" style="--ac:${up ? "#0d9488" : "#ff3d5e"}">
          <span class="chips"><span class="sym">${esc(x.symbol)}</span>
            ${x.status && x.status !== "Trading" ? `<span class="badge gold">${esc(x.status)}</span>` : ""}
            <span class="badge ${up ? "long" : "short"}" style="margin-left:auto">${pct(x.price24hPcnt)}</span></span>
          <span class="price">${fmtPrice(x.lastPrice)}</span>
          <span class="ministats">
            ${ministat("#0d9488", "#0f766e", t().volume24, fmtCompact(x.turnover24h))}
            ${ministat("#7c3aed", "#5b21b6", t().openInterest, fmtCompact(oi(x)))}
            ${ministat("#f5b301", "#b45309", t().funding, fmt(num(x.fundingRate) * 100, 4) + "%")}
          </span>
        </button>`;
      }).join("");
      document.querySelectorAll("[data-symbol]").forEach((el) => {
        el.addEventListener("click", () => { location.hash = "#/market/" + el.dataset.symbol; });
      });
    };
    document.getElementById("marketSearch").addEventListener("input", draw);
    document.getElementById("marketSort").addEventListener("change", draw);
    draw();
    autoRefresh(30, () => { if (location.hash === "#/market") renderMarket(); });
  } catch (e) { app.innerHTML = errorHtml(); }
}

async function renderMarketDetail(symbol) {
  symbol = String(symbol || "").toUpperCase();
  if (!/^[A-Z0-9]{3,24}$/.test(symbol)) { app.innerHTML = errorHtml(); return; }
  app.innerHTML = loadingHtml();
  try {
    const [tickerJ, configJ, candlesJ, vaultPos] = await Promise.all([
      apiGet(`/public/market/tickers?category=Futures&symbol=${symbol}`),
      apiGet(`/config/symbol?category=Futures&symbol=${symbol}`).catch(() => null),
      apiGet(`/public/market/candles?category=Futures&symbol=${symbol}&interval=1h&limit=24`).catch(() => null),
      apiGet(`/vault/${VAULT_WALLET}/positions`).then((j) => j.data || []).catch(() => [])
    ]);
    const x = (tickerJ.data || [])[0];
    if (!x) throw new Error("symbol");
    const cfg = configJ && configJ.data ? (Array.isArray(configJ.data) ? configJ.data[0] : configJ.data) : null;
    const candles = (candlesJ && candlesJ.data) || [];
    const points = candles.map((c) => [Number(c[0]), num(c[4])]).sort((a, b) => a[0] - b[0]);
    const up = num(x.price24hPcnt) >= 0;
    const oiUsdt = num(x.openInterest) * num(x.markPrice);
    const nextFunding = Math.ceil(Date.now() / 3600000) * 3600000;
    const vaultHere = vaultPos.filter((p) => p.symbol === symbol);
    app.innerHTML = `
      <p><a href="#/market">← ${t().allMarkets}</a></p>
      <section class="card hero">
        ${heroBannerHtml("teal", `${symbol} · ${esc(x.status || "Trading")}`, "teal")}
        <div class="hero-body" style="grid-template-columns:1fr">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>POPDEX LIVE
              <span class="badge ${up ? "long" : "short"}">${pct(x.price24hPcnt)}</span></div>
            <h1>${esc(symbol)}</h1>
            <div class="pool teal">${fmtPrice(x.lastPrice)}</div>
            <div class="statgrid" style="margin-top:18px">
              ${stat("#0d9488", t().volume24, fmtCompact(x.turnover24h) + " USDT")}
              ${stat("#7c3aed", t().openInterest, fmtCompact(oiUsdt) + " USDT")}
              ${stat("#f5b301", t().funding, fmt(num(x.fundingRate) * 100, 4) + "%")}
              ${stat("#ff6b4a", t().longShort, t().notAvailable)}
              ${stat("#3b2fe0", t().markPrice, fmtPrice(x.markPrice))}
              ${stat("#3b2fe0", t().indexPrice, fmtPrice(x.indexPrice))}
              ${stat("#17a34a", t().high24, fmtPrice(x.highPrice24h))}
              ${stat("#ff3d5e", t().low24, fmtPrice(x.lowPrice24h))}
            </div>
          </div>
        </div>
      </section>
      ${points.length > 1 ? secTitle("#0d9488", t().priceChart) +
        card("#0d9488", `<div class="chartwrap" id="candleChart">${lineChartSvg(points, { color: "#0f766e", fill: "rgba(13,148,136,.14)", height: 300 })}</div>`) : ""}
      ${card("#0d9488", `<div class="kvgrid">
        <div class="kv"><div class="k">${t().bid}</div><div class="v">${fmtPrice(x.bid1Price)} <span class="muted">(${fmt(x.bid1Size, 4)})</span></div></div>
        <div class="kv"><div class="k">${t().ask}</div><div class="v">${fmtPrice(x.ask1Price)} <span class="muted">(${fmt(x.ask1Size, 4)})</span></div></div>
        <div class="kv"><div class="k">${t().volumeUnit}</div><div class="v">${fmt(x.volume24h, 2)}</div></div>
        <div class="kv"><div class="k">${t().oiUnit}</div><div class="v">${fmt(x.openInterest, 2)}</div></div>
        <div class="kv"><div class="k">${t().fundingNext}</div><div class="v" style="font-size:14px">${fmtDate(nextFunding)}</div></div>
        <div class="kv"><div class="k">${t().fundingInterval}</div><div class="v">${cfg ? fmtInt(cfg.fundingInterval) : 1} ${t().hour}</div></div>
        <div class="kv"><div class="k">${t().maxLeverage}</div><div class="v">${cfg ? fmtInt(cfg.defaultLeverage) + "x" : "-"}</div></div>
        <div class="kv"><div class="k">${t().status}</div><div class="v">${esc(x.status || "-")}</div></div>
      </div>`)}
      <div class="notice">${t().longShortUnavailable}</div>
      ${secTitle("#7c3aed", t().vaultPositionHere)}
      ${vaultHere.length
        ? `<div class="posgrid">${vaultHere.map((p) => positionCardHtml(p,
            `<div class="kv"><div class="k">Vault</div><div class="v"><span class="chip"><a href="#/wallet/${VAULT_WALLET}">${shortAddr(VAULT_WALLET)}</a></span></div></div>`)).join("")}</div>`
        : card("#7c3aed", emptyHtml(t().noVaultPosition, ""))}`;
    bindChartHover(document.getElementById("candleChart"));
    autoRefresh(30, () => { if (location.hash === "#/market/" + symbol) renderMarketDetail(symbol); });
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Vault ---------- */
function navSeries(period) {
  if (!period) return [];
  const values = period.accountValueHistory || [];
  const shares = period.sharesHistory || [];
  const out = [];
  for (let i = 0; i < Math.min(values.length, shares.length); i++) {
    const sh = num(shares[i][1]);
    if (sh > 0) out.push([Number(values[i][0]), num(values[i][1]) / sh]);
  }
  return out;
}
function seriesReturn(points) {
  if (points.length < 2 || !points[0][1]) return null;
  return points[points.length - 1][1] / points[0][1] - 1;
}
async function renderVault() {
  app.innerHTML = loadingHtml();
  try {
    const vaults = (await apiGet("/vaults?vaultType=Protocol&limit=20")).data || [];
    const v = vaults[0];
    if (!v) throw new Error("vault");
    const [overview, history, positions, fills, insurance, depositors] = await Promise.all([
      apiGet(`/vault/${VAULT_WALLET}/overview`).then((j) => j.data).catch(() => null),
      apiGet(`/vault/${VAULT_WALLET}/history/portfolio`).then((j) => j.data || []).catch(() => []),
      apiGet(`/vault/${VAULT_WALLET}/positions`).then((j) => j.data || []).catch(() => []),
      apiGet(`/vault/${VAULT_WALLET}/trade/fills?limit=30`).then((j) => j.data || []).catch(() => []),
      apiGet("/public/insurance-fund").then((j) => j.data || []).catch(() => []),
      apiGet(`/vault/${VAULT_WALLET}/depositors?limit=100`).then((j) => j.data || []).catch(() => [])
    ]);
    const nav = num(v.totalShares) ? num(v.totalEquity) / num(v.totalShares) : num(v.nav);
    const capPct = num(v.vaultCap) ? num(v.totalEquity) / num(v.vaultCap) * 100 : 0;
    const lockDays = Math.round(num(v.lockPeriodSeconds) / 86400);
    const periodOf = (name) => history.find((h) => h.period === name);
    const ret7 = seriesReturn(navSeries(periodOf("Week")));
    const ret30 = seriesReturn(navSeries(periodOf("Month")));
    const retAll = seriesReturn(navSeries(periodOf("Alltime")));
    const dd30 = periodOf("Month") ? num(periodOf("Month").maxDrawdown) : null;
    const ddAll = periodOf("Alltime") ? num(periodOf("Alltime").maxDrawdown) : null;
    const insuranceTotal = insurance.reduce((s, x) => s + num(x.accountEquity), 0);
    const sortedPos = [...positions].sort((a, b) =>
      Math.abs(num(b.holdQty)) * num(b.markPrice) - Math.abs(num(a.holdQty)) * num(a.markPrice));
    const longSize = positions.filter((p) => String(p.positionSide).toLowerCase().includes("long"))
      .reduce((s, p) => s + Math.abs(num(p.holdQty)) * num(p.markPrice), 0);
    const shortSize = positions.filter((p) => !String(p.positionSide).toLowerCase().includes("long"))
      .reduce((s, p) => s + Math.abs(num(p.holdQty)) * num(p.markPrice), 0);
    const totalUpl = positions.reduce((s, p) => s + num(p.unPnl), 0);
    const totalMargin = positions.reduce((s, p) => s + num(p.initialMargin), 0);
    const lsTotal = longSize + shortSize || 1;
    const top1 = depositors[0];
    const top1Pct = top1 && num(v.totalShares) ? num(top1.shares) / num(v.totalShares) * 100 : 0;
    const top10Pct = num(v.totalShares)
      ? depositors.slice(0, 10).reduce((s, d) => s + num(d.shares), 0) / num(v.totalShares) * 100 : 0;
    const subvaults = Array.isArray(v.subvaults) ? v.subvaults : [];
    const insuranceSet = new Set(insurance.map((x) => String(x.walletId || "").toLowerCase()));

    app.innerHTML = `
      <section class="card hero">
        ${heroBannerHtml("violet", "Vault", "violet")}
        <div class="hero-body" style="grid-template-columns:1fr">
          <div>
            <div class="hero-live"><img src="assets/logo.jpg" alt=""><span class="live-dot"></span>POPDEX LIVE
              <span class="badge violet">${esc(v.status)}</span>
              <span class="badge">${esc(v.baseToken)}</span>
              <span class="draw-note">${t().updatedNote}</span></div>
            <h1>PopDEX Liquidity <span class="violet-win">Vault</span></h1>
            <p class="hero-desc">${t().vaultDesc}</p>
            <div class="statgrid">
              ${stat("#7c3aed", t().tvl, fmtCompact(v.totalEquity) + " USDT", fmt(v.totalEquity) + " USDT")}
              ${stat("#17a34a", t().apr, pct(v.apr))}
              ${stat("#3b2fe0", t().nav, fmt(nav, 4) + " USDT")}
            </div>
            <div class="capbar"><i style="width:${Math.min(100, Math.max(1, capPct))}%"></i></div>
            <p class="muted" style="margin:0">${t().capacity}: ${fmt(capPct, 2)}% ${t().ofCap} ${fmtCompact(v.vaultCap)} USDT</p>
          </div>
        </div>
      </section>
      <div class="statgrid" style="margin-bottom:20px">
        ${stat("#7c3aed", t().totalShares, fmtCompact(v.totalShares))}
        ${stat("#0d9488", t().depositors, fmtInt(depositors.length))}
        ${stat("#17a34a", t().allTimePnl, signed(v.allTimePnl) + " USDT")}
        ${stat("#f5b301", t().insuranceFund, fmtCompact(insuranceTotal) + " USDT")}
        ${stat("#3b2fe0", t().equity, overview ? fmtCompact(overview.accountEquity) + " USDT" : "-")}
        ${stat("#0d9488", t().availableMargin, overview ? fmtCompact(overview.availableMargin) + " USDT" : "-")}
      </div>
      <div class="two-col">
        <div class="tintbox violet"><h3>${t().rules}</h3><ul>
          <li>${t().ruleMin}</li><li>${t().ruleFee}</li>
          <li>${t().ruleLock.replace("{d}", lockDays)}</li>
          <li>${t().ruleRedeem.replace("{p}", fmt(num(v.maxRedemptionRatio8h) * 100, 0))}</li>
          <li>${t().ruleVip}</li></ul></div>
        <div class="tintbox red"><h3>${t().risks}</h3><ul>
          <li>${t().riskApr}</li><li>${t().riskNav}</li><li>${t().riskLock}</li></ul></div>
      </div>
      ${secTitle("#7c3aed", t().navPerformance)}
      ${card("#7c3aed", `
        <div class="tabsrow" id="navRangeRow">
          ${[["Day", t().rangeDay], ["Week", t().rangeWeek], ["Month", t().rangeMonth], ["Alltime", t().rangeAll]]
            .map(([k, label]) => `<button type="button" class="tabbtn ${k === "Month" ? "active" : ""}" data-navrange="${k}" style="--ac:#7c3aed">${label}</button>`).join("")}
          <span class="badge violet" id="navReturnBadge" style="margin-left:auto"></span>
        </div>
        <div class="chartwrap" id="navChart"></div>
        <div class="statgrid" style="margin-top:14px">
          ${stat("#17a34a", t().return7, ret7 === null ? "-" : pct(ret7))}
          ${stat("#17a34a", t().return30, ret30 === null ? "-" : pct(ret30))}
          ${stat("#3b2fe0", t().returnAll, retAll === null ? "-" : pct(retAll))}
          ${stat("#ff3d5e", t().maxDrawdown30, dd30 === null ? "-" : fmt(dd30) + "%")}
          ${stat("#ff6b4a", t().maxDrawdownAll, ddAll === null ? "-" : fmt(ddAll) + "%")}
        </div>
        <p class="muted">${t().navNote}</p>`)}
      ${secTitle("#7c3aed", t().vaultPositions)}
      ${card("#7c3aed", `
        <p class="muted" style="margin-top:0">${t().vaultPositionsDesc}</p>
        <div class="statgrid">
          ${stat("#0d9488", t().positionsOpen, fmtInt(positions.length))}
          ${stat("#17a34a", t().longSize, fmtCompact(longSize) + " USDT")}
          ${stat("#ff3d5e", t().shortSize, fmtCompact(shortSize) + " USDT")}
          ${stat("#3b2fe0", t().unrealized, signed(totalUpl) + " USDT",
            `${t().marginUsed}: ${fmtCompact(totalMargin)} USDT`)}
        </div>
        <div class="lsbar">
          <span class="l" style="width:${longSize / lsTotal * 100}%">Long ${fmt(longSize / lsTotal * 100, 1)}%</span>
          <span class="s" style="width:${shortSize / lsTotal * 100}%">Short ${fmt(shortSize / lsTotal * 100, 1)}%</span>
        </div>
        <div class="posgrid" id="vaultPosGrid" style="margin-top:14px"></div>
        <p style="margin:14px 0 0"><button type="button" class="btn violet small" id="vaultPosToggle">${t().showAll} (${positions.length})</button></p>`)}
      ${secTitle("#0d9488", t().recentFills)}
      ${card("#0d9488", fills.length ? `<div class="tablewrap"><table>
        <tr><th>${t().time}</th><th>${t().marketCol}</th><th>${t().side}</th><th>${t().qty} @ ${t().price}</th><th>${t().volume}</th><th>${t().pnl}</th></tr>
        ${fills.map((f) => `<tr><td>${fmtDate(f.createdAt)}</td><td><b>${esc(f.symbol)}</b></td>
          <td><span class="badge ${String(f.side).toLowerCase() === "buy" ? "long" : "short"}">${esc(f.side)}</span>
            <span class="muted">${esc(f.tradeScope || "")}</span></td>
          <td>${fmt(f.execQty, 4)} @ ${fmtPrice(f.execPrice)}</td>
          <td>${fmt(f.execValue)} USDT</td><td>${signed(f.execPnl)}</td></tr>`).join("")}
      </table></div>` : emptyHtml(t().noRecords, ""))}
      ${secTitle("#f5b301", t().topDepositors)}
      ${card("#f5b301", `
        <div class="tintbox ${top1Pct > 50 ? "red" : "violet"}" style="margin-bottom:14px">
          ${top1Pct > 50
            ? t().concentration.replace("{p}", fmt(top1Pct, 2))
            : t().concentrationOk.replace("{n}", fmtInt(depositors.length))}
          <div class="statgrid" style="margin-top:12px">
            ${stat("#f5b301", t().depositors, fmtInt(depositors.length))}
            ${stat("#ff6b4a", t().top1, fmt(top1Pct, 2) + "%")}
            ${stat("#7c3aed", t().top10, fmt(top10Pct, 2) + "%")}
          </div>
        </div>
        ${depositors.slice(0, 15).map((d, i) => {
          const sharePct = num(v.totalShares) ? num(d.shares) / num(v.totalShares) * 100 : 0;
          return `<div class="rankrow">
            <span class="medal ${i < 3 ? "r" + (i + 1) : ""}">${i + 1}</span>
            <div style="flex:1;min-width:0">
              <span class="chip"><a href="#/wallet/${String(d.userWalletId).toLowerCase()}">${shortAddr(d.userWalletId)}</a></span>
              ${i === 0 ? `<span class="badge gold">${fmt(sharePct, 2)}% ${t().shareOfVault}</span>` : ""}
              <div class="kvgrid">
                <div class="kv"><div class="k">${t().shares}</div><div class="v">${fmtCompact(d.shares)}</div></div>
                <div class="kv"><div class="k">${t().avgPrice}</div><div class="v">${fmt(d.averagePrice, 4)}</div></div>
                <div class="kv"><div class="k">${t().equity}</div><div class="v">${fmtCompact(d.equity)} USDT</div></div>
                <div class="kv"><div class="k">${t().upl}</div><div class="v">${signed(d.upl)} USDT</div></div>
              </div>
              <div class="sharebar"><i style="width:${Math.min(100, Math.max(1, sharePct))}%"></i></div>
            </div>
            <b>${fmt(sharePct, 2)}%</b>
          </div>`;
        }).join("")}`)}
      ${secTitle("#7c3aed", t().subvaults)}
      ${card("#7c3aed", `
        <div class="rankrow">
          <span class="medal r1">★</span>
          <div style="flex:1"><span class="chip"><a href="#/wallet/${VAULT_WALLET}">${shortAddr(VAULT_WALLET)}</a></span>
            <span class="badge violet">${t().mainAccount}</span>
            <div class="muted">${t().equity}: ${fmtCompact(v.accountEquity)} USDT</div></div>
        </div>
        ${subvaults.map((a) => {
          const ins = insurance.find((x) => String(x.walletId || "").toLowerCase() === String(a).toLowerCase());
          return `<div class="rankrow">
            <span class="medal">${insuranceSet.has(String(a).toLowerCase()) ? "🛡" : "·"}</span>
            <div style="flex:1"><span class="chip"><a href="#/wallet/${String(a).toLowerCase()}">${shortAddr(a)}</a></span>
              ${ins ? `<span class="badge gold">${t().insurance}</span>` : `<span class="badge violet">Subvault</span>`}
              ${ins ? `<div class="muted">${t().equity}: ${fmtCompact(ins.accountEquity)} USDT</div>` : ""}</div>
          </div>`;
        }).join("")}`)}
      ${secTitle("#7c3aed", t().checkShare)}
      ${card("#7c3aed", `
        <form class="searchrow" id="shareForm">
          <input id="shareInput" placeholder="${t().walletPlaceholder}" autocomplete="off" spellcheck="false">
          <button class="btn violet" type="submit">${t().check}</button>
        </form>
        <div id="shareResult" style="margin-top:16px"></div>`)}`;

    const drawNav = (name) => {
      const points = navSeries(periodOf(name));
      const wrap = document.getElementById("navChart");
      wrap.innerHTML = lineChartSvg(points, { color: "#7c3aed", fill: "rgba(124,58,237,.14)", height: 320, fmt: "nav" });
      bindChartHover(wrap);
      const r = seriesReturn(points);
      document.getElementById("navReturnBadge").innerHTML =
        `${t().rangeReturn}: ${r === null ? "-" : pct(r)}`;
    };
    drawNav("Month");
    document.querySelectorAll("[data-navrange]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-navrange]").forEach((b) => b.classList.toggle("active", b === btn));
        drawNav(btn.dataset.navrange);
      });
    });
    let showAllPos = false;
    const drawVaultPos = () => {
      const rows = showAllPos ? sortedPos : sortedPos.slice(0, 20);
      document.getElementById("vaultPosGrid").innerHTML = rows.map((p) => positionCardHtml(p)).join("");
      document.getElementById("vaultPosToggle").textContent =
        showAllPos ? t().showLess : `${t().showAll} (${positions.length})`;
    };
    drawVaultPos();
    document.getElementById("vaultPosToggle").addEventListener("click", () => { showAllPos = !showAllPos; drawVaultPos(); });
    document.getElementById("shareForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const out = document.getElementById("shareResult");
      const addr = document.getElementById("shareInput").value.trim().toLowerCase();
      if (!isAddress(addr)) { out.innerHTML = `<div class="error">${t().invalidAddress}</div>`; return; }
      const d = depositors.find((x) => String(x.userWalletId).toLowerCase() === addr);
      if (!d) { out.innerHTML = emptyHtml(t().noShare, ""); return; }
      const sharePct = num(v.totalShares) ? num(d.shares) / num(v.totalShares) * 100 : 0;
      out.innerHTML = `
        <div class="chips"><span class="chip"><a href="#/wallet/${addr}">${shortAddr(addr)}</a></span>
          <span class="badge gold">${fmt(sharePct, 4)}% ${t().shareOfVault}</span></div>
        <div class="statgrid" style="margin-top:14px">
          ${stat("#7c3aed", t().shareValue, fmt(d.equity) + " USDT")}
          ${stat("#3b2fe0", t().shareCount, fmt(d.shares), `${t().nav}: ${fmt(nav, 4)}`)}
          ${stat("#f5b301", t().ownership, fmt(sharePct, 4) + "%")}
          ${stat("#17a34a", t().upl, signed(d.upl) + " USDT", `${t().avgPrice}: ${fmt(d.averagePrice, 4)}`)}
          ${stat("#ff6b4a", t().lockedUntil, d.lockupUntil ? fmtDate(d.lockupUntil) : "-")}
        </div>`;
    });
    autoRefresh(30, () => { if (location.hash === "#/vault") renderVault(); });
  } catch (e) { app.innerHTML = errorHtml(); }
}

/* ---------- Poin dan status ambassador (popdex.org) ----------
   Layanan ambassador menolak panggilan langsung lintas situs, jadi data
   diambil lewat perantara publik. Alamat tujuan ditulis apa adanya
   (tidak dikodekan): bentuk terkode membuat perantara menggantung pada
   permintaan POST, bentuk apa adanya teruji mengembalikan data asli. */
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
async function fetchAmbassadorSnapshot(addr) {
  const res = await fetch("ambassador.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const snap = await res.json();
  const entries = Array.isArray(snap.entries) ? snap.entries : [];
  const a = addr.toLowerCase();
  const entry = entries.find((e) => {
    const w = String(e.wallet || "").toLowerCase();
    const parts = w.split(/\.\.\.|…/);
    return parts.length === 2 && a.startsWith(parts[0]) && a.endsWith(parts[1]);
  });
  if (!entry) return null;
  return {
    found: true, status: "approved", tier: String(entry.tier || ""),
    handle: String(entry.handle || ""),
    epoch: snap.scope && snap.scope.epoch ? Number(snap.scope.epoch) : null,
    epochPoints: {
      total: num(entry.points), content: num(entry.content), featuredBonus: 0,
      trading: num(entry.trading), invite: num(entry.invite), task: num(entry.task)
    },
    currentWeek: null,
    rank: num(entry.rank) || null,
    totalAmbassadors: entries.length || null,
    cashEligible: typeof entry.cashEligible === "boolean" ? entry.cashEligible : null,
    daily: Array.isArray(entry.daily) ? entry.daily : []
  };
}
async function fetchAmbassador(addr) {
  const fromSnapshot = await fetchAmbassadorSnapshot(addr).catch(() => null);
  if (fromSnapshot) return fromSnapshot;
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
  const dailyMap = new Map();
  (Array.isArray(person.posts) ? person.posts : []).forEach((post) => {
    const day = String(post.publishedAt || "").slice(0, 10);
    if (!day) return;
    const row = dailyMap.get(day) || { d: day, score: 0, posts: 0 };
    row.posts++; row.score = Math.max(row.score, num(post.score));
    dailyMap.set(day, row);
  });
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
    cashEligible: entry && typeof entry.cashEligible === "boolean" ? entry.cashEligible : null,
    daily: [...dailyMap.values()]
  };
}

function dailyUploadHtml(daily) {
  if (!Array.isArray(daily) || !daily.length) return "";
  const byDay = new Map(daily.map((d) => [d.d, d]));
  const days = [];
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  for (let i = 13; i >= 0; i--) {
    const dt = new Date(today.getTime() - i * DAY);
    const key = dt.toISOString().slice(0, 10);
    const row = byDay.get(key);
    days.push({ key, dt, score: row ? num(row.score) : null, posts: row ? num(row.posts) : 0 });
  }
  const uploadedToday = days[13].posts > 0;
  let streak = 0;
  for (let i = uploadedToday ? 13 : 12; i >= 0; i--) { if (days[i].posts > 0) streak++; else break; }
  const bars = days.map((d) => {
    const h = d.score === null ? 6 : Math.max(10, d.score * 6);
    const color = d.score === null ? "#d8d2c4" : d.score >= 8 ? "#17a34a" : d.score >= 6 ? "#3b2fe0" : "#f5b301";
    const label = d.dt.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", { day: "numeric", month: "short", timeZone: "UTC" });
    return `<div class="dailybar" title="${label} · ${d.score === null ? t().ambNoUpload : d.score + " " + t().ambPoints}">
      <b>${d.score === null ? "" : d.score}</b>
      <i style="height:${h}px;background:${color}"></i>
      <small>${d.dt.getUTCDate()}</small></div>`;
  }).join("");
  return `<div class="tintbox amber" style="margin-top:14px">
    <div class="chips"><h3 style="margin:0">${t().ambDailyUpload}</h3>
      <span class="badge ${uploadedToday ? "long" : "gold"}">${uploadedToday ? "✓ " + t().ambUploadedToday : t().ambNotUploadedToday}</span>
      ${streak > 1 ? `<span class="muted">${streak} ${t().ambDayStreak}</span>` : ""}</div>
    <div class="dailybars">${bars}</div>
    <p class="muted" style="margin:8px 0 0">${t().ambDailyNote}</p>
  </div>`;
}

function ambassadorHtml(data) {
  if (!data) return `<p class="muted">${t().ambassadorUnavailable}</p>`;
  if (!data.found) {
    return `<div class="chips"><span class="badge">${t().notAmbassador}</span></div>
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
  return `<div class="tintbox amber">
    <div class="chips">
      <span class="badge long">✓ ${t().ambActive}</span>
      ${data.tier ? `<span class="badge gold">${esc(data.tier)}${tierInfo ? " · " + tierInfo.name : ""}</span>` : ""}
      ${data.handle ? `<b>@${esc(data.handle)}</b>` : ""}
      ${data.cashEligible ? `<span class="badge long">${t().ambCash}</span>` : ""}
      ${tierInfo ? `<span class="muted">${t().ambMultiplier} ${fmt(tierInfo.multiplier, 1)}×</span>` : ""}
    </div>
    ${pts ? `<div class="statgrid" style="margin-top:14px">
      ${stat("#f5b301", `${t().ambTotalPoints}${data.epoch ? " " + t().epoch + " " + data.epoch : ""}`,
        `${fmtInt(pts.total)} ${t().ambPoints}`,
        data.rank ? `${t().ambRank} #${fmtInt(data.rank)}${data.totalAmbassadors ? " " + t().ambOf + " " + fmtInt(data.totalAmbassadors) : ""}` : "")}
      ${week ? stat("#ff6b4a", `${t().ambThisWeek} (${esc(week.label)})`,
        `${fmtInt(week.points.total)} ${t().ambPoints}`)
        : stat("#ff6b4a", t().ambRank,
          data.rank ? `#${fmtInt(data.rank)}` : "-",
          data.totalAmbassadors ? `${t().ambOf} ${fmtInt(data.totalAmbassadors)}` : "")}
      ${stat("#3b2fe0", t().ambContent, `${fmtInt(pts.content + pts.featuredBonus)} ${t().ambPoints}`,
        pts.featuredBonus > 0 ? `${t().ambFeaturedIncl} +${fmtInt(pts.featuredBonus)}` : "")}
      ${stat("#0d9488", t().ambTask, `${fmtInt(pts.task)} ${t().ambPoints}`)}
      ${stat("#7c3aed", t().ambTrading, `${fmtInt(pts.trading)} ${t().ambPoints}`)}
      ${stat("#17a34a", t().ambInvite, `${fmtInt(pts.invite)} ${t().ambPoints}`)}
    </div>` : ""}
  </div>
  ${dailyUploadHtml(data.daily)}
  <div class="tintbox amber" style="margin-top:14px">
    <h3>${t().ambHowMuch}</h3>
    <p style="margin:0">${t().ambRules}</p>
  </div>`;
}

/* ---------- Profil wallet ---------- */
const RECORD_LABELS = [
  [/depositin|^deposit/i, "deposit"], [/withdraw/i, "withdraw"], [/transferin/i, "transferIn"],
  [/transferout/i, "transferOut"], [/megapop|reward|prize/i, "reward"], [/rebate|referral/i, "rebate"],
  [/realizedpnl/i, "realizedPnl"], [/funding/i, "fundingFee"], [/fee/i, "tradeFee"]
];
function recordLabel(r) {
  const key = String(r.subBusinessType || r.businessType || "");
  for (const [re, label] of RECORD_LABELS) if (re.test(key)) return t()[label];
  return t().other;
}
const SOURCE_STYLE = {
  reward: ["#f5b301", "★"], deposit: ["#17a34a", "↓"], transferIn: ["#0d9488", "→"],
  rebate: ["#7c3aed", "↩"], withdraw: ["#ff3d5e", "↑"], transferOut: ["#ff6b4a", "←"]
};
function recordSource(r) {
  const key = String(r.subBusinessType || "");
  if (/megapop|reward|prize/i.test(key)) return "reward";
  if (/depositin|^deposit/i.test(key)) return "deposit";
  if (/transferin/i.test(key)) return "transferIn";
  if (/rebate|referral/i.test(key)) return "rebate";
  if (/withdraw/i.test(key)) return "withdraw";
  if (/transferout/i.test(key)) return "transferOut";
  return null;
}
function recordCategory(r) {
  const key = String(r.subBusinessType || "");
  if (/fee|funding/i.test(key)) return "fees";
  const src = recordSource(r);
  if (src && ["reward", "deposit", "transferIn", "rebate"].includes(src) && num(r.amount) > 0) return "in";
  if (src && ["withdraw", "transferOut"].includes(src) && num(r.amount) < 0) return "out";
  return "ledger";
}
async function fetchRecordsWindows(addr) {
  const now = Date.now();
  let rows = [], truncated = false;
  for (let w = 0; w < 4; w++) {
    const end = now - w * 90 * DAY, start = end - 90 * DAY;
    const part = await apiGetAll(
      `/account/${addr}/financial-records?startTime=${start}&endTime=${end}&limit=100`, 6
    ).catch(() => []);
    if (part.length >= 600) truncated = true;
    rows = rows.concat(part);
    if (w > 0 && part.length === 0) break;
  }
  rows.sort((a, b) => Number(b.createdAt) - Number(a.createdAt));
  return { rows, truncated };
}
function activityHtml(fills) {
  const days = [];
  const now = new Date(); now.setUTCHours(0, 0, 0, 0);
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now); d.setUTCDate(d.getUTCDate() - i);
    days.push({ date: d, trades: 0, volume: 0, fees: 0 });
  }
  const byKey = new Map(days.map((d) => [d.date.toISOString().slice(0, 10), d]));
  let lastActive = null;
  for (const f of fills) {
    const when = new Date(Number(f.createdAt));
    const slot = byKey.get(when.toISOString().slice(0, 10));
    if (slot) {
      slot.trades++; slot.volume += num(f.execValue);
      const fee = Array.isArray(f.feeDetail) && f.feeDetail[0] ? num(f.feeDetail[0].fee) : 0;
      slot.fees += fee;
    }
    if (!lastActive || when > lastActive) lastActive = when;
  }
  const maxVol = Math.max(1, ...days.map((d) => d.volume));
  const activeCount = days.filter((d) => d.trades > 0).length;
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) { if (days[i].trades > 0) streak++; else if (i < days.length - 1) break; }
  let longest = 0, run = 0;
  for (const d of days) { run = d.trades > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  const today = days[days.length - 1];
  const verdict = today.trades ? t().activeToday : activeCount ? t().notActiveToday : t().noActivity;
  return {
    html: `
    <div class="chips">
      <b>${verdict}</b>
      <span class="badge ${today.trades ? "long" : "gold"}">${activeCount}/30</span>
      <span class="badge teal">${t().streak}: ${streak}</span>
    </div>
    <div class="activity" id="activityBars">${days.map((d, i) =>
      `<div class="${d.trades ? "on" : ""} ${i === days.length - 1 ? "today" : ""}" data-day="${i}"
        style="height:${d.trades ? Math.max(14, Math.round(Math.log10(d.volume + 1) / Math.log10(maxVol + 1) * 100)) : 7}%"
        title="${fmtDay(d.date.getTime())}"></div>`).join("")}
    </div>
    <p class="muted" id="activityDetail">${t().tapBar}</p>
    <div class="statgrid">
      ${stat("#0d9488", t().activeDays, `${activeCount}/30`)}
      ${stat("#3b2fe0", t().streak, fmtInt(streak))}
      ${stat("#7c3aed", t().longestStreak, fmtInt(longest))}
      ${stat("#f5b301", t().lastActive, lastActive ? fmtDate(lastActive.getTime()) : "-")}
    </div>`,
    bind() {
      document.querySelectorAll("#activityBars [data-day]").forEach((bar) => {
        bar.addEventListener("click", () => {
          document.querySelectorAll("#activityBars [data-day]").forEach((b) => b.classList.remove("sel"));
          bar.classList.add("sel");
          const d = days[Number(bar.dataset.day)];
          document.getElementById("activityDetail").innerHTML =
            `<b>${fmtDay(d.date.getTime())}</b> · ${fmtInt(d.trades)} ${t().trades} · ${t().volume} ${fmt(d.volume)} USDT · ${t().fees} ${fmt(d.fees, 4)} USDT`;
        });
      });
    }
  };
}

async function renderWallet(address) {
  if (!isAddress(address)) {
    app.innerHTML = `<div class="error">${t().invalidAddress}</div>` +
      card("#0d9488", `<h2>${t().searchWallet}</h2>${searchFormHtml("walletSearch")}`);
    bindSearch("walletSearch");
    return;
  }
  app.innerHTML = loadingHtml();
  const addr = address.toLowerCase();
  try {
    const overview = await apiGet(`/account/${addr}/overview`).then((j) => j.data).catch(() => null);
    const positions = await apiGet(`/account/${addr}/positions`).then((j) => j.data || []).catch(() => []);
    const history = await apiGet(`/account/${addr}/history/portfolio`).then((j) => j.data || []).catch(() => []);
    const portfolioAll = await apiGet(`/account/${addr}/portfolio?window=All`).then((j) => j.data).catch(() => null);
    const fills = await apiGetAll(`/account/${addr}/trade/fills?limit=100`, 8).catch(() => []);
    const { rows: records, truncated } = await fetchRecordsWindows(addr);
    const now = Date.now();
    const liquidations = await apiGetAll(
      `/account/${addr}/history/liquidation?startTime=${now - 90 * DAY}&endTime=${now}&limit=100`, 2).catch(() => []);
    const transfers = await apiGetAll(
      `/account/${addr}/history/funds-transfer?startTime=${now - 90 * DAY}&endTime=${now}&limit=100`, 3).catch(() => []);
    const vaultShares = await apiGet(`/account/${addr}/vault-shares?limit=20`).then((j) => j.data || []).catch(() => []);
    const ambassador = await fetchAmbassador(addr).catch(() => null);
    const { latest, list: epochs } = await allEpochs();
    const claimable = await walletClaimable(addr).catch(() => 0);
    const megapopRows = [];
    for (const h of epochs) {
      const tickets = await walletTickets(h.epoch, addr).catch(() => null);
      megapopRows.push({ h, tickets });
    }
    const currentTickets = (megapopRows[0] || {}).tickets;
    const totalTicketsAll = megapopRows.reduce((s, r) => s + (r.tickets || 0), 0);
    const epochsJoined = megapopRows.filter((r) => r.tickets > 0).length;

    const watch = getWatchlist().find((w) => w.a === addr);
    const balance = overview && overview.balances && overview.balances[0] ? overview.balances[0] : null;
    const activity = activityHtml(fills);

    /* Pembukuan */
    const cats = { in: [], out: [], fees: [], ledger: records };
    for (const r of records) { const c = recordCategory(r); if (c !== "ledger") cats[c].push(r); }
    const catTotal = (list) => list.reduce((s, r) => s + num(r.amount), 0);
    const transferKey = (time, amount) => `${time}|${Math.abs(num(amount)).toFixed(6)}`;
    const transferMap = new Map();
    for (const tr of transfers) {
      if (String(tr.status).toLowerCase() === "failed") continue;
      transferMap.set(transferKey(tr.createdAt, tr.amount), tr);
    }
    const counterpartyOf = (r) => {
      const tr = transferMap.get(transferKey(r.createdAt, r.amount));
      if (!tr) return "";
      const other = String(tr.fromAddress || "").toLowerCase() === addr ? tr.toAddress : tr.fromAddress;
      return other && isAddress(other)
        ? `<span class="chip"><a href="#/wallet/${String(other).toLowerCase()}">${shortAddr(other)}</a></span>` : "";
    };
    const bySource = {};
    for (const r of cats.in) {
      const src = recordSource(r) || "other";
      bySource[src] = (bySource[src] || 0) + num(r.amount);
    }
    const feesByMarket = {};
    for (const r of cats.fees) {
      const sym = r.symbol || "-";
      feesByMarket[sym] = (feesByMarket[sym] || 0) + num(r.amount);
    }
    const pnlByMarket = {};
    for (const r of records) {
      if (/realizedpnl/i.test(String(r.subBusinessType || ""))) {
        const sym = r.symbol || "-";
        pnlByMarket[sym] = (pnlByMarket[sym] || 0) + num(r.amount);
      }
    }
    const sortedRecords = [...records].sort((a, b) => Number(a.createdAt) - Number(b.createdAt));
    const opening = sortedRecords.length ? num(sortedRecords[0].balanceBefore) : 0;
    const closing = sortedRecords.length ? num(sortedRecords[sortedRecords.length - 1].balanceAfter) : 0;
    const totalIn = portfolioAll ? num(portfolioAll.depositsInPeriod) : catTotal(cats.in);
    const totalOut = portfolioAll ? num(portfolioAll.withdrawalsInPeriod) : Math.abs(catTotal(cats.out));

    /* Aktivitas trading */
    const totalVolume = fills.reduce((s, f) => s + num(f.execValue), 0);
    const realized = fills.reduce((s, f) => s + num(f.execPnl), 0);
    const feesPaid = fills.reduce((s, f) =>
      s + (Array.isArray(f.feeDetail) && f.feeDetail[0] ? num(f.feeDetail[0].fee) : 0), 0);
    const closingFills = fills.filter((f) => num(f.execPnl) !== 0);
    const wins = closingFills.filter((f) => num(f.execPnl) > 0).length;
    const maker = fills.filter((f) => String(f.tradeScope).toLowerCase() === "maker").length;
    const longTrades = fills.filter((f) => String(f.positionSide).toLowerCase().includes("long")).length;
    const marketCount = {};
    for (const f of fills) marketCount[f.symbol] = (marketCount[f.symbol] || 0) + 1;
    const topMarkets = Object.entries(marketCount).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const dailyVol = {};
    for (const f of fills) {
      const day = new Date(Number(f.createdAt)).toISOString().slice(0, 10);
      dailyVol[day] = (dailyVol[day] || 0) + num(f.execValue);
    }
    const dailyPoints = Object.entries(dailyVol).sort().map(([d, v]) => [Date.parse(d), v]);

    const ambBadge = ambassador && ambassador.found && ambassador.status === "approved"
      ? `<span class="badge gold">★ ${t().ambassadorBadge} ${esc(ambassador.tier)} · ${fmtInt(ambassador.epochPoints ? ambassador.epochPoints.total : 0)} ${t().ambPoints}</span>`
      : `<span class="badge">${t().notAmbassador}</span>`;

    app.innerHTML = `
      <p><a href="#/">← ${t().backHome}</a></p>
      <section class="card hero">
        ${heroBannerHtml("teal", `${t().walletProfile} · ${shortAddr(addr)}`, "teal")}
        <div class="hero-body" style="grid-template-columns:1fr;padding-bottom:18px">
          <div>
            <div class="wallet-head">
              <img class="wallet-avatar" src="assets/logo.jpg" alt="">
              <div style="flex:1;min-width:min(320px,100%)">
                <h1 style="font-size:clamp(28px,4vw,42px);margin:0">${esc(watch && watch.label ? watch.label : t().walletProfile)}</h1>
                <p class="mono wallet-address">${esc(addr)}</p>
                <div class="chips">
                  <span class="badge long"><span class="live-dot"></span> ${t().liveBadge}</span>
                  <span class="badge coral">${t().epochTickets} #${latest}: ${currentTickets === null ? "-" : fmtInt(currentTickets)}</span>
                  ${claimable > 0 ? `<span class="badge short">${t().unclaimed}: ${fmt(claimable)} USDT</span>` : ""}
                  ${ambBadge}
                </div>
              </div>
            </div>
            <div style="border-top:2px dashed var(--line);margin-top:18px;padding-top:16px">
              ${watch
                ? `<div class="chips"><b>★ ${esc(watch.label || shortAddr(addr))}</b>
                    <button type="button" class="btn small ghost" id="unwatchBtn">${t().removeWatch}</button></div>`
                : `<form class="searchrow" id="watchForm">
                    <input id="watchName" placeholder="${t().watchName}" style="font-family:inherit">
                    <button class="btn teal" type="submit">★ ${t().addWatch}</button>
                  </form>`}
            </div>
            <div class="statgrid" style="margin-top:18px">
              ${stat("#3b2fe0", t().accountValue, overview ? fmt(overview.accountEquity) + " USDT" : "-")}
              ${stat("#0d9488", t().availableMargin, overview ? fmt(overview.availableMargin) + " USDT" : "-")}
              ${stat("#17a34a", t().unrealized, balance ? signed(balance.upl) + " USDT" : "-")}
            </div>
            ${overview ? "" : `<div class="notice" style="margin-top:12px">${t().loadError}</div>`}
          </div>
        </div>
      </section>

      ${secTitle("#0d9488", t().activityDaily)}
      ${card("#0d9488", activity.html + `<p class="muted">${t().fillsNote}</p>`)}

      ${secTitle("#0f766e", t().positions)}
      ${positionsHtml(positions)}

      ${secTitle("#3b2fe0", t().accountStats)}
      ${card("#3b2fe0", `
        <div class="tabsrow" id="rangeRow">
          ${[["Day", t().rangeDay], ["Week", t().rangeWeek], ["Month", t().rangeMonth], ["Alltime", t().rangeAll]]
            .map(([k, label]) => `<button type="button" class="tabbtn ${k === "Month" ? "active" : ""}" data-range="${k}" style="--ac:#3b2fe0">${label}</button>`).join("")}
        </div>
        <div class="legend">
          <span><i style="background:#3b2fe0"></i>${t().accountValue}</span>
          <span><i style="background:#17a34a"></i>${t().pnlBars}</span>
          ${Object.entries(SOURCE_STYLE).map(([src, [color, glyph]]) =>
            `<span><i class="dot" style="background:${color}"></i>${glyph} ${t()[src]}</span>`).join("")}
        </div>
        <div class="chartwrap" id="statsChart"></div>
        <div class="chartwrap" id="pnlChart" style="margin-top:10px"></div>
        <div class="catrow" id="catRow" style="margin-top:16px">
          ${[["in", t().moneyIn, "#17a34a", "#c9f2d8"], ["out", t().moneyOut, "#c73e1d", "#ffe3d9"],
             ["fees", t().fees, "#b45309", "#ffefc2"], ["ledger", t().ledger, "#3b2fe0", "#e3e6ff"]]
            .map(([k, label, ac, tint]) => `<button type="button" class="catbtn" data-cat="${k}" style="--ac:${ac};--tint:${tint}">
              <span class="lbl">${label}</span>
              <b>${catTotal(cats[k]) > 0 ? "+" : ""}${fmt(catTotal(cats[k]))} USDT</b>
              <span>${cats[k].length} ${t().transactions}</span></button>`).join("")}
        </div>
        <div id="catDetail"></div>
        <p class="muted">${t().coverageNote}${truncated ? " " + t().dataLimits : ""}</p>`)}
      <div class="statgrid" style="margin-bottom:20px">
        ${stat("#3b2fe0", t().equity, overview ? fmt(overview.accountEquity) + " USDT" : "-")}
        ${stat("#0d9488", t().availableMargin, overview ? fmt(overview.availableMargin) + " USDT" : "-")}
        ${stat("#ff6b4a", t().usedMargin, overview ? fmt(overview.initialMargin) + " USDT" : "-")}
        ${stat("#17a34a", t().unrealized, balance ? signed(balance.upl) + " USDT" : "-")}
        ${stat("#f5b301", t().balanceUsdt, balance ? fmt(balance.balance) + " USDT" : "-")}
        ${stat("#7c3aed", t().mmr, overview ? fmt(num(overview.mmr) * 100) + "%" : "-")}
        ${stat("#0f766e", t().futuresVolume, portfolioAll ? fmtCompact(portfolioAll.futuresVolume) + " USDT" : fmtCompact(totalVolume) + " USDT")}
        ${stat("#3b2fe0", t().realizedPnl, signed(realized) + " USDT",
          portfolioAll ? `${t().totalReturn}: ${pct(portfolioAll.intervalReturn)}` : "")}
        ${stat("#ff3d5e", t().maxDrawdown, portfolioAll ? fmt(portfolioAll.maxDrawdown) + "%" : "-")}
        ${stat("#17a34a", t().totalIn, fmt(totalIn) + " USDT")}
        ${stat("#c73e1d", t().totalOut, fmt(totalOut) + " USDT")}
        ${stat("#f5b301", t().fees, signed(catTotal(cats.fees), 4) + " USDT")}
      </div>

      ${secTitle("#f5b301", t().ambassador)}
      ${card("#f5b301", ambassadorHtml(ambassador))}

      ${secTitle("#ff6b4a", t().megapopHistory)}
      ${card("#ff6b4a", `
        <div class="statgrid">
          ${stat("#17a34a", t().claimable, fmt(claimable) + " USDT")}
          ${stat("#0d9488", t().epochsJoined, `${fmtInt(epochsJoined)} / ${fmtInt(epochs.length)}`)}
          ${stat("#ff6b4a", t().totalTicketsAll, fmtInt(totalTicketsAll))}
          ${stat("#f5b301", t().epochTickets + " #" + latest, currentTickets === null ? "-" : fmtInt(currentTickets))}
        </div>
        <div class="tablewrap" style="margin-top:14px"><table>
          <tr><th>${t().epoch}</th><th>${t().status}</th><th>${t().ticketsOwned}</th><th>${t().popHash}</th><th>${t().pool}</th><th>${t().distributed}</th></tr>
          ${megapopRows.map(({ h, tickets }) => `<tr>
            <td><a href="#/epoch/${h.epoch}"><b>#${h.epoch}</b></a></td>
            <td><span class="badge ${h.status === 0 ? "long" : "indigo"}">${statusLabel(h.status)}</span></td>
            <td><b>${tickets === null ? "-" : fmtInt(tickets)}</b></td>
            <td class="mono">${h.winningNumber ? String(h.winningNumber).padStart(6, "0") : "-"}</td>
            <td>${fmtCompact(h.pool.total)} USDT</td>
            <td>${fmtCompact(h.pool.payout)} USDT</td></tr>`).join("")}
        </table></div>
        <p class="muted">${t().megapopNote}</p>`)}

      ${secTitle("#0d9488", t().tradingActivity)}
      ${card("#0d9488", `
        <div class="statgrid">
          ${stat("#0d9488", t().volume90, fmtCompact(totalVolume) + " USDT")}
          ${stat("#3b2fe0", t().avgTrade, fills.length ? fmt(totalVolume / fills.length) + " USDT" : "-")}
          ${stat("#f5b301", t().feesPaid, signed(feesPaid, 4) + " USDT",
            totalVolume ? fmt(Math.abs(feesPaid) / totalVolume * 100, 4) + "%" : "")}
          ${stat("#17a34a", t().winRate, closingFills.length ? fmt(wins / closingFills.length * 100, 1) + "%" : "-",
            `${fmtInt(wins)} / ${fmtInt(closingFills.length)}`)}
          ${stat("#7c3aed", t().realizedPnl, signed(realized) + " USDT")}
          ${stat("#0f766e", t().makerTaker, `${fmtInt(maker)} / ${fmtInt(fills.length - maker)}`)}
          ${stat("#ff6b4a", t().longShortTrades, `${fmtInt(longTrades)} / ${fmtInt(fills.length - longTrades)}`)}
          ${stat("#3b2fe0", t().trades, fmtInt(fills.length))}
        </div>
        ${topMarkets.length ? `<h3 style="margin-top:18px">${t().topMarkets}</h3>
          <div class="chips">${topMarkets.map(([sym, n]) =>
            `<a class="chip" href="#/market/${esc(sym)}">${esc(sym)} · ${fmtInt(n)}</a>`).join("")}</div>` : ""}
        ${dailyPoints.length > 1 ? `<h3 style="margin-top:18px">${t().dailyVolume}</h3>
          <div class="chartwrap" id="dailyChart">${lineChartSvg(dailyPoints, { color: "#0f766e", fill: "rgba(13,148,136,.14)", height: 220 })}</div>` : ""}
        <h3 style="margin-top:18px">${t().recentTrades}</h3>
        ${fills.length ? `<div class="tablewrap"><table>
          <tr><th>${t().time}</th><th>${t().marketCol}</th><th>${t().side}</th><th>${t().price}</th><th>${t().qty}</th><th>${t().volume}</th><th>${t().pnl}</th></tr>
          ${fills.slice(0, 25).map((f) => `<tr><td>${fmtDate(f.createdAt)}</td>
            <td><a href="#/market/${esc(f.symbol)}"><b>${esc(f.symbol)}</b></a></td>
            <td><span class="badge ${String(f.side).toLowerCase() === "buy" ? "long" : "short"}">${esc(f.side)}</span></td>
            <td>${fmtPrice(f.execPrice)}</td><td>${fmt(f.execQty, 4)}</td>
            <td>${fmt(f.execValue)} USDT</td><td>${signed(f.execPnl)}</td></tr>`).join("")}
        </table></div>` : emptyHtml(t().noRecords, "")}
        <p class="muted">${t().fillsNote}</p>`)}

      ${secTitle("#ff3d5e", t().liquidations)}
      ${card("#ff3d5e", liquidations.length ? `<div class="tablewrap"><table>
        <tr><th>${t().time}</th><th>${t().marketCol}</th><th>${t().side}</th><th>${t().qty}</th><th>${t().pnl}</th></tr>
        ${liquidations.map((l) => `<tr><td>${fmtDate(l.createdAt)}</td><td><b>${esc(l.symbol || "-")}</b></td>
          <td>${esc(l.positionSide || l.type || "-")}</td>
          <td>${fmt(l.liquidatedQty, 4)}</td><td>${signed(l.realizedPnl)} USDT</td></tr>`).join("")}
      </table></div>` : emptyHtml(t().noLiquidations, ""))}

      <div class="two-col">
        <div>
          ${secTitle("#17a34a", t().transfers)}
          ${card("#17a34a", transfers.length ? transfers.slice(0, 20).map((tr) => {
            const incoming = String(tr.toAddress || "").toLowerCase() === addr;
            const other = incoming ? tr.fromAddress : tr.toAddress;
            return `<div class="rankrow">
              <span class="medal" style="background:${incoming ? "#c9f2d8" : "#ffd9e2"}">${incoming ? "↓" : "↑"}</span>
              <div style="flex:1;min-width:0">
                <b>${esc(tr.transactionType || "")}</b>
                <span class="badge ${String(tr.status).toLowerCase() === "failed" ? "short" : "long"}">${esc(tr.status || "")}</span>
                <div class="muted">${fmtDate(tr.createdAt)}</div>
                ${other && isAddress(other) ? `<span class="chip"><a href="#/wallet/${String(other).toLowerCase()}">${shortAddr(other)}</a></span>` : ""}
              </div>
              <b class="${incoming ? "pos" : "neg"}">${incoming ? "+" : "-"}${fmt(tr.amount)} ${esc(tr.token || "USDT")}</b>
            </div>`;
          }).join("") : emptyHtml(t().noTransfers, ""))}
        </div>
        <div>
          ${secTitle("#7c3aed", t().vaultShare,
            `<a href="#/vault">${t().vaultPage} →</a>`)}
          ${card("#7c3aed", vaultShares.length ? vaultShares.map((s) => `
            <div class="chips"><span class="chip"><a href="#/wallet/${VAULT_WALLET}">${shortAddr(s.vaultWalletId || VAULT_WALLET)}</a></span>
              ${s.lockupUntil ? `<span class="badge gold">${t().lockedUntil} ${fmtDate(s.lockupUntil)}</span>` : ""}</div>
            <div class="statgrid" style="margin-top:14px">
              ${stat("#7c3aed", t().shareValue, fmt(s.equity) + " USDT")}
              ${stat("#3b2fe0", t().shareCount, fmt(s.shares))}
              ${stat("#f5b301", t().avgPrice, fmt(s.averagePrice, 4))}
              ${stat("#0d9488", t().since, s.subscribedAt ? fmtDay(s.subscribedAt) : "-")}
            </div>`).join("") : emptyHtml(t().noShare, ""))}
        </div>
      </div>`;

    activity.bind();
    bindChartHover(document.getElementById("dailyChart"));
    const watchForm = document.getElementById("watchForm");
    if (watchForm) watchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const label = document.getElementById("watchName").value.trim();
      const list = getWatchlist().filter((w) => w.a !== addr);
      list.unshift({ a: addr, label, pinned: false, addedAt: Date.now() });
      saveWatchlist(list); renderWallet(addr);
    });
    const unwatch = document.getElementById("unwatchBtn");
    if (unwatch) unwatch.addEventListener("click", () => {
      saveWatchlist(getWatchlist().filter((w) => w.a !== addr)); renderWallet(addr);
    });

    /* Grafik Statistik Akun */
    const periodOf = (name) => history.find((h) => h.period === name);
    const markers = records.filter((r) => recordSource(r)).map((r) => ({
      time: Number(r.createdAt), amount: num(r.amount), source: recordSource(r),
      balanceAfter: num(r.balanceAfter)
    }));
    const drawStats = (name) => {
      const period = periodOf(name);
      const wrap = document.getElementById("statsChart");
      const pnlWrap = document.getElementById("pnlChart");
      if (!period) { wrap.innerHTML = emptyHtml(t().noRecords, ""); pnlWrap.innerHTML = ""; return; }
      const values = (period.accountValueHistory || []).map((p) => [Number(p[0]), num(p[1])]);
      const pnl = (period.pnlHistory || []).map((p) => [Number(p[0]), num(p[1])]);
      const start = values.length ? values[0][0] : 0, end = values.length ? values[values.length - 1][0] : Infinity;
      const inRange = markers.filter((m) => m.time >= start && m.time <= end).map((m) => {
        let nearest = values[0];
        for (const v of values) if (Math.abs(v[0] - m.time) < Math.abs(nearest[0] - m.time)) nearest = v;
        const style = SOURCE_STYLE[m.source] || ["#17142f", "●"];
        return { x: m.time, y: nearest[1], color: style[0], glyph: style[1],
          label: Math.abs(m.amount) >= 1 ? signed(m.amount).replace(/<[^>]+>/g, "") : "" };
      });
      wrap.innerHTML = lineChartSvg(values, {
        color: "#3b2fe0", fill: "rgba(59,47,224,.13)", height: 340, markers: inRange
      });
      pnlWrap.innerHTML = barChartSvg(pnl, 150);
      bindChartHover(wrap); bindChartHover(pnlWrap);
    };
    drawStats("Month");
    document.querySelectorAll("[data-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-range]").forEach((b) => b.classList.toggle("active", b === btn));
        drawStats(btn.dataset.range);
      });
    });

    /* Kategori pembukuan */
    const catDetail = document.getElementById("catDetail");
    let openCat = null;
    const recordRows = (list) => list.length ? `<div class="tablewrap"><table>
      <tr><th>${t().time}</th><th>${t().type}</th><th>${t().amount}</th><th>${t().balance}</th></tr>
      ${list.slice(0, 60).map((r) => `<tr><td>${fmtDate(r.createdAt)}</td>
        <td>${recordLabel(r)}${r.symbol ? " · " + esc(r.symbol) : ""} ${counterpartyOf(r)}</td>
        <td class="${num(r.amount) >= 0 ? "pos" : "neg"}"><b>${signed(r.amount, 4)} USDT</b></td>
        <td>${fmt(r.balanceBefore, 4)} → ${fmt(r.balanceAfter, 4)}</td></tr>`).join("")}
    </table></div>${list.length > 60 ? `<p class="muted">${t().showingLatest} 60 / ${fmtInt(list.length)}.</p>` : ""}`
      : emptyHtml(t().noRecords, "");
    const drawCat = (key) => {
      if (openCat === key) { openCat = null; catDetail.innerHTML = ""; return; }
      openCat = key;
      if (key === "in") {
        catDetail.innerHTML = `<h3 style="margin-top:18px">${t().moneyIn} · ${signed(catTotal(cats.in))} USDT</h3>
          <div class="chips">${Object.entries(bySource).map(([src, val]) =>
            `<span class="badge long">${t()[src] || src}: +${fmt(val)} USDT</span>`).join("")}</div>
          ${recordRows(cats.in)}`;
      } else if (key === "out") {
        catDetail.innerHTML = `<h3 style="margin-top:18px">${t().moneyOut} · ${signed(catTotal(cats.out))} USDT</h3>${recordRows(cats.out)}`;
      } else if (key === "fees") {
        catDetail.innerHTML = `<h3 style="margin-top:18px">${t().fees} · ${signed(catTotal(cats.fees), 4)} USDT</h3>
          <div class="chips">${Object.entries(feesByMarket).sort((a, b) => a[1] - b[1]).slice(0, 10).map(([sym, val]) =>
            `<span class="badge gold">${esc(sym)}: ${signed(val, 4)} USDT</span>`).join("")}</div>
          <p class="muted">${t().feesNote}</p>${recordRows(cats.fees)}`;
      } else {
        const pnlTotal = catTotal(records.filter((r) => /realizedpnl/i.test(String(r.subBusinessType || ""))));
        const fundingTotal = catTotal(records.filter((r) => /funding/i.test(String(r.subBusinessType || ""))));
        const feeTotal = catTotal(records.filter((r) => /tradefee/i.test(String(r.subBusinessType || ""))));
        catDetail.innerHTML = `<h3 style="margin-top:18px">${t().ledger}</h3>
          <div class="statgrid">
            ${stat("#3b2fe0", t().openingBalance, fmt(opening) + " USDT")}
            ${stat("#17a34a", t().realizedPnl, signed(pnlTotal) + " USDT")}
            ${stat("#f5b301", t().fees, signed(feeTotal + fundingTotal, 4) + " USDT",
              `${t().tradeFee}: ${signed(feeTotal, 4)} · ${t().fundingFee}: ${signed(fundingTotal, 4)}`)}
            ${stat("#0d9488", t().moneyIn, signed(catTotal(cats.in)) + " USDT")}
            ${stat("#c73e1d", t().moneyOut, signed(catTotal(cats.out)) + " USDT")}
            ${stat("#7c3aed", t().closingBalance, fmt(closing) + " USDT")}
          </div>
          ${Object.keys(pnlByMarket).length ? `<h3 style="margin-top:18px">${t().pnlByMarket}</h3>
            <div class="chips">${Object.entries(pnlByMarket).sort((a, b) => b[1] - a[1]).map(([sym, val]) =>
              `<span class="badge ${val >= 0 ? "long" : "short"}">${esc(sym)}: ${signed(val)} USDT</span>`).join("")}</div>` : ""}
          <p class="muted">${t().ledgerNote}</p>
          ${recordRows(records)}`;
      }
    };
    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => drawCat(btn.dataset.cat));
    });
    autoRefresh(60, () => { if (location.hash === "#/wallet/" + addr) renderWallet(addr); });
  } catch (e) { app.innerHTML = errorHtml(); }
}


/* ---------- Kerangka: navigasi dan bahasa ---------- */
const saveWatchlist = setWatchlist;
function clearRefresh() {
  clearInterval(refreshTimer); refreshTimer = null;
  clearInterval(countdownTimer); countdownTimer = null;
}
function renderNav(tab) {
  const tabs = [
    ["home", "#/", t().home, "#3b2fe0", "01"],
    ["market", "#/market", t().market, "#0d9488", "02"],
    ["leaderboard", "#/leaderboard", t().leaderboard, "#f5b301", "03"],
    ["ticket", "#/ticket", t().ticket, "#ff6b4a", "04"],
    ["vault", "#/vault", t().vault, "#7c3aed", "05"]
  ];
  document.getElementById("tabs").innerHTML = tabs.map(([key, href, label, color, code]) =>
    `<a href="${href}" class="${tab === key ? "active" : ""} ${key === "leaderboard" && tab === key ? "goldtab" : ""}" style="--tabc:${color}"><span class="tabcode">${code}</span>${label}</a>`).join("");
}
function applyLanguage() {
  document.documentElement.lang = lang;
  const idBtn = document.getElementById("langId"), enBtn = document.getElementById("langEn");
  idBtn.classList.toggle("active", lang === "id");
  enBtn.classList.toggle("active", lang === "en");
  const set = (next) => {
    if (lang === next) return;
    lang = next;
    localStorage.setItem("popdex-lang", lang);
    epochCache.clear();
    applyLanguage(); route();
  };
  idBtn.onclick = () => set("id");
  enBtn.onclick = () => set("en");
}
const renderEpochDetail = renderEpoch;

/* ---------- Rute ---------- */
function route() {
  clearRefresh();
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  let tab = "home";
  if (parts[0] === "market" && parts.length === 1) tab = "market";
  else if (parts[0] === "market") tab = "market";
  else if (parts[0] === "leaderboard") tab = "leaderboard";
  else if (parts[0] === "ticket") tab = "ticket";
  else if (parts[0] === "vault") tab = "vault";
  renderNav(tab);
  window.scrollTo(0, 0);
  if (parts.length === 0) renderHome();
  else if (parts[0] === "epoch") renderEpochDetail(Number(parts[1]));
  else if (parts[0] === "market" && parts.length === 1) renderMarket();
  else if (parts[0] === "market") renderMarketDetail(parts[1]);
  else if (parts[0] === "leaderboard") renderLeaderboard();
  else if (parts[0] === "ticket") renderTicket();
  else if (parts[0] === "vault") renderVault();
  else if (parts[0] === "wallet") renderWallet(parts[1] || "");
  else renderHome();
}
window.addEventListener("hashchange", route);
applyLanguage();
route();

/* Layar pembuka memudar dari index.html setelah Rubik jadi dan data siap. */
