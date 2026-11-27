/* ===== Data ===== */
const SOURCES = {
  onesearch: {
    hint: "Menelusuri koleksi perpustakaan, museum, dan arsip se-Indonesia lewat Indonesia OneSearch.",
    url: q => "https://onesearch.id/Search/Results?lookfor=" + q + "&type=AllFields"
  },
  opac: {
    hint: "Katalog koleksi fisik dan digital Perpustakaan UT. Ketik kata kunci di halaman OPAC.",
    url: () => "https://opac.ut.ac.id"
  },
  repo: {
    hint: "Tesis, disertasi, artikel, dan prosiding civitas akademika UT.",
    url: q => "https://repository.ut.ac.id/cgi/search/simple?q=" + q
  },
  karil: {
    hint: "Tugas akhir dan karya tulis mahasiswa UT.",
    url: () => "https://student-repository.ut.ac.id/"
  },
  rbv: {
    hint: "Buku Materi Pokok digital. Perlu masuk dengan SSO Microsoft 365 atau UT-Online.",
    url: () => "https://pustaka.ut.ac.id/lib/ruang-baca-virtual/"
  },
  pjj: {
    hint: "Buku dan e-book seputar pendidikan jarak jauh.",
    url: () => "https://pustaka.ut.ac.id/lib/pjj-corner/"
  }
};

const NEWS = [
  { tag: "Kerja sama", date: "9 November 2026",
    title: "Disaksikan 1.978 wisudawan UT Wilayah 3, UT dan DPKD Belitung teken kerja sama penguatan literasi dan kearsipan",
    desc: "Prosesi wisuda UT Wilayah 3 di Tangerang Selatan menjadi saksi kolaborasi antara UT dan DPKD Belitung.",
    url: "https://pustaka.ut.ac.id/lib/berita/disaksikan-1-978-wisudawan-ut-wilayah-3-tahun-2026-ut-dan-dpkd-belitung-teken-kerja-sama-penguatan-literasi-dan-kearsipan/" },
  { tag: "Kegiatan", date: "5 November 2026",
    title: "250 peserta ikuti bimtek pengelolaan kearsipan dan perpustakaan desa dan sekolah di HSS",
    url: "https://pustaka.ut.ac.id/lib/berita/250-peserta-ikuti-bimtek-pengelolaan-kearsipan-dan-perpustakaan-pemerintah-desa-dan-perpustakaan-sekolah-di-hss/" },
  { tag: "Kerja sama", date: "4 November 2026",
    title: "Menanti gebrakan kolaborasi PPK UT dan Darpusda Kota Banjarbaru",
    url: "https://pustaka.ut.ac.id/lib/berita/menanti-gebrakan-kolaborasi-ppk-ut-dan-darpusda-kota-banjarbaru/" },
  { tag: "Prestasi", date: "29 Oktober 2026",
    title: "Perpustakaan UT raih predikat terbaik 1 kategori Best Digital Library Innovation",
    url: "https://pustaka.ut.ac.id/lib/berita/perpustakaan-ut-raih-predikat-terbaik-ke-1-katagori-best-digital-library-innovation/" },
  { tag: "Kegiatan", date: "7 Oktober 2026",
    title: "PPK bertekad raih akreditasi A pada 2027 bersama Direktur Standarisasi dan Akreditasi Perpusnas",
    url: "https://pustaka.ut.ac.id/lib/berita/hadirkan-direktur-standarisasi-dan-akreditasi-perpusnas-ppk-tekad-tingkatkan-raih-akreditasi-a-di-tahun-2027/" }
];

const VIDEOS = [
  { id: "xz8il9BDPAI", title: "Buku Kepala Perpustakaan Nasional RI menginspirasi mahasiswa UT" },
  { id: "O-bqAFCa3-8", title: "E-Resources Perpustakaan Digital Universitas Terbuka" },
  { id: "m-rRuFpkEK0", title: "Jelajah Perpustakaan Universitas Terbuka" }
];

const FAQ = [
  { c: "Kunjungan", q: "Bagaimana cara mengunjungi Perpustakaan UT?",
    a: "Perpustakaan berada di Jl. Cabe Raya, Pondok Cabe, Pamulang, Tangerang Selatan. Panduan lengkap kunjungan ada di halaman Panduan." },
  { c: "Kunjungan", q: "Kapan jam layanan Perpustakaan UT?",
    a: "Sirkulasi buka Senin–Kamis 08.30–16.30 (istirahat 11.30–13.30). Streaming digital tersedia Senin–Minggu 08.00–16.30." },
  { c: "Pencarian", q: "Bagaimana cara mencari koleksi?",
    a: "Gunakan kotak pencarian di beranda. Pilih OPAC untuk koleksi UT, atau Semua untuk menelusuri lewat Indonesia OneSearch." },
  { c: "Pencarian", q: "Bagaimana cara mengusulkan koleksi baru?",
    a: "Isi formulir usulan koleksi di bagian Ajukan permohonan layanan." },
  { c: "Digital", q: "Apa itu Ruang Baca Virtual (RBV)?",
    a: "RBV menyediakan fulltext Buku Materi Pokok digital untuk semua program studi UT. Masuk dengan SSO Microsoft 365 atau UT-Online." },
  { c: "Digital", q: "Bagaimana cara memakai e-resources?",
    a: "Masuk lewat MyAccess, lalu pilih platform seperti ScienceDirect, Scopus, Wiley, ProQuest, atau JSTOR. Jika akses belum aktif, isi formulir akses e-resources." },
  { c: "Akun", q: "Bagaimana jika lupa password email ecampus?",
    a: "Hubungi Hallo-UT di 1500024 atau chat WhatsApp Perpustakaan UT agar dibantu pemulihan akun." }
];

/* ===== Util ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ===== Navigasi ===== */
const menu = $("#menu"), menuBtn = $(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
$$(".dd > button").forEach(btn => btn.addEventListener("click", e => {
  const dd = btn.parentElement, open = !dd.classList.contains("open");
  $$(".dd.open").forEach(d => d.classList.remove("open"));
  dd.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
  e.stopPropagation();
}));
document.addEventListener("click", () => $$(".dd.open").forEach(d => d.classList.remove("open")));
document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".dd.open").forEach(d => d.classList.remove("open")); });

/* ===== Pencarian ===== */
let source = "onesearch";
const form = $("#searchForm"), input = $("#q"), hint = $("#srcHint"), recentEl = $("#recent");

$$(".tabs button").forEach(tab => tab.addEventListener("click", () => {
  source = tab.dataset.src;
  $$(".tabs button").forEach(b => b.setAttribute("aria-selected", b === tab));
  hint.textContent = SOURCES[source].hint;
  input.focus();
}));

const loadRecent = () => { try { return JSON.parse(localStorage.getItem("ut-recent")) || []; } catch { return []; } };
const saveRecent = term => {
  try {
    const list = [term, ...loadRecent().filter(t => t !== term)].slice(0, 5);
    localStorage.setItem("ut-recent", JSON.stringify(list));
  } catch {}
};
function renderRecent() {
  const list = loadRecent();
  recentEl.hidden = !list.length;
  recentEl.innerHTML = list.length
    ? "Pencarian terakhir: " + list.map(t => `<button type="button">${esc(t)}</button>`).join("")
    : "";
}
recentEl.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") { input.value = e.target.textContent; input.focus(); }
});
form.addEventListener("submit", e => {
  e.preventDefault();
  const term = input.value.trim();
  if (!term) return;
  saveRecent(term);
  renderRecent();
  window.open(SOURCES[source].url(encodeURIComponent(term)), "_blank", "noopener");
});
renderRecent();

/* ===== Berita ===== */
(function () {
  const [first, ...rest] = NEWS;
  $("#newsList").innerHTML = `
    <article class="news-feature">
      <a href="${first.url}">
        <p class="meta"><span class="tag">${esc(first.tag)}</span>${esc(first.date)}</p>
        <h3>${esc(first.title)}</h3>
        <p>${esc(first.desc)}</p>
      </a>
    </article>
    <ul class="news-list">${rest.map(n => `
      <li><a href="${n.url}">
        <p class="meta"><span class="tag">${esc(n.tag)}</span>${esc(n.date)}</p>
        <span class="nt">${esc(n.title)}</span>
      </a></li>`).join("")}
    </ul>`;
})();

/* ===== Video ===== */
$("#videoList").innerHTML = VIDEOS.map(v => `
  <a class="vid" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">
    <div class="thumb"><img loading="lazy" src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt=""></div>
    <h3>${esc(v.title)}</h3>
  </a>`).join("");

/* ===== FAQ ===== */
(function () {
  const cats = ["Semua", ...new Set(FAQ.map(f => f.c))];
  const box = $("#faqList");
  box.innerHTML = `<div class="faq-filter">${cats.map((c, i) =>
    `<button type="button" aria-pressed="${i === 0}" data-c="${c}">${c}</button>`).join("")}</div>
    <div id="faqItems"></div>`;
  const items = $("#faqItems");
  const draw = c => items.innerHTML = FAQ.filter(f => c === "Semua" || f.c === c)
    .map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  draw("Semua");
  $(".faq-filter", box).addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$(".faq-filter button", box).forEach(x => x.setAttribute("aria-pressed", x === b));
    draw(b.dataset.c);
  });
})();

/* ===== Angka (hitung naik saat terlihat) ===== */
(function () {
  const nums = $$("[data-count]");
  const run = el => {
    const target = +el.dataset.count;
    if (!target || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = target.toLocaleString("id-ID"); return; }
    const t0 = performance.now(), dur = 1200;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("id-ID");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .5 });
  nums.forEach(n => io.observe(n));
})();
