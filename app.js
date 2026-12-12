const pageConfig = {
  overview: { title: "Dashboard Utama", description: "Ringkasan kondisi utility, konsumsi sumber daya, dan kepatuhan parameter." },
  performance: { title: "Utility Performance", description: "Ringkasan performa seluruh sistem utility." },
  compressor: { title: "Compressor Monitoring", description: "Monitoring kondisi dan parameter operasional compressor." },
  n2: { title: "N2 Generator Monitoring", description: "Monitoring purity, pressure, flow, dan kondisi nitrogen generator." },
  boiler: { title: "Boiler Monitoring", description: "Monitoring steam, feed water, temperatur, dan parameter operasi boiler." },
  wtp: { title: "WTP Monitoring", description: "Monitoring proses water treatment dan kondisi unit WTP." },
  lvmdp: { title: "LVMDP Monitoring", description: "Monitoring parameter kelistrikan dan distribusi daya." },
  energy: { title: "Energy Monitoring", description: "Monitoring konsumsi energi dan pembacaan meter listrik." },
  gas: { title: "Gas Monitoring", description: "Monitoring konsumsi dan pembacaan meter gas." },
  water: { title: "Water Monitoring", description: "Monitoring pemakaian air dan pembacaan meter sumur." },
  cleanliness: { title: "Area Cleanliness", description: "Monitoring hasil inspeksi kebersihan area utility." },
  maintenance: { title: "Maintenance Monitoring", description: "Monitoring aktivitas dan histori maintenance utility." },
  compliance: { title: "Parameter Compliance", description: "Evaluasi data aktual terhadap batas parameter yang telah divalidasi." },
  import: { title: "Import Data", description: "Upload data monitoring melalui template Excel yang tervalidasi." },
  explorer: { title: "Data Explorer", description: "Pencarian, filter, dan pemeriksaan data monitoring." },
  export: { title: "Export Data", description: "Ekspor data monitoring sesuai modul dan periode yang dipilih." },
  history: { title: "Import History", description: "Riwayat proses import, hasil validasi, dan status penyimpanan data." },
  master: { title: "Master Data", description: "Pengelolaan master aset, PIC, meter, dan batas parameter." },
  settings: { title: "Application Settings", description: "Pengaturan aplikasi dan preferensi pengguna." }
};

const pageView = document.getElementById("pageView");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");
const breadcrumbCurrent = document.getElementById("breadcrumbCurrent");
const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("sidebarBackdrop");

function renderPage(pageKey) {
  const config = pageConfig[pageKey] || pageConfig.overview;
  pageTitle.textContent = config.title;
  pageDescription.textContent = config.description;
  breadcrumbCurrent.textContent = config.title;

  document.querySelectorAll(".nav-link").forEach((button) => {
    const active = button.dataset.page === pageKey;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if (pageKey === "overview") {
    window.location.hash = "";
    window.location.reload();
    return;
  }

  pageView.innerHTML = `
    <section class="panel placeholder-panel">
      <div>
        <div class="empty-chart-icon">◈</div>
        <strong>${config.title}</strong>
        <p>Kerangka halaman berhasil dibuat. Pada tahap berikutnya, halaman ini akan dihubungkan ke tabel Supabase yang sesuai, dilengkapi filter, tabel data, grafik, serta fitur import/export jika relevan.</p>
      </div>
    </section>
    <div class="notice">
      <span class="notice-icon">i</span>
      <div><strong>UI scaffold</strong><p>Belum ada data operasional yang ditampilkan. Integrasi database akan dilakukan setelah seluruh kerangka navigasi dan layout diuji.</p></div>
    </div>`;
  sidebar.classList.remove("open");
  backdrop.classList.remove("show");
}

document.querySelectorAll(".nav-link").forEach((button) => {
  button.addEventListener("click", () => renderPage(button.dataset.page));
});

document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
  backdrop.classList.toggle("show");
});
backdrop.addEventListener("click", () => {
  sidebar.classList.remove("open");
  backdrop.classList.remove("show");
});

const now = new Date();
document.getElementById("todayLabel").textContent = new Intl.DateTimeFormat("id-ID", {
  weekday: "long", day: "2-digit", month: "long", year: "numeric"
}).format(now);
