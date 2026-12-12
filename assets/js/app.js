
const pages = {
  overview: ["Dashboard Utama", "Ringkasan kondisi utility, konsumsi sumber daya, dan kepatuhan parameter."],
  performance: ["Utility Performance", "Ringkasan performa seluruh sistem utility."],
  compressor: ["Compressor Monitoring", "Monitoring kondisi dan parameter operasional compressor."],
  n2: ["N2 Generator Monitoring", "Monitoring purity, pressure, flow, dan kondisi nitrogen generator."],
  boiler: ["Boiler Monitoring", "Monitoring steam, feed water, temperatur, dan parameter operasi boiler."],
  wtp: ["WTP Monitoring", "Monitoring proses water treatment dan kondisi unit WTP."],
  lvmdp: ["LVMDP Monitoring", "Monitoring parameter kelistrikan dan distribusi daya."],
  energy: ["Energy Monitoring", "Monitoring konsumsi energi dan pembacaan meter listrik."],
  gas: ["Gas Monitoring", "Monitoring konsumsi dan pembacaan meter gas."],
  water: ["Water Monitoring", "Monitoring pemakaian air dan pembacaan meter sumur."],
  cleanliness: ["Area Cleanliness", "Monitoring hasil inspeksi kebersihan area utility."],
  maintenance: ["Maintenance Monitoring", "Monitoring aktivitas dan histori maintenance utility."],
  compliance: ["Parameter Compliance", "Evaluasi data aktual terhadap batas parameter yang telah diverifikasi."],
  import: ["Import Data", "Upload data monitoring melalui template Excel yang tervalidasi."],
  explorer: ["Data Explorer", "Pencarian, filter, dan pemeriksaan data monitoring."],
  export: ["Export Data", "Ekspor data monitoring sesuai modul dan periode yang dipilih."],
  history: ["Import History", "Riwayat proses import, hasil validasi, dan status penyimpanan data."],
  master: ["Master Data", "Pengelolaan master aset, PIC, meter, dan batas parameter."],
  settings: ["Application Settings", "Pengaturan aplikasi dan preferensi pengguna."]
};

// -----------------------------------------------------------------------------
// DOM ELEMENTS
// -----------------------------------------------------------------------------

const sidebar = document.getElementById("sidebar");
const backdrop = document.getElementById("sidebarBackdrop");
const menuButton = document.getElementById("menuToggle");
const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");
const pageView = document.getElementById("pageView");
const statusElement = document.getElementById("databaseStatus");

const overviewMarkup = pageView.innerHTML;

// -----------------------------------------------------------------------------
// SIDEBAR
// -----------------------------------------------------------------------------

function setSidebar(open) {
  sidebar.classList.toggle("open", open);
  backdrop.classList.toggle("show", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", () => {
  setSidebar(!sidebar.classList.contains("open"));
});

backdrop.addEventListener("click", () => setSidebar(false));

// -----------------------------------------------------------------------------
// DATE FILTER
// -----------------------------------------------------------------------------

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const today = new Date();

document.getElementById("todayLabel").textContent =
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(today);

const from = document.getElementById("dateFrom");
const to = document.getElementById("dateTo");

const defaultStart = new Date(today);
defaultStart.setDate(defaultStart.getDate() - 29);

from.value = localDateString(defaultStart);
to.value = localDateString(today);

document.getElementById("todayButton").addEventListener("click", () => {
  const value = localDateString(new Date());
  from.value = value;
  to.value = value;
});

// -----------------------------------------------------------------------------
// SUPABASE INITIALIZATION
// -----------------------------------------------------------------------------

let supabaseClient = null;
let activeAssetData = [];
let masterDataLoaded = false;
let masterDataLoading = false;

function setDatabaseStatus(state, message) {
  if (!statusElement) return;

  statusElement.dataset.state = state;
  statusElement.textContent = message;
}

function initializeSupabase() {
  const config = window.UTILITY_SUPABASE_CONFIG || {};

  const isConfigured =
    typeof config.url === "string" &&
    /^https:\/\/[a-zA-Z0-9-]+\.supabase\.co$/.test(config.url) &&
    typeof config.anonKey === "string" &&
    config.anonKey.length > 20 &&
    !config.anonKey.includes("YOUR_SUPABASE");

  if (!isConfigured) {
    setDatabaseStatus("pending", "Konfigurasi Supabase belum diisi");
    return;
  }

  if (
    !window.supabase ||
    typeof window.supabase.createClient !== "function"
  ) {
    setDatabaseStatus("error", "Supabase SDK gagal dimuat");
    console.error("[Supabase] SDK tidak tersedia.");
    return;
  }

  supabaseClient = window.supabase.createClient(
    config.url,
    config.anonKey
  );

  window.utilitySupabase = supabaseClient;

  setDatabaseStatus("checking", "Memeriksa akses database...");

  testDatabaseConnection();
}

async function testDatabaseConnection() {
  try {
    const { data, error } = await supabaseClient
      .from("master_aset")
      .select("id,kategori,nama_aset,aktif")
      .eq("aktif", true)
      .order("id", { ascending: true })
      .limit(1000);

    if (error) throw error;

    setDatabaseStatus("connected", "Supabase connected");

    console.info("[Supabase] Read master_aset berhasil.", {
      totalRows: data.length
    });

    // Update overview KPI jika elemen tersedia.
    const assetKpi = document.querySelector(
      '[data-kpi="active-assets"]'
    );

    if (assetKpi) {
      assetKpi.textContent = data.length.toLocaleString("id-ID");
    }

  } catch (error) {
    console.error("[Supabase] Connection test failed:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    });

    setDatabaseStatus("error", "Database query gagal");
  }
}

// -----------------------------------------------------------------------------
// MASTER DATA - READ ONLY
// -----------------------------------------------------------------------------

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderMasterData() {
  pageView.innerHTML = `
    <section class="master-page">

      <div class="overview-section-heading">
        <div>
          <h2 class="section-title">MASTER DATA ASET</h2>
          <p class="section-subtitle">
            Daftar aset yang terdaftar pada Utility Monitoring System.
          </p>
        </div>
        <span class="period-chip">PUBLIC · READ ONLY</span>
      </div>

      <section class="kpi-grid master-kpis">
        <article class="card kpi-card">
          <div class="card-top">
            <span>Total Aset Aktif</span>
            <b class="kpi-icon indigo">▦</b>
          </div>
          <strong class="kpi-value" id="masterTotalAssets">—</strong>
          <small>Record aktif dari master_aset</small>
        </article>

        <article class="card kpi-card">
          <div class="card-top">
            <span>Kategori Aset</span>
            <b class="kpi-icon blue">▤</b>
          </div>
          <strong class="kpi-value" id="masterTotalCategories">—</strong>
          <small>Kategori unik pada aset aktif</small>
        </article>
      </section>

      <section class="card master-table-panel">

        <div class="panel-heading">
          <div>
            <h3>Daftar Aset</h3>
            <p>Data aktual dari database Supabase</p>
          </div>
          <span class="panel-tag">READ ONLY</span>
        </div>

        <div class="master-toolbar">
          <input
            type="search"
            id="masterSearch"
            placeholder="Cari nama aset..."
            aria-label="Cari nama aset"
          >

          <select id="masterCategoryFilter" aria-label="Filter kategori">
            <option value="">Semua kategori</option>
          </select>

          <button type="button" class="btn-today" id="masterRefresh">
            ↻ Refresh
          </button>
        </div>

        <div id="masterTableInfo" class="master-table-info">
          Memuat data aset...
        </div>

        <div class="table-wrap">
          <table class="overview-table master-data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>KATEGORI</th>
                <th>NAMA ASET</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody id="masterTableBody">
              <tr>
                <td colspan="4">Memuat data...</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="panel-footnote">
          Data hanya dapat dibaca melalui dashboard publik.
          Perubahan data dilakukan melalui mekanisme pengelolaan database
          yang memiliki otorisasi.
        </p>

      </section>

    </section>
  `;

  document
    .getElementById("masterSearch")
    .addEventListener("input", applyMasterFilters);

  document
    .getElementById("masterCategoryFilter")
    .addEventListener("change", applyMasterFilters);

  document
    .getElementById("masterRefresh")
    .addEventListener("click", loadMasterData);

  loadMasterData();
}

// -----------------------------------------------------------------------------
// LOAD DATA FROM SUPABASE
// -----------------------------------------------------------------------------

async function loadMasterData() {
  const tableBody = document.getElementById("masterTableBody");
  const tableInfo = document.getElementById("masterTableInfo");

  if (!tableBody || !tableInfo) return;

  if (!supabaseClient) {
    tableBody.innerHTML = `
      <tr><td colspan="4">Koneksi database belum tersedia.</td></tr>
    `;
    tableInfo.textContent = "Database belum terhubung.";
    return;
  }

  if (masterDataLoading) return;

  masterDataLoading = true;

  tableBody.innerHTML = `
    <tr><td colspan="4">Sedang mengambil data aset...</td></tr>
  `;

  tableInfo.textContent = "Menghubungkan ke Supabase...";

  try {
    const { data, error } = await supabaseClient
      .from("master_aset")
      .select("id,kategori,nama_aset,aktif")
      .eq("aktif", true)
      .order("id", { ascending: true })
      .limit(1000);

    if (error) throw error;

    activeAssetData = data || [];
    masterDataLoaded = true;

    updateMasterSummary();
    updateMasterCategoryFilter();
    applyMasterFilters();

    console.info("[Master Data] Data berhasil dimuat.", {
      totalAssets: activeAssetData.length
    });

  } catch (error) {
    console.error("[Master Data] Gagal memuat data:", error);

    tableBody.innerHTML = `
      <tr>
        <td colspan="4">Gagal mengambil data aset. Periksa koneksi dan akses database.</td>
      </tr>
    `;

    tableInfo.textContent = "Terjadi kesalahan saat mengambil data.";

  } finally {
    masterDataLoading = false;
  }
}

// -----------------------------------------------------------------------------
// MASTER DATA SUMMARY
// -----------------------------------------------------------------------------

function updateMasterSummary() {
  const totalAssets = activeAssetData.length;

  const categories = new Set(
    activeAssetData.map(asset => asset.kategori).filter(Boolean)
  );

  document.getElementById("masterTotalAssets").textContent =
    totalAssets.toLocaleString("id-ID");

  document.getElementById("masterTotalCategories").textContent =
    categories.size.toLocaleString("id-ID");
}

// -----------------------------------------------------------------------------
// CATEGORY FILTER
// -----------------------------------------------------------------------------

function updateMasterCategoryFilter() {
  const select = document.getElementById("masterCategoryFilter");
  if (!select) return;

  const previousValue = select.value;

  const categories = [
    ...new Set(
      activeAssetData
        .map(asset => asset.kategori)
        .filter(Boolean)
    )
  ].sort((a, b) => a.localeCompare(b, "id"));

  select.innerHTML = `
    <option value="">Semua kategori</option>
    ${categories.map(category => `
      <option value="${escapeHTML(category)}">
        ${escapeHTML(category)}
      </option>
    `).join("")}
  `;

  if (categories.includes(previousValue)) {
    select.value = previousValue;
  }
}

// -----------------------------------------------------------------------------
// SEARCH AND FILTER
// -----------------------------------------------------------------------------

function applyMasterFilters() {
  const searchInput = document.getElementById("masterSearch");
  const categorySelect = document.getElementById("masterCategoryFilter");

  const searchValue = searchInput.value.trim().toLowerCase();
  const categoryValue = categorySelect.value;

  const filteredData = activeAssetData.filter(asset => {
    const nameMatch = String(asset.nama_aset || "")
      .toLowerCase()
      .includes(searchValue);

    const categoryMatch =
      !categoryValue || asset.kategori === categoryValue;

    return nameMatch && categoryMatch;
  });

  renderMasterTable(filteredData);
}

// -----------------------------------------------------------------------------
// MASTER DATA TABLE
// -----------------------------------------------------------------------------

function renderMasterTable(data) {
  const tableBody = document.getElementById("masterTableBody");
  const tableInfo = document.getElementById("masterTableInfo");

  if (!tableBody || !tableInfo) return;

  tableInfo.textContent =
    `Menampilkan ${data.length.toLocaleString("id-ID")} dari ` +
    `${activeAssetData.length.toLocaleString("id-ID")} aset aktif`;

  if (data.length === 0) {
    const message = activeAssetData.length === 0
      ? "Belum ada data aset aktif pada database."
      : "Tidak ada aset yang sesuai dengan pencarian.";

    tableBody.innerHTML = `
      <tr>
        <td colspan="4" class="master-empty-state">
          ${escapeHTML(message)}
        </td>
      </tr>
    `;

    return;
  }

  tableBody.innerHTML = data.map(asset => `
    <tr>
      <td>${escapeHTML(asset.id)}</td>
      <td>${escapeHTML(asset.kategori)}</td>
      <td>${escapeHTML(asset.nama_aset)}</td>
      <td><span class="status normal">Aktif</span></td>
    </tr>
  `).join("");
}

// -----------------------------------------------------------------------------
// PAGE NAVIGATION
// -----------------------------------------------------------------------------

function showOverview() {
  pageView.innerHTML = overviewMarkup;

  // Perbarui KPI jika data sudah berhasil dimuat.
  const assetKpi = document.querySelector(
    '[data-kpi="active-assets"]'
  );

  if (assetKpi && masterDataLoaded) {
    assetKpi.textContent =
      activeAssetData.length.toLocaleString("id-ID");
  }
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.page;
    const item = pages[key] || pages.overview;

    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link === button);
    });

    pageTitle.textContent = item[0];
    pageDescription.textContent = item[1];

    if (key === "overview") {
      showOverview();

    } else if (key === "master") {
      renderMasterData();

    } else {
      pageView.innerHTML = `
        <h2 class="section-title">${escapeHTML(item[0].toUpperCase())}</h2>

        <section class="card placeholder-card">
          <div>
            <strong>${escapeHTML(item[0])}</strong>
            <p>
              Kerangka halaman sudah tersedia. Komponen tabel, grafik,
              filter, dan data Supabase akan dibangun pada tahap
              implementasi modul.
            </p>
          </div>
        </section>

        <div class="development-note">
          <b>i</b>
          <div>
            <strong>UI scaffold</strong>
            <p>Belum ada data operasional yang ditampilkan pada halaman ini.</p>
          </div>
        </div>
      `;
    }

    setSidebar(false);
  });
});

// -----------------------------------------------------------------------------
// START APPLICATION
// -----------------------------------------------------------------------------

initializeSupabase();
