/* =========================================================
   ✏️  EDIT BAGIAN INI SAJA — semua tulisan, sandi, dan foto
   ========================================================= */
const CONFIG = {
  nama: "Lila",
  dari: "Radith",                  // nama pengirim
  sandi: "ILY",                               // kata sandi untuk membuka kado
  petunjuk: "Petunjuk: Singkatan I Love You",
  kunciSampai: "",                             // opsional, contoh "2026-12-01T00:00:00+07:00" (kosong = tidak dikunci tanggal)
  musik: "assets/lagu1.mp3", // Lagu default
  daftarMusik: [
    { nama: "Lagu 1", src: "assets/lagu1.mp3" },
    { nama: "Lagu 2", src: "assets/lagu2.mp3" },
    { nama: "Lagu 3", src: "assets/lagu3.mp3" }
  ], // Tambahkan pilihan lagu di sini; simpan file MP3 di folder assets

  menu: { 
    judul: "PILIH KADOMU", 
    sub: "Buka ketiganya dulu ya, nanti ada kejutan rahasia ❤️" 
  },

  gerbera: {
    judul: "3 TEDDY BEAR",           // (kunci di CONFIG tetap "gerbera", jangan diubah)
    ringkas: "Tiga beruang lucu yang minta dibangunin",
    deskripsi: "Ada tiga teddy bear yang lagi ngantuk nih. Ketuk satu-satu buat bangunin mereka, ada pesan kecil di tiap pelukannya!",
    petunjuk: "Ketuk beruangnya buat bangunin dia 🧸",
    bunga: [
      { judul: "TEDDY 1 🧸", pesan: "Makasih ya, pernah jadi bagian dari hari-hariku. Hal-hal sederhana yang pernah kita ceritakan ternyata bisa jadi kenangan yang menyenangkan." },
      { judul: "TEDDY 2 🧸", pesan: "Kadang aku masih suka ingat momen-momen kecil kita. Mungkin sederhana, tapi cukup untuk bikin aku tersenyum ketika mengingatnya." },
      { judul: "TEDDY 3 🧸", pesan: "Semoga hari-harimu selalu dipenuhi hal baik, banyak alasan untuk tersenyum, dan orang-orang yang bisa membuatmu bahagia." }
    ],
    penutup: "Yeay, ketiga beruangnya udah bangun! Semoga harimu seempuk dan sehangat pelukan mereka 🧸💕"
  },

  slytherin: {
    judul: "ASRAMA ULAR",
    ringkas: "Topi seleksi, tongkat sihir, sama lilin Lumos",
    deskripsi: "Selamat datang di ruang bawah tanah Slytherin, di dasar danau yang misterius. Biar Topi Seleksi nebak kamu masuk asrama mana dulu, abis itu nyalain lilinnya pakai mantra Lumos!",
    petunjuk: "1) Ketuk topinya di atas\n2) Ketuk lilinnya buat baca mantra Lumos ✨",
    topiPesan: "Di Slytherin, mungkin kau akan menemukan sahabat sejati. Para penghuninya cerdik dan tak segan berusaha keras demi mencapai tujuan.",
    topiTunggu: "Eits, topinya belum ngomong nih. Ketuk topinya dulu ya!",
    lilin: [
      { judul: "LUMOS #1 🕯️", pesan: "Aku suka gimana kamu punya cara sendiri untuk membuat hal sederhana terasa menyenangkan." },
      { judul: "LUMOS #2 🕯️", pesan: "Masih ingat beberapa momen waktu kita ngobrol dan bercanda? Ternyata hal-hal kecil kaya itu bisa bertahan cukup lama di ingatan." },
      { judul: "LUMOS #3 🕯️", pesan: "Kalau suatu saat kamu merasa hari-harimu sedang berat, semoga selalu ada cahaya kecil yang mengingatkanmu bahwa banyak hal baik masih menunggumu." }
    ],
    penutup: "Lumos berhasil, semua lilin nyala! Asrama Slytherin resmi jadi tempatmu 🧙‍♂️"
  },

  kucing: {
    judul: "CUKING",
    ringkas: "Foto kesayangan, tangan iseng, sama tombol boop",
    deskripsi: "Ini dia kucing kesayangan lagi santai, ditemenin cakar kecil yang kepo banget. Yuk pencet telapak kakinya!",
    petunjuk: "Pencet telapak kakinya buat BOOP! 🐾 (3x)",
    foto: "kucing.jpeg",                                   // isi dengan nama file foto kucing sefolder, contoh "kucing.jpg" (kosong = gambar pengganti)
    namaKucing: "Si Meong Kesayangan",
    boop: [
      { judul: "BOOP 1 🐾", pesan: "Jangan lupa senyum hari ini! Meong nggak suka lihat kamu murung 🐾" },
      { judul: "BOOP 2 🐾", pesan: "Semoga hari ini ada banyak hal kecil yang bikin kamu bahagia." },
      { judul: "BOOP 3 🐾", pesan: "Satu boop terakhir! Jangan lupa bahagia, ya. Dari aku dan si meong 🐱" }
    ],
    penutup: "Purrr… Meong seneng banget! Dia ikut ngerayain hari spesialmu 🐱❤️"
  },

  rahasia: {
    judul: "SELAMAT ULANG TAHUN!",
    petunjuk: "Ketuk fotonya buat diperbesar 📸",
    foto: [                                     // isi src dengan nama file foto sefolder, contoh "foto1.jpg"
      { src: "assets/foto1.jpeg", cap: "Lila #1" },
      { src: "assets/foto2.jpeg", cap: "Lila #2" },
      { src: "assets/foto3.jpeg", cap: "Lila #3" },
      { src: "assets/foto4.jpeg", cap: "Lila #4" }
    ],
    judulSurat: "BUAT {nama} ❤️",
    surat: `Ada sedikit sesuatu yang pengin aku sampein lewat hadiah sederhana ini.

Makasih ya, untuk semua cerita, tawa, dan momen kecil yang pernah ada. Mungkin buat orang lain semuanya terlihat biasa saja, tapi ada beberapa hal yang nyatanya masih aku ingat sampai sekarang.

Aku nggak tahu apakah suatu hari kita bisa sedekat dulu lagi. Tapi aku selalu berharap hal-hal baik datang kepadamu. Terima kasih karena pernah menjadi bagian dari cerita yang begitu berarti bagiku.

Tetap jadi {nama} yang punya caranya sendiri buat ngejalanin hari-hari, ya. Oh iya, jangan lupa bahagia. Kamu pantas mendapatkan banyak hal baik.

Sekali lagi, happy birthday, {nama}! Semoga ulang tahun kali ini membawa lebih banyak cerita indah untukmu.`, 
    tandaTangan: "\n- {dari} ❤️"
  }
};
/* ================= AKHIR BAGIAN EDIT ================= */

const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { 
  const e = document.createElement(tag); 
  if (cls) e.className = cls; 
  if (html != null) e.innerHTML = html; 
  return e; 
};
const rnd = (a, b) => a + Math.random() * (b - a);
const fillName = s => String(s).replaceAll("{nama}", CONFIG.nama).replaceAll("{dari}", CONFIG.dari);

/* Haptic feedback getar untuk HP */
function vibrate(pattern = 15) {
  if ("vibrate" in navigator && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) {
    try { navigator.vibrate(pattern); } catch (e) {}
  }
}

const store = {
  get(){ try { return JSON.parse(localStorage.getItem("kado_pixel_v2")); } catch(e){ return null; } },
  set(v){ try { localStorage.setItem("kado_pixel_v2", JSON.stringify(v)); } catch(e){} }
};
if (location.search.includes("reset")) { 
  try { localStorage.removeItem("kado_pixel_v2"); } catch(e){} 
}
let state = store.get() || { passed: false, unlocked: false, done: { gerbera: false, slytherin: false, kucing: false } };

/* ---------- Pixel Canvas Helper ---------- */
function mk(w, h, cls){ 
  const c = document.createElement("canvas"); 
  c.width = w; 
  c.height = h; 
  c.className = "px" + (cls ? " " + cls : ""); 
  return c; 
}
function P(c){
  const x = c.getContext("2d");
  return {
    clear(){ x.clearRect(0, 0, c.width, c.height); },
    r(a, b, w, h, col){ x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), w, h); },
    d(cx, cy, rad, col){ 
      x.fillStyle = col; 
      const R = rad * rad + rad * 0.5; 
      for (let j = -rad; j <= rad; j++) 
        for (let i = -rad; i <= rad; i++) 
          if (i*i + j*j <= R) x.fillRect(Math.round(cx) + i, Math.round(cy) + j, 1, 1); 
    },
    e(cx, cy, rx, ry, col){ 
      x.fillStyle = col; 
      for (let j = -ry; j <= ry; j++) 
        for (let i = -rx; i <= rx; i++) 
          if ((i*i)/(rx*rx+0.5) + (j*j)/(ry*ry+0.5) <= 1) x.fillRect(Math.round(cx) + i, Math.round(cy) + j, 1, 1); 
    },
    l(x0, y0, x1, y1, col, th = 1){ 
      x.fillStyle = col; 
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; 
      for (let i = 0; i <= n; i++) 
        x.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), th, th); 
    },
    t(ax, ay, bx, by, cx, cy, col){
      x.fillStyle = col;
      const f = (px, py, qx, qy, rx, ry) => (px - rx) * (qy - ry) - (qx - rx) * (py - ry);
      for (let j = Math.floor(Math.min(ay, by, cy)); j <= Math.ceil(Math.max(ay, by, cy)); j++)
        for (let i = Math.floor(Math.min(ax, bx, cx)); i <= Math.ceil(Math.max(ax, bx, cx)); i++) {
          const d1 = f(i, j, ax, ay, bx, by), d2 = f(i, j, bx, by, cx, cy), d3 = f(i, j, cx, cy, ax, ay);
          if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) x.fillRect(i, j, 1, 1);
        }
    }
  };
}

/* ---------- Sprite Pixel: Kado ---------- */
const C = { k:"#1a1030", pk:"#ff6fa5", pd:"#d94a82", pl:"#ff9cc4", gd:"#ffd166", gl:"#fff0a8", gs:"#c9962b" };
function drawGiftBody(c){ 
  const p = P(c); p.clear(); 
  p.r(2,0,36,24,C.k); p.r(3,0,34,22,C.pk); p.r(29,0,8,22,C.pd); p.r(3,0,3,22,C.pl); 
  p.r(18,0,4,22,C.gd); p.r(18,0,1,22,C.gl); p.r(21,0,1,22,C.gs); 
}
function drawGiftLid(c){
  const p = P(c); p.clear();
  p.r(0,8,40,6,C.k); p.r(1,9,38,4,C.pk); p.r(1,12,38,1,C.pd); p.r(18,8,4,6,C.k); p.r(18,9,4,4,C.gd);
  p.e(12,5,7,5,C.k); p.e(28,5,7,5,C.k); p.e(12,5,5,3,C.gd); p.e(28,5,5,3,C.gd); p.e(12,5,2,1,C.gs); p.e(28,5,2,1,C.gs);
  p.r(16,3,8,8,C.k); p.r(17,4,6,6,C.gd); p.r(17,4,2,6,C.gl);
}
function drawLock(c){ 
  const p = P(c); p.clear(); 
  p.r(2,0,8,2,"#c9d1d9"); p.r(2,0,2,7,"#c9d1d9"); p.r(8,0,2,7,"#c9d1d9"); 
  p.r(0,6,12,8,C.k); p.r(1,7,10,6,C.gd); p.r(1,7,10,1,C.gl); p.r(5,9,2,3,C.k); 
}

/* ---------- Sprite Pixel: Teddy Bear ---------- */
const PAL_T = [
  { f:"#b9794a", d:"#8a5530", i:"#f3c9a0", bow:"#ff5d8f" },
  { f:"#e7c9a0", d:"#c49a6c", i:"#fff1de", bow:"#9a6bff" },
  { f:"#f2a7c0", d:"#d17a9b", i:"#ffe3ec", bow:"#ffd166" }
];
function drawTeddy(c, k, pal){
  const p = P(c); p.clear(); k = Math.max(0, Math.min(1, k));
  const O = "#4a2c3a", up = Math.round(k * 7);          // lengan naik saat bangun
  const arms = [[6, 23 - up], [26, 23 - up]];
  const outline = () => {
    p.d(8,7,4,O); p.d(24,7,4,O); p.d(16,13,9,O); p.e(16,25,9,8,O);
    arms.forEach(([x,y]) => p.e(x,y,3,4,O)); p.e(11,31,4,2,O); p.e(21,31,4,2,O);
  };
  outline();
  p.d(8,7,3,pal.f); p.d(24,7,3,pal.f); p.d(8,7,1,pal.i); p.d(24,7,1,pal.i);
  p.e(11,31,3,1,pal.d); p.e(21,31,3,1,pal.d);
  p.e(16,25,8,7,pal.f); p.e(16,26,5,4,pal.i);
  arms.forEach(([x,y]) => { p.e(x,y,2,3,pal.f); p.r(x-1,y-3,2,1,pal.d); });
  p.d(16,13,8,pal.f); p.e(16,16,4,3,pal.i);
  p.r(15,15,2,1,O); p.r(16,16,1,1,O);                    // hidung
  if (k > 0.35) {                                        // mata terbuka + pipi + senyum
    p.r(11,11,2,2,O); p.r(19,11,2,2,O); p.r(11,11,1,1,"#fff"); p.r(19,11,1,1,"#fff");
    p.r(8,15,3,1,"#ff8fb1"); p.r(21,15,3,1,"#ff8fb1");
    p.r(14,18,1,1,O); p.r(15,19,2,1,O); p.r(17,18,1,1,O);
    p.r(15,21,2,1,pal.bow); p.r(13,22,2,2,pal.bow); p.r(17,22,2,2,pal.bow); p.r(16,22,1,2,O);  // pita
    p.r(15,26,2,1,"#e53935"); p.r(14,25,1,1,"#e53935"); p.r(17,25,1,1,"#e53935"); p.r(15,27,2,1,"#e53935"); // hati di perut
  } else {                                               // masih tidur
    p.r(10,12,3,1,O); p.r(19,12,3,1,O);
    p.r(24,2,4,1,O); p.r(26,3,1,1,O); p.r(25,4,1,1,O); p.r(24,5,4,1,O);   // Z
  }
}

/* ---------- Sprite Pixel: Gerbera (tidak dipakai lagi) ---------- */
const PAL_G = { p1:"#ff8a1f", p2:"#ffb347", c1:"#3b2412", c2:"#6b3f1c", c3:"#ffd27f" };
function drawGerbera(c, bloom, pal){
  const p = P(c); p.clear();
  const stem = c.height > 40;
  if (stem) { 
    p.r(15,26,2,38,"#2e7d32"); p.r(15,26,1,38,"#43a047"); 
    p.e(9,50,5,2,"#43a047"); p.e(23,44,5,2,"#2e7d32"); p.e(9,50,2,1,"#6fcf73"); 
  }
  if (bloom < 0.12) {
    p.e(16,18,5,8,pal.p2); p.l(16,10,16,26,pal.p1); p.l(13,12,14,26,pal.p1); p.l(19,12,18,26,pal.p1); p.e(16,26,6,3,"#2e7d32");
    return;
  }
  const n = 16, len = 3 + Math.round(10 * bloom);
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + (1 - bloom) * 0.8, col = i % 2 ? pal.p1 : pal.p2;
    for (let t = 3; t <= len; t += 0.5) {
      const x = 16 + Math.cos(a) * t, y = 16 + Math.sin(a) * t;
      if (t < len - 1.5) p.d(x, y, 1, col); else p.r(x, y, 1, 1, col);
    }
  }
  p.d(16,16,4,pal.c1); p.d(16,16,3,pal.c2); 
  p.r(15,15,1,1,pal.c3); p.r(17,17,1,1,pal.c3); p.r(16,13,1,1,pal.c3); p.r(14,17,1,1,pal.c3); p.r(18,14,1,1,pal.c3);
}
function drawBigHeart(c){
  const p = P(c); p.clear(), O = "#8a1f4a";
  [[8,9,5],[16,9,5]].forEach(([x,y,r]) => p.d(x,y,r+1,O)); p.t(2,11,22,11,12,22,O); p.d(12,13,1,O);
  p.d(8,9,5,"#ff5d8f"); p.d(16,9,5,"#ff5d8f"); p.t(3,11,21,11,12,21,"#ff5d8f"); p.r(5,6,3,2,"#ffc2d8");
}
function drawSun(c){ 
  const p = P(c); p.clear(); 
  for (let i = 0; i < 8; i++) { 
    const a = i * Math.PI / 4; 
    p.r(12 + Math.cos(a) * 10 - 1, 12 + Math.sin(a) * 10 - 1, 3, 3, "#fff3a0"); 
  } 
  p.d(12,12,6,"#ffb300"); p.d(12,12,5,"#ffe066"); p.r(9,9,3,2,"#fff8c9"); 
}
function drawCloud(c){ 
  const p = P(c); p.clear(); 
  p.e(10,9,8,4,"#fff"); p.e(18,7,6,5,"#fff"); p.e(26,10,8,3,"#fff"); p.r(2,12,32,2,"#ffe1b8"); 
}
function drawButterfly(c, a, b){ 
  const p = P(c); p.clear(); 
  p.e(3,3,3,3,a); p.e(9,3,3,3,a); p.e(3,7,2,2,b); p.e(9,7,2,2,b); p.r(5,2,2,7,C.k); 
}
function drawBee(c){ 
  const p = P(c); p.clear(); 
  p.e(6,2,2,2,"#e8f7ff"); p.e(9,2,2,2,"#e8f7ff"); p.e(7,6,5,3,C.k); 
  p.e(7,6,4,2,"#ffd23f"); p.r(5,4,1,5,C.k); p.r(8,4,1,5,C.k); p.r(11,5,1,1,"#fff"); 
}

/* ---------- Sprite Pixel: Slytherin ---------- */
function drawCandle(c, lit, t){
  const p = P(c); p.clear();
  p.r(2,9,8,21,C.k); p.r(3,10,6,19,"#e8eadf"); p.r(7,10,2,19,"#b9c0b2"); p.r(3,13,2,4,"#fff"); p.r(5,7,2,3,"#222");
  p.r(0,29,12,3,C.k); p.r(1,29,10,2,"#c0c9d0");
  if (lit) { 
    const f = t % 2 ? 0 : 1; 
    p.e(6,3+f,2,4,"#35e08a"); p.e(6,4+f,1,2,"#eafff3"); p.r(6,0+f,1,1,"#9dffcf"); 
  }
}
function drawSnake(c, t){
  const p = P(c); p.clear(); const N = 22;
  for (let i = N - 1; i >= 0; i--) {
    const x = 14 + i * 3.6, y = 12 + Math.sin(i * 0.55 + t * 0.2) * 6;
    const rad = i < 2 ? 3 : (i > N - 6 ? 1 : 2);
    p.d(x, y, rad, i % 4 < 2 ? "#1f7a4d" : "#2fa36b");
    p.r(x, y - 1, 1, 1, "#7dffb8");
    if (i === 0) {
      p.r(x - 2, y - 2, 1, 1, "#ffe066"); p.r(x - 2, y - 1, 1, 1, C.k);
      if (t % 10 < 5) { 
        p.r(x - 7, y, 4, 1, "#ff4d6d"); p.r(x - 8, y - 1, 1, 1, "#ff4d6d"); p.r(x - 8, y + 1, 1, 1, "#ff4d6d"); 
      }
    }
  }
}
/* Lambang Slytherin dari gambar */
const CREST_SRC = "assets/slytherin.png";
function crestImg(){ const i = new Image(); i.src = CREST_SRC; i.className = "crest"; i.alt = "Slytherin"; i.draggable = false; return i; }
function drawHat(c, glow){
  const p = P(c); p.clear(); const O = "#b6ffdc", G = "#1f9a63", G2 = "#14724a", S = "#e8edf0";
  if (glow) p.e(16,18,15,14,"#35e08a44");
  p.t(6,26,26,26,20,0,O); p.t(8,26,24,26,19,3,G); p.t(18,26,24,26,19,3,G2);
  p.t(19,1,27,7,22,10,O); p.t(19,3,25,7,21,9,G);
  p.e(16,27,15,3,O); p.e(16,27,14,2,G2); p.e(14,26,9,1,G);
  p.r(7,20,18,5,O); p.r(8,21,16,3,S); p.r(14,20,4,5,O); p.r(15,21,2,3,"#ffd166");
  p.r(15,12,1,1,"#fff"); p.r(18,8,1,1,"#fff"); p.r(12,16,1,1,"#fff"); p.r(20,14,1,1,"#fff");
}
function drawWand(c){
  const p = P(c); p.clear();
  p.l(3,21,20,4,C.k,4); p.l(3,21,20,4,"#7a4a22",2); p.l(3,21,8,16,"#3b2412",3); 
  p.r(20,3,2,2,"#fff"); p.r(21,1,1,1,"#9dffcf"); p.r(22,5,1,1,"#9dffcf");
}
function drawCauldron(c, t){
  const p = P(c); p.clear();
  p.e(16,19,12,8,C.k); p.e(16,19,11,7,"#2a2a33"); p.e(16,22,8,4,"#3a3a46");
  p.e(16,11,12,3,C.k); p.e(16,11,11,2,"#35e08a"); p.e(16,11,7,1,"#9dffcf");
  p.r(6,26,3,4,C.k); p.r(23,26,3,4,C.k);
  for (let i = 0; i < 4; i++) { 
    const k = (t * 0.6 + i * 5) % 14; 
    p.d(9 + i * 5 + Math.sin(t * 0.5 + i) * 1.5, 11 - k, k < 8 ? 1 : 0, "#9dffcf"); 
  }
}
function drawFish(c, col){
  const p = P(c); p.clear(); p.e(7,5,5,3,col); p.t(11,5,15,1,15,9,col); p.r(4,4,1,1,C.k);
}

/* ---------- Sprite Pixel: Kucing ---------- */
function drawPaw(c, col, col2){
  const p = P(c); p.clear();
  p.e(12,16,7,6,col); p.e(4,9,2,3,col); p.e(9,5,2,3,col); p.e(15,5,2,3,col); p.e(20,9,2,3,col);
  p.e(12,17,4,3,col2); 
}
function drawCat(c, t){
  const p = P(c); p.clear(); const F = "#f2a65a", S = "#d9803b", L = "#ffd9a8", K = C.k;
  for (let s = 0, x = 36, y = 41; s < 12; s++) {
    const ang = -0.2 - s * 0.11 + Math.sin(t * 0.3) * 0.05 * s;
    x += Math.cos(ang) * 1.5; y += Math.sin(ang) * 1.5; p.d(x, y, 1, s > 9 ? S : F);
  }
  p.e(24,37,13,9,K); p.e(24,37,12,8,F); p.e(24,41,8,4,L);
  p.e(17,45,4,2,K); p.e(17,45,3,1,L); p.e(31,45,4,2,K); p.e(31,45,3,1,L);
  p.t(12,16,14,3,23,11,K); p.t(37,16,35,3,25,11,K);
  p.e(24,21,12,10,K); p.e(24,21,11,9,F);
  p.t(14,15,15,5,21,11,F); p.t(34,15,33,5,27,11,F);
  p.t(16,12,16,7,19,11,"#ffb3c7"); p.t(32,12,32,7,29,11,"#ffb3c7");
  p.r(22,13,1,3,S); p.r(24,12,1,4,S); p.r(26,13,1,3,S);
  if (t % 40 > 37) { p.r(18,21,3,1,K); p.r(28,21,3,1,K); }
  else { p.r(18,20,3,3,K); p.r(28,20,3,3,K); p.r(18,20,1,1,"#fff"); p.r(28,20,1,1,"#fff"); }
  p.e(24,26,4,2,L); p.r(23,24,3,1,"#ff7aa2"); p.r(24,25,1,1,K);
  p.l(7,23,15,24,"#8a5a3a"); p.l(7,27,15,26,"#8a5a3a"); p.l(41,23,33,24,"#8a5a3a"); p.l(41,27,33,26,"#8a5a3a");
}
function drawArm(c){
  const p = P(c); p.clear(); const f = "#f2a65a", s = "#d9803b";
  p.r(14,3,30,14,C.k); p.r(15,4,29,12,f); p.r(15,12,29,4,s); p.r(24,4,2,12,s); p.r(32,4,2,12,s); p.r(40,4,2,12,s);
  p.e(9,10,9,8,C.k); p.e(9,10,8,7,f); p.r(2,7,5,1,s); p.r(2,10,5,1,s); p.r(2,13,5,1,s); p.e(10,10,3,2,"#ffb3c7");
}
function drawEnvelope(c){
  const p = P(c); p.clear();
  p.r(0,4,32,20,C.k); p.r(1,5,30,18,"#fff1c9"); p.t(1,5,31,5,16,15,"#f2d58c");
  p.l(1,22,14,13,"#e2c474"); p.l(30,22,17,13,"#e2c474"); p.r(14,11,4,4,"#ff5d8f"); p.r(15,15,2,1,"#ff5d8f");
}
function drawChest(c, open){
  const p = P(c); p.clear(); const w = "#8b5a2b", w2 = "#6b4220", g = "#ffd166", lo = open ? 4 : 0;
  if (open) { p.e(20,14,19,12,"#ffd16655"); p.r(4,11,32,4,"#fff6b0"); }
  p.r(3,14,34,17,C.k); p.r(4,15,32,15,w); p.r(4,24,32,6,w2);
  p.r(3,5-lo,34,10,C.k); p.r(4,6-lo,32,8,w); p.r(4,6-lo,32,2,"#a8743b");
  p.r(9,5-lo,4,26+lo,C.k); p.r(10,6-lo,2,24+lo,g); p.r(27,5-lo,4,26+lo,C.k); p.r(28,6-lo,2,24+lo,g);
  if (!open) { p.r(17,12,6,8,C.k); p.r(18,13,4,6,g); p.r(19,15,2,2,C.k); }
}

/* ---------- Efek Partikel Pixel Canvas ---------- */
const fx = $("#fx"), fctx = fx.getContext("2d"); 
let fps = [], fraf = null;
function fitFx(){ 
  fx.width = window.innerWidth; 
  fx.height = window.innerHeight; 
} 
fitFx(); 
window.addEventListener("resize", fitFx);
window.addEventListener("orientationchange", () => setTimeout(fitFx, 150));

/* Gambar hati ♥ (dipakai semua partikel) */
function heart(ctx, x, y, s){
  const w = s * 1.6;
  ctx.beginPath();
  ctx.moveTo(x, y + w * 0.35);
  ctx.bezierCurveTo(x - w * 0.9, y - w * 0.25, x - w * 0.35, y - w * 0.85, x, y - w * 0.35);
  ctx.bezierCurveTo(x + w * 0.35, y - w * 0.85, x + w * 0.9, y - w * 0.25, x, y + w * 0.35);
  ctx.closePath();
  ctx.fill();
}
const HEARTS = ["#ff7eb6", "#ff5d8f", "#c7a4ff", "#9a6bff", "#ffd166"];
function burst(x, y, colors, n = 40, spread = 8, grav = 0.25, size = 6){
  for (let i = 0; i < n; i++) { 
    const a = Math.random() * Math.PI * 2, s = rnd(1, spread); 
    fps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2.5, c: colors[i % colors.length], s: size, l: 0, m: rnd(45, 80), g: grav }); 
  }
  if (!fraf) fxLoop();
}
function rain(colors, n = 90){
  for (let i = 0; i < n; i++) 
    fps.push({ x: rnd(0, innerWidth), y: rnd(-260, -10), vx: rnd(-1.5, 1.5), vy: rnd(2.5, 6), c: colors[i % colors.length], s: 4 + (i % 3) * 2, l: 0, m: 160, g: 0.02 });
  if (!fraf) fxLoop();
}
function fxLoop(){
  fctx.clearRect(0, 0, fx.width, fx.height);
  fps.forEach(p => { 
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.l++; 
    fctx.globalAlpha = Math.max(0, 1 - p.l / p.m); 
    fctx.fillStyle = p.c; 
    heart(fctx, p.x, p.y, p.s * 1.7); 
  });
  fctx.globalAlpha = 1;
  fps = fps.filter(p => p.l < p.m && p.y < innerHeight + 20);
  if (fps.length) fraf = requestAnimationFrame(fxLoop); 
  else { fraf = null; fctx.clearRect(0, 0, fx.width, fx.height); }
}

/* ---------- Interaktif: Touch Trail & Double-Tap Heart ---------- */
const tfx = $("#touchfx"), tctx = tfx.getContext("2d");
let touchPoints = [], traq = null;
function fitTouchFx(){ tfx.width = innerWidth; tfx.height = innerHeight; }
fitTouchFx();
window.addEventListener("resize", fitTouchFx);

function spawnTouchTrail(x, y){
  const colors = HEARTS;
  for (let i = 0; i < 3; i++) {
    touchPoints.push({
      x: x + rnd(-6, 6),
      y: y + rnd(-6, 6),
      vx: rnd(-1, 1),
      vy: rnd(-2.2, -0.6),
      size: rnd(3, 6),
      c: colors[Math.floor(rnd(0, colors.length))],
      life: 0,
      maxLife: rnd(20, 36)
    });
  }
  if (!traq) touchLoop();
}
function touchLoop(){
  tctx.clearRect(0, 0, tfx.width, tfx.height);
  touchPoints.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.life++;
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    tctx.globalAlpha = alpha;
    tctx.fillStyle = p.c;
    heart(tctx, p.x, p.y, p.size * 1.8);
  });
  tctx.globalAlpha = 1;
  touchPoints = touchPoints.filter(p => p.life < p.maxLife);
  if (touchPoints.length) traq = requestAnimationFrame(touchLoop);
  else { traq = null; tctx.clearRect(0, 0, tfx.width, tfx.height); }
}

window.addEventListener("touchmove", e => {
  if (e.touches && e.touches[0]) spawnTouchTrail(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });
window.addEventListener("mousemove", e => {
  if (Math.random() < 0.4) spawnTouchTrail(e.clientX, e.clientY);
});

/* Double-Tap / Double-Click Love Heart */
let lastTapTime = 0;
window.addEventListener("pointerdown", e => {
  const now = Date.now();
  burst(e.clientX, e.clientY, HEARTS, 8, 4, 0.12, 5);
  if (now - lastTapTime < 320) {
    // Double tap terdeteksi!
    burst(e.clientX, e.clientY, ["#ff5d8f", "#ff9cc4", "#ffd166", "#ffffff"], 25, 7, 0.15, 6);
    beep(784, 0.08); setTimeout(() => beep(1046, 0.12), 80);
    vibrate([20, 20]);
  }
  lastTapTime = now;
});

/* ---------- Musik & Pemilih Lagu ---------- */
let AC = null, muted = false, isBgmPlaying = false;
let selectedMusicSrc = CONFIG.musik || "";

function initAudio(){
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === "suspended") AC.resume();
}

function beep(f = 440, d = 0.08, type = "square", v = 0.04){
  if (muted) return;
  try {
    initAudio();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f; g.gain.value = v;
    o.connect(g); g.connect(AC.destination); o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + d);
    o.stop(AC.currentTime + d);
  } catch (e) {}
}
function jingle(a){ a.forEach((f, i) => setTimeout(() => beep(f, 0.14), i * 110)); }

function setupMusicPanel(){
  const panel = $("#musicPanel");
  const toggle = $("#musicPanelToggle");
  if (!panel || !toggle) return;

  const setOpen = (open) => {
    panel.classList.toggle("expanded", open);
    toggle.setAttribute("aria-expanded", String(open));
    const arrow = toggle.querySelector(".music-arrow");
    if (arrow) arrow.textContent = open ? "⌃" : "⌄";
  };

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(!panel.classList.contains("expanded"));
  });

  document.addEventListener("pointerdown", (event) => {
    if (panel.classList.contains("expanded") && !panel.contains(event.target)) {
      setOpen(false);
    }
  });
}

setupMusicPanel();

function setupMusicPicker(){
  const select = $("#musicSelect");
  if (!select) return;
  const songs = CONFIG.daftarMusik || [{ nama: "Lagu pilihan", src: CONFIG.musik || "" }];
  songs.forEach((song, index) => {
    const option = document.createElement("option");
    option.value = String(index); option.textContent = song.nama;
    select.appendChild(option);
  });
  let defaultIndex = songs.findIndex(song => song.src === selectedMusicSrc);
  if (defaultIndex < 0) defaultIndex = 0;
  select.value = String(defaultIndex);
  selectedMusicSrc = songs[defaultIndex]?.src || "";
  select.addEventListener("change", () => {
    const song = songs[Number(select.value)];
    selectedMusicSrc = song?.src || "";
    stopMusic();
    if (!muted && state.passed) startMusic();
  });
}

function startMusic(){
  const audio = $("#bgm");
  if (!selectedMusicSrc) { stopMusic(); return; }
  if (audio.src !== new URL(selectedMusicSrc, document.baseURI).href) audio.src = selectedMusicSrc;
  audio.volume = 0.5; audio.muted = muted;
  audio.play().catch(() => {});
  isBgmPlaying = true;
  $("#mute").classList.add("playing");
  $("#mute").textContent = "♪ MATIKAN MUSIK";
  $("#mute").setAttribute("aria-label", "Matikan musik");
}

function stopMusic(){
  $("#bgm").pause();
  isBgmPlaying = false;
  $("#mute").classList.remove("playing");
  $("#mute").textContent = "♪ NYALAKAN MUSIK";
  $("#mute").setAttribute("aria-label", "Nyalakan musik");
}

$("#mute").onclick = () => {
  initAudio(); muted = !muted;
  if (muted) stopMusic(); else startMusic();
  vibrate(15);
};

setupMusicPicker();
window.addEventListener("pointerdown", () => {
  initAudio();
  if (!muted && !isBgmPlaying && state.passed) startMusic();
}, { once: true });

/* ---------- Mesin Ketik & Animasi Teks ---------- */
function typeText(node, text, speed = 25, done){
  clearInterval(node._t); 
  node.textContent = ""; 
  let i = 0; 
  node._full = text; 
  node._done = done; 
  node._typing = true;
  node._t = setInterval(() => {
    node.textContent = text.slice(0, ++i); 
    if (i % 3 === 0) beep(530 + rnd(0, 90), 0.03, "square", 0.015);
    if (i >= text.length) { 
      clearInterval(node._t); 
      node._typing = false; 
      done && done(); 
    }
  }, speed);
}
function skipType(node){ 
  if (node._typing) { 
    clearInterval(node._t); 
    node.textContent = node._full; 
    node._typing = false; 
    node._done && node._done(); 
  } 
}
function tween(ms, fn, done){ 
  const t0 = performance.now(); 
  (function f(n){ 
    const k = Math.min(1, (n - t0) / ms); 
    fn(k * k * (3 - 2 * k)); 
    k < 1 ? requestAnimationFrame(f) : done && done(); 
  })(t0); 
}

/* ---------- Navigasi Layar ---------- */
const screens = {}; 
document.querySelectorAll(".screen").forEach(s => screens[s.id.slice(2)] = s);
const hooks = {}; 
let current = null;


/* ---------- Ambient: hati melayang & awan ---------- */
function addAmbient(s){
  if (!s || s.querySelector(".amb")) return;
  const a = el("div", "amb"), cols = ["#ff7eb6", "#c7a4ff", "#9a6bff", "#ffffff", "#ffd166", "#ff9cc4"];
  for (let k = 0; k < 3; k++) {
    const b = document.createElement("b");
    b.style.cssText = `--y:${8 + k * 30 + rnd(0, 8)}%;--cw:${70 + rnd(0, 50)}px;--cd:${34 + k * 12}s;--cdl:${-rnd(0, 30)}s`;
    a.append(b);
  }
  for (let k = 0; k < 16; k++) {
    const i = document.createElement("i"); if (k % 4 === 3) i.className = "sp";
    i.style.cssText = `--x:${rnd(2, 96)}%;--s:${rnd(11, 24)}px;--d:${rnd(9, 17)}s;--dl:${-rnd(0, 16)}s;--w:${rnd(1.6, 3.2)}s;--c:${cols[k % cols.length]}`;
    a.append(i);
  }
  s.prepend(a);
}
function go(name){
  if (current && hooks[current] && hooks[current].leave) hooks[current].leave();
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active"); 
  screens[name].scrollTop = 0; 
  current = name;
  if (hooks[name] && hooks[name].enter) hooks[name].enter();
  if (name === "pass" || name === "menu" || name === "secret") addAmbient(screens[name]);
  vibrate(20);
}

/* ---------- Cangkang Scene ---------- */
function sceneShell(id, title, desc, hint){
  const s = screens[id]; 
  s.innerHTML = ""; 
  s.classList.add("scene");
  const bg = el("div", "bgl"); 
  const top = el("div", "topbar"); 
  const back = el("button", "pbtn", "◀ MENU"); 
  back.onclick = () => { vibrate(15); go("menu"); };
  const ttl = el("div", "t stitle"); 
  ttl.textContent = title; 
  top.append(back, ttl);
  
  const d = el("div", "pbox sdesc"); 
  d.textContent = desc;
  const stage = el("div", "stage");
  const msg = el("div", "pbox smsg"); 
  const mt = el("div"); 
  mt.textContent = hint; 
  msg.append(mt);
  msg.onclick = () => skipType(mt);
  
  s.append(bg, top, d, stage, msg);
  return { s, bg, stage, mt, back, timers: [], finished: false };
}

function finishScene(S, key, text, colors){
  if (S.finished) return; 
  S.finished = true;
  setTimeout(() => {
    typeText(S.mt, text); 
    jingle([523, 659, 784, 1046, 1318]);
    vibrate([40, 60, 40, 80]);
    burst(innerWidth / 2, innerHeight * 0.4, colors, 75, 9, 0.2, 6);
    if (!state.done[key]) { 
      state.done[key] = true; 
      store.set(state); 
    }
    S.back.textContent = "✓ SELESAI"; 
    S.back.classList.add("glowbtn");
  }, 1000);
}
function clearTimers(S){ 
  S.timers.forEach(clearInterval); 
  S.timers = []; 
}

/* ======================= SCENE: GERBERA ======================= */
function buildGerbera(){
  const c = CONFIG.gerbera, S = sceneShell("gerbera", c.judul, c.deskripsi, c.petunjuk);
  const sun = mk(24, 24, "sun"); drawBigHeart(sun); S.bg.append(sun);
  sun.onclick = () => {
    vibrate(20);
    beep(880, 0.1);
    const r = sun.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["#ff5d8f", "#ff9cc4", "#ffd166"], 30, 6, 0.1);
  };
  
  [[70, 28], [130, 42], [180, 34]].forEach(([top, dur], i) => { 
    const cl = mk(36, 16, "cloud"); drawCloud(cl); 
    cl.style.top = top + "px"; cl.style.animationDuration = dur + "s"; cl.style.animationDelay = -i * 10 + "s"; 
    S.bg.append(cl); 
  });
  
  [["#ff7eb6", "#ffd166", 24, 30, 48], ["#7bdff2", "#fff", 38, 44, 56]].forEach(([a, b, top, dur, w], i) => { 
    const f = el("div", "fly"); const cv = mk(12, 10); drawButterfly(cv, a, b); 
    cv.style.width = w + "px"; f.style.top = (innerHeight * (0.24 + i * 0.12)) + "px"; 
    f.style.animationDuration = dur + "s"; f.style.animationDelay = -i * 8 + "s"; 
    f.onclick = () => {
      vibrate(15);
      beep(1046, 0.08);
      const r = f.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, [a, b, "#fff"], 20, 5, 0.1);
    };
    f.append(cv); S.bg.append(f); 
  });
  
  const bee = el("div", "fly"), bc = mk(14, 10); drawBee(bc); 
  bc.style.width = "42px"; bee.style.top = innerHeight * 0.48 + "px"; bee.style.animationDuration = "20s"; 
  bee.onclick = () => {
    vibrate(20);
    beep(587, 0.12, "sawtooth");
    const r = bee.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["#ffd23f", "#fff"], 22, 5, 0.1);
  };
  bee.append(bc); S.bg.append(bee);

  // dekorasi kamar tidur teddy: bendera hati, jendela bulan, bingkai
  const bunt = el("div", "bunting", `<svg viewBox="0 0 390 70" preserveAspectRatio="none"><path d="M0 8 Q195 58 390 8" fill="none" stroke="#c9856a" stroke-width="2"/>${
    [0.06,0.17,0.28,0.39,0.5,0.61,0.72,0.83,0.94].map((t,i)=>{const x=t*390,y=8+Math.sin(Math.PI*t)*25+ (t>.5?0:0);const col=["#ff8fb1","#ffd166","#c7a4ff","#9fe3c8","#ff8fb1"][i%5];return `<path d="M${x-11} ${y-2} L${x+11} ${y-2} L${x} ${y+24} Z" fill="${col}" stroke="#fff" stroke-width="1.5"/>`}).join("")}</svg>`);
  const win = el("div", "tw", `<div class="tw-in"><i class="tw-moon"></i><b></b><b></b><b></b></div>`);
  S.bg.append(bunt, win);
  const field = el("div", "field"), row = el("div", "grow"), gnd = el("div", "gnd"); 
  field.append(row, gnd); 
  S.stage.append(field);
  
  let bloomed = 0;
  c.bunga.forEach((b, idx) => {
    const w = el("div", "flower"), cv = mk(32, 34), pal = PAL_T[idx % 3]; drawTeddy(cv, 0, pal); 
    w.append(cv); 
    let isOpen = false;
    w.onclick = () => {
      beep(600 + idx * 80, 0.08);
      vibrate(25);
      if (!isOpen) {
        isOpen = true; 
        w.classList.add("open"); 
        bloomed++;
        tween(700, k => drawTeddy(cv, k, pal), () => { 
          const r = cv.getBoundingClientRect(); 
          burst(r.left + r.width / 2, r.top + r.height * 0.3, ["#ff5d8f", "#ff9cc4", "#ffd166", "#c7a4ff"], 35, 6, 0.12); 
        });
        jingle([659, 784, 988]);
      } else {
        const r = cv.getBoundingClientRect(); 
        burst(r.left + r.width / 2, r.top + r.height * 0.3, ["#ff5d8f", "#ff9cc4"], 16, 4, 0.1); 
      }
      const last = bloomed === 3 && isOpen;
      typeText(S.mt, b.judul + "\n" + b.pesan, 26, last ? () => finishScene(S, "gerbera", c.penutup, ["#ff5d8f", "#ffd166", "#fff", "#c7a4ff"]) : null);
    };
    row.append(w);
  });
  
  hooks.gerbera = {
    enter(){ 
      S.timers.push(setInterval(() => { 
        const d = el("div", "pix"); 
        d.style.left = rnd(0, 100) + "%"; 
        d.style.bottom = "0"; 
        d.style.background = ["#fff3a0", "#ffd166", "#fff"][Math.floor(rnd(0, 3))]; 
        S.bg.append(d); 
        setTimeout(() => d.remove(), 6500); 
      }, 480)); 
    },
    leave(){ clearTimers(S); }
  };
}

/* ======================= SCENE: SLYTHERIN ======================= */
function buildSlytherin(){
  const c = CONFIG.slytherin, S = sceneShell("slytherin", c.judul, c.deskripsi, c.petunjuk);
  S.bg.append(el("div", "bgl brick"), el("div", "caustic"));
  
  const win = el("div", "lakewin"), f1 = mk(16, 10), f2 = mk(16, 10, "f2"); 
  drawFish(f1, "#9dffcf"); drawFish(f2, "#c0c9d0"); 
  win.append(f1, f2);
  for (let i = 0; i < 5; i++) { 
    const b = el("i"); b.style.left = rnd(6, 120) + "px"; b.style.animationDelay = (-rnd(0, 5)) + "s"; win.append(b); 
  }
  S.bg.append(win);

  const slyBox = el("div", "slytherin-box");
  S.stage.append(slyBox);

  // 1. Topi Seleksi (Atas)
  let sorted = false, litCount = 0, ft = 0, cc2 = 0, st = 0;
  const hw = el("div", "hatw pulse"), hc = mk(32, 32); 
  drawHat(hc, true); 
  hw.append(el("div", "t hlabel", "▼ KETUK TOPI ▼"), hc);
  hw.onclick = () => {
    vibrate(30);
    if (sorted) { 
      typeText(S.mt, c.topiPesan, 22); beep(300, 0.1); return; 
    }
    sorted = true; 
    hw.classList.remove("pulse"); 
    hw.classList.add("shake", "done"); 
    hw.querySelector(".hlabel").textContent = "SLYTHERIN!"; 
    row.classList.add("ready");
    jingle([196, 247, 294, 392, 523]); 
    const r = hc.getBoundingClientRect(); 
    burst(r.left + r.width / 2, r.top + 20, ["#35e08a", "#c0c9d0", "#9dffcf"], 42, 7, 0.12);
    typeText(S.mt, c.topiPesan, 26);
  };
  slyBox.append(hw);

  // 2. Tiga Lilin Melayang
  const row = el("div", "candles"); 
  slyBox.append(row);
  const items = [];
  
  const cast = (cv) => {
    const r = cv.getBoundingClientRect();
    const wd = mk(24, 24, "wand"); drawWand(wd); 
    wd.style.left = Math.max(4, r.left - 50) + "px"; 
    wd.style.top = (r.top + r.height * 0.3) + "px"; 
    document.body.append(wd); 
    setTimeout(() => wd.remove(), 600);
    
    const sp = el("div", "spell", "LUMOS!"); 
    sp.style.left = Math.max(4, r.left - 10) + "px"; 
    sp.style.top = (r.top - 20) + "px"; 
    document.body.append(sp); 
    setTimeout(() => sp.remove(), 1200);
    
    beep(880, 0.08); 
    setTimeout(() => beep(1175, 0.12), 90);
  };
  
  c.lilin.forEach((l, idx) => {
    const w = el("div", "candle"), cv = mk(12, 32), g = el("div", "cglow"); 
    drawCandle(cv, false, 0); 
    w.append(g, cv);
    const it = { lit: false, cv }; 
    items.push(it);
    w.onclick = () => {
      vibrate(25);
      if (!sorted) { 
        beep(200, 0.2, "sawtooth"); 
        typeText(S.mt, c.topiTunggu, 22); 
        return; 
      }
      if (!it.lit) {
        cast(cv); 
        it.lit = true; 
        litCount++;
        setTimeout(() => {
          w.classList.add("lit"); 
          drawCandle(cv, true, 0); 
          jingle([392, 523, 659]);
          const r = cv.getBoundingClientRect(); 
          burst(r.left + r.width / 2, r.top + 10, ["#35e08a", "#9dffcf", "#c0c9d0"], 28, 5, 0.05);
        }, 320);
      } else beep(330, 0.06);
      
      const last = litCount === 3 && it.lit;
      typeText(S.mt, l.judul + "\n" + l.pesan, 26, last ? () => finishScene(S, "slytherin", c.penutup, ["#35e08a", "#c0c9d0", "#9dffcf", "#fff"]) : null);
    };
    row.append(w);
  });

  // 3. Rak Ramuan & Kuali Ajaib
  const shelf = el("div", "shelf"), potions = el("div"); 
  potions.style.cssText = "display:flex;gap:10px;align-items:flex-end;";
  const pot = col => { 
    const cv = mk(12, 16), q = P(cv); 
    q.r(4, 0, 4, 3, "#8b5a2b"); q.r(3, 3, 6, 2, "#c0c9d0"); 
    q.e(6, 11, 5, 4, C.k); q.e(6, 11, 4, 3, col); q.r(3, 10, 2, 2, "#fff8"); 
    cv.style.width = "36px"; 
    cv.onclick = () => {
      vibrate(15);
      beep(700, 0.08);
      const r = cv.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + 10, [col, "#fff"], 18, 5, 0.1);
    };
    return cv; 
  };
  potions.append(pot("#35e08a"), pot("#c7a4ff"));
  const cc = mk(32, 32, "cauld"); drawCauldron(cc, 0);
  cc.onclick = () => {
    vibrate([20, 20]);
    beep(450, 0.1, "sine");
    const r = cc.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 10, ["#35e08a", "#9dffcf", "#c7a4ff", "#ffd166"], 26, 6, 0.08);
  };
  shelf.append(potions, cc); 
  slyBox.append(shelf);

  // 4. Ular Hijau Melata
  const lane = el("div", "lane"), sn = mk(96, 24, "snake"); 
  drawSnake(sn, 0); 
  lane.append(sn); 
  slyBox.append(lane);
  
  sn.onclick = () => { 
    vibrate(20);
    sn.classList.add("hiss"); 
    setTimeout(() => sn.classList.remove("hiss"), 250); 
    beep(180, 0.35, "sawtooth", 0.03); 
    const r = sn.getBoundingClientRect(); 
    burst(r.left + 30, r.top + 16, ["#35e08a", "#1f7a4d"], 20, 4, 0.1); 
    S.mt.textContent = "Sssssssss... Salam dari asrama ular!"; 
  };

  hooks.slytherin = {
    enter(){
      S.timers.push(setInterval(() => { st++; drawSnake(sn, st); }, 90));
      S.timers.push(setInterval(() => { ft++; items.forEach(i => i.lit && drawCandle(i.cv, true, ft)); }, 150));
      S.timers.push(setInterval(() => { cc2++; drawCauldron(cc, cc2); }, 130));
      S.timers.push(setInterval(() => { 
        const d = el("div", "pix"); 
        d.style.left = rnd(0, 100) + "%"; 
        d.style.bottom = "0"; 
        d.style.width = d.style.height = "4px"; 
        d.style.background = ["#6dffb0", "#c0c9d0"][Math.floor(rnd(0, 2))]; 
        S.bg.append(d); 
        setTimeout(() => d.remove(), 6000); 
      }, 450));
    },
    leave(){ clearTimers(S); }
  };
}

/* ======================= SCENE: KUCING ======================= */
function buildCat(){
  const c = CONFIG.kucing, S = sceneShell("kucing", c.judul, c.deskripsi, c.petunjuk);
  
  const small = mk(24, 24); drawPaw(small, "#ffc9dd", "#ffc9dd");
  const tile = mk(64, 64); 
  tile.getContext("2d").drawImage(small, 4, 4); 
  tile.getContext("2d").drawImage(small, 36, 36);
  S.bg.style.backgroundImage = `url(${tile.toDataURL()})`; 
  S.bg.style.backgroundSize = "160px 160px"; 
  S.bg.style.imageRendering = "pixelated";
  
  const stampUrl = (() => { const s2 = mk(24, 24); drawPaw(s2, "#ff8fb4", "#ff8fb4"); return s2.toDataURL(); })();

  const stage = el("div", "catstage"), hang = el("div", "hang"), frame = el("div", "pframe");
  const placeholder = () => { const cv = mk(48, 48, "pimg"); drawCat(cv, 0); return cv; };
  if (c.foto) { 
    const img = new Image(); 
    img.className = "pimg"; img.alt = ""; 
    img.onerror = () => img.replaceWith(placeholder()); 
    img.src = c.foto; 
    frame.append(img); 
  } else frame.append(placeholder());
  
  const cap = el("div", "pcap"); 
  cap.textContent = c.namaKucing; 
  frame.append(cap); 
  hang.append(frame);
  
  hang.onclick = () => {
    vibrate(15);
    beep(880, 0.08);
    const r = hang.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["#ff6fa5", "#ffd166", "#fff"], 20, 5, 0.1);
  };
  
  const arm = mk(44, 20, "catarm"); drawArm(arm); 
  stage.append(hang, arm); 
  S.stage.append(stage);

  const row = el("div", "catrow"), sit = mk(48, 48, "sitcat"); 
  drawCat(sit, 0);
  sit.onclick = () => {
    vibrate(20);
    beep(750, 0.1);
    const r = sit.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 20, ["#ff8fb4", "#ffd166", "#fff"], 20, 5, 0.1);
    const m = el("div", "meow", "purrr~ ❤️"); 
    m.style.left = (r.left + 10) + "px"; 
    m.style.top = (r.top - 10) + "px"; 
    document.body.append(m); 
    setTimeout(() => m.remove(), 1100);
  };

  const bw = el("div", "boopwrap"), boop = el("button", "boop"), bc = mk(24, 24); 
  drawPaw(bc, "#ff8fb4", "#ffc2d8"); 
  boop.append(bc);
  const lbl = el("div", "t boopl", "BOOP! 🐾"); 
  bw.append(boop, lbl); 
  row.append(sit, bw); 
  S.stage.append(row);

  let n = 0, ct = 0;
  boop.onclick = () => {
    n++; 
    vibrate([25, 15]);
    boop.classList.remove("press"); 
    void boop.offsetWidth; 
    boop.classList.add("press"); 
    beep(640 + n * 60, 0.1);
    
    const r = boop.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["#ff8fb4", "#ffc2d8", "#fff"], 28, 6, 0.15);
    
    const m = el("div", "meow", "meow~ ❤️"); 
    m.style.left = (r.left + rnd(0, 40)) + "px"; 
    m.style.top = (r.top - 12) + "px"; 
    document.body.append(m); 
    setTimeout(() => m.remove(), 1100);
    
    const st = el("div", "stamp"); 
    st.style.backgroundImage = `url(${stampUrl})`; 
    st.style.backgroundSize = "100% 100%"; 
    st.style.left = rnd(0, innerWidth - 60) + "px"; 
    st.style.top = rnd(50, innerHeight - 80) + "px"; 
    S.bg.append(st); 
    setTimeout(() => st.remove(), 2800);
    
    lbl.textContent = n < 3 ? "BOOP " + n + "/3" : "BOOP! ❤️";
    if (n <= 3) { 
      const b = c.boop[n - 1]; 
      typeText(S.mt, b.judul + "\n" + b.pesan, 26, n === 3 ? () => finishScene(S, "kucing", c.penutup, ["#ff8fb4", "#ffc2d8", "#fff", "#ffd166"]) : null); 
    } else {
      S.mt.textContent = ["Meong! Senang sekali dielus!", "Purrrr... Nyaman banget!", "Nyahh! Sayang kamu selalu~", "Prrrr... Meong ikut bahagia!"][n % 4];
    }
  };
  
  hooks.kucing = { 
    enter(){ S.timers.push(setInterval(() => { ct++; drawCat(sit, ct); }, 120)); }, 
    leave(){ clearTimers(S); } 
  };
}

/* ======================= SCENE: RAHASIA ======================= */
function buildSecret(){
  const c = CONFIG.rahasia, s = screens.secret, timers = [];
  s.innerHTML = "";
  
  const stars = el("div", "bgl stars"); 
  s.append(stars);
  
  const top = el("div", "topbar"), back = el("button", "pbtn", "◀ MENU"); 
  back.onclick = () => { vibrate(15); go("menu"); };
  top.append(back);
  
  const secHead = el("div", "secret-head");
  const ttl = el("div", "t rtitle"); ttl.textContent = fillName(c.judul);
  const hint = el("div", "rhint"); hint.textContent = c.petunjuk;
  secHead.append(ttl, hint);

  const n = c.foto.length;
  const stage = el("div", "pstage");
  const sw = Math.min(420, innerWidth - 28);
  const gap = 12;
  const pw = Math.floor((sw - gap) / 2);
  const rowH = Math.max(160, Math.floor((innerHeight - 240) / 2));
  stage.style.width = sw + "px"; 
  stage.style.height = (2 * rowH + 10) + "px";

  c.foto.forEach((f, i) => {
    const p = el("div", "polaroid");
    const col = i % 2;
    const row = Math.floor(i / 2);
    const left = col ? (sw - pw) : 0;
    const top = row * rowH + 6;
    
    p.style.width = pw + "px"; 
    p.style.left = left + "px"; 
    p.style.top = top + "px";
    p.style.setProperty("--r", rnd(-3.5, 3.5).toFixed(1) + "deg"); 
    p.style.transitionDelay = (600 + i * 350) + "ms";
    
    const mkPh = () => { 
      const cv = mk(16, 16, "pimg"), q = P(cv); 
      q.r(0, 0, 16, 16, "#c7a4ff"); 
      q.e(5, 5, 3, 3, "#ff5d8f"); q.e(10, 5, 3, 3, "#ff5d8f"); 
      q.t(2, 7, 13, 7, 7.5, 14, "#ff5d8f"); 
      return cv; 
    };
    if (f.src) { 
      const img = new Image(); 
      img.className = "pimg"; img.alt = ""; 
      img.onerror = () => img.replaceWith(mkPh()); 
      img.src = f.src; 
      p.append(img); 
    } else p.append(mkPh());
    
    const cap = el("div", "pcap"); 
    cap.textContent = f.cap; 
    p.append(cap);
    
    p.onclick = () => {
      beep(520, 0.06);
      vibrate(20);
      if (p.classList.contains("front")) { 
        p.classList.remove("front"); 
        stage.classList.remove("zoom"); 
        setTimeout(() => { if (!stage.classList.contains("zoom")) stage.style.zIndex = ""; }, 400); 
        return; 
      }
      stage.querySelectorAll(".front").forEach(x => x.classList.remove("front"));
      const sr = stage.getBoundingClientRect(), ph = p.offsetHeight;
      const k = Math.min((innerWidth - 32) / pw, (innerHeight * 0.72) / ph);
      p.style.setProperty("--k", k.toFixed(3));
      p.style.setProperty("--dx", Math.round(innerWidth / 2 - sr.left - (left + pw / 2)) + "px");
      p.style.setProperty("--dy", Math.round(innerHeight * 0.46 - sr.top - (top + ph / 2)) + "px");
      stage.style.zIndex = 70; 
      stage.classList.add("zoom"); 
      p.classList.add("front");
    };
    stage.append(p); 
    setTimeout(() => p.classList.add("drop"), 60);
    setTimeout(() => { p.style.transitionDelay = "0ms"; }, 600 + i * 350 + 900);
  });

  const env = el("button", "envbtn"), ec = mk(32, 24); 
  drawEnvelope(ec); 
  env.append(ec, el("div", "t", "BUKA SURAT RAHASIA ✉️")); 
  env.onclick = () => openLetter();
  setTimeout(() => { 
    env.style.display = "inline-flex"; 
    beep(880, 0.12); 
    vibrate([30, 40]);
  }, 600 + n * 350 + 700);

  const cl = el("div", "curt l"), cr = el("div", "curt r"); 
  s.append(top, secHead, stage, env, cl, cr);
  
  setTimeout(() => { 
    cl.classList.add("open"); 
    cr.classList.add("open"); 
    jingle([392, 523, 659, 784, 1046]); 
    rain(["#ffd166", "#ff9cc4", "#7bdff2", "#fff", "#c7a4ff"], 110); 
  }, 350);
  setTimeout(() => { cl.remove(); cr.remove(); }, 2000);

  timers.push(setInterval(() => {
    burst(rnd(50, innerWidth - 50), rnd(60, innerHeight * 0.4), [["#ffd166", "#ff9cc4"], ["#7bdff2", "#fff"], ["#b8f2a8", "#ffd166"]][Math.floor(rnd(0, 3))], 30, 7, 0.12, 6);
  }, 1600));

  hooks.secret = { 
    leave(){ timers.forEach(clearInterval); }, 
    enter(){} 
  };
  hooks.secret.timers = timers;
}

function openLetter(){
  const c = CONFIG.rahasia, L = $("#letter"), paper = $("#paper");
  vibrate(30);
  $("#lTitle").textContent = fillName(c.judulSurat); 
  $("#lSign").textContent = ""; 
  L.classList.add("show");
  paper.style.animation = "none"; 
  void paper.offsetWidth; 
  paper.style.animation = "";
  
  jingle([523, 659, 784]); 
  burst(innerWidth / 2, innerHeight * 0.4, ["#ffd166", "#ff9cc4", "#fff"], 55, 8, 0.15);
  
  setTimeout(() => {
    typeText($("#lText"), fillName(c.surat), 32, () => { 
      $("#lSign").textContent = fillName(c.tandaTangan); 
      rain(["#ff5d8f", "#ffd166", "#fff", "#7bdff2"], 80); 
      jingle([784, 988, 1175, 1568]); 
      vibrate([40, 50, 60]);
    });
  }, 750);
}
$("#paper").addEventListener("click", e => { 
  if (e.target.id !== "lClose") skipType($("#lText")); 
});
$("#lClose").onclick = () => { 
  vibrate(15);
  $("#letter").classList.remove("show"); 
  clearInterval($("#lText")._t); 
};

/* ======================= MENU ======================= */
const META = [
  { k: "gerbera",   cls: "c-g", w: 32, h: 34, draw: cv => drawTeddy(cv, 1, PAL_T[0]) },
  { k: "slytherin", cls: "c-s", w: 32, h: 32, img: true },
  { k: "kucing",    cls: "c-k", w: 24, h: 24, draw: cv => drawPaw(cv, "#ffb3cf", "#ffe0ec") }
];

function buildMenu(){
  $("#menuTitle").textContent = CONFIG.menu.judul; 
  $("#menuSub").textContent = CONFIG.menu.sub;
  const cards = $("#cards"); 
  cards.innerHTML = "";
  
  META.forEach(m => {
    const cfg = CONFIG[m.k], b = el("button", "pbox card " + m.cls);
    const cv = m.img ? crestImg() : mk(m.w, m.h); 
    if (!m.img) m.draw(cv);
    
    const tx = el("div", "card-content");
    const h = el("div", "t ch", `<span>${cfg.judul}</span><span class="c-arrow">▶</span>`);
    const d = el("div", "cd", cfg.ringkas);
    const st = el("div", "cst");
    
    tx.append(h, d, st); 
    b.append(cv, tx); 
    b.onclick = () => { 
      beep(660, 0.08); 
      vibrate(20);
      go(m.k); 
    }; 
    cards.append(b); 
    m.btn = b;
    m.st = st;
  });
  
  $("#chestwrap").onclick = () => {
    vibrate(25);
    if (!state.unlocked) { 
      const w = $("#chestwrap"); 
      w.classList.remove("shake"); 
      void w.offsetWidth; 
      w.classList.add("shake"); 
      beep(120, 0.25, "sawtooth"); 
      $("#chestLbl").textContent = "BUKA 3 KADO DULU YA!"; 
      setTimeout(renderMenu, 1400); 
    } else { 
      jingle([523, 659, 784]); 
      go("secret"); 
      buildSecret(); 
    }
  };
}

function renderMenu(){
  const doneN = Object.values(state.done).filter(Boolean).length;
  META.forEach(m => {
    const isDone = state.done[m.k];
    m.st.textContent = isDone ? "✓ SUDAH SELESAI" : "BELUM DIBUKA";
    if (isDone) m.btn.classList.add("done-card");
    else m.btn.classList.remove("done-card");
  });
  
  const chest = $("#chest"), w = $("#chestwrap"), lbl = $("#chestLbl");
  if (doneN === 3 && !state.unlocked) {
    drawChest(chest, false); 
    lbl.textContent = "MEMBUKA RAHASIA...";
    setTimeout(() => {
      w.classList.add("shake"); 
      beep(100, 0.5, "sawtooth", 0.05);
      vibrate([40, 80, 120]);
      setTimeout(() => { 
        $("#flash").classList.add("go"); 
        drawChest(chest, true); 
        state.unlocked = true; 
        store.set(state); 
        jingle([523, 659, 784, 1046, 1318]); 
        burst(innerWidth / 2, innerHeight * 0.7, ["#ffd166", "#fff", "#ff9cc4"], 85, 10, 0.2); 
        renderMenu(); 
        setTimeout(() => $("#flash").classList.remove("go"), 1000); 
      }, 900);
    }, 500);
    return;
  }
  
  w.classList.remove("shake");
  if (state.unlocked) { 
    drawChest(chest, true); 
    lbl.textContent = "KETUK PETI RAHASIA ✨"; 
    w.classList.add("ready"); 
  } else { 
    drawChest(chest, false); 
    lbl.textContent = "RAHASIA (" + doneN + "/3)"; 
    w.classList.remove("ready"); 
  }
}
hooks.menu = { enter: renderMenu };

/* ======================= SANDI ======================= */
function buildPass(){
  drawGiftBody($("#gBody")); 
  drawGiftLid($("#gLid")); 
  drawLock($("#gLock"));
  
  $("#passTitle").textContent = "KADO UNTUK " + CONFIG.nama.toUpperCase();
  $("#passHint").textContent = CONFIG.petunjuk;
  
  const target = CONFIG.kunciSampai ? new Date(CONFIG.kunciSampai).getTime() : 0;
  const preview = location.search.includes("preview");
  const lockedNow = () => target && Date.now() < target && !preview;
  const tickLock = () => { 
    if (!lockedNow()) return; 
    const d = target - Date.now(), t = Math.floor(d / 1000); 
    $("#passErr").textContent = `Belum waktunya… ${Math.floor(t / 86400)}h ${Math.floor(t % 86400 / 3600)}j ${Math.floor(t % 3600 / 60)}m ${t % 60}d lagi`; 
  };
  if (lockedNow()) { tickLock(); setInterval(tickLock, 1000); }

  const tryOpen = () => {
    if (lockedNow()) { 
      beep(120, 0.25, "sawtooth"); 
      vibrate(40);
      return; 
    }
    const v = $("#passIn").value.trim().toLowerCase();
    if (v === String(CONFIG.sandi).toLowerCase()) {
      vibrate([50, 50, 100]);
      $("#passErr").textContent = ""; 
      const gw = $("#giftwrap"); 
      gw.classList.add("open"); 
      jingle([523, 659, 784, 1046, 1318]);
      burst(innerWidth / 2, innerHeight * 0.4, ["#ffd166", "#ff9cc4", "#7bdff2", "#fff"], 80, 10, 0.2); 
      rain(["#ffd166", "#ff9cc4", "#7bdff2", "#fff"], 60);
      
      startMusic();
      state.passed = true; 
      store.set(state); 
      setTimeout(() => go("menu"), 1600);
    } else {
      vibrate([40, 40]);
      const gw = $("#giftwrap"); 
      gw.classList.remove("shake"); 
      void gw.offsetWidth; 
      gw.classList.add("shake"); 
      beep(110, 0.3, "sawtooth", 0.05); 
      $("#passErr").textContent = "Sandi salah, coba lagi ya ✨";
    }
  };

  $("#passBtn").onclick = tryOpen; 
  $("#passIn").addEventListener("keydown", e => { if (e.key === "Enter") tryOpen(); });
}

/* ======================= MULAI APLIKASI ======================= */
buildPass(); 
buildMenu(); 
buildGerbera(); 
buildSlytherin(); 
buildCat();

go("pass"); // Setiap kunjungan selalu dimulai dari halaman kado
