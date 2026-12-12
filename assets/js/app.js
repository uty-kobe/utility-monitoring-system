import { initNavigation } from "./core/navigation.js";
import { initDateFilter } from "./core/date-filter.js";
import { getSupabaseClient } from "./services/supabase-client.js";
import { initOverview, restoreOverview } from "./modules/overview.js";

const pageView = document.getElementById("pageView");
const overviewMarkup = pageView.innerHTML;

function setDatabaseStatus(state, message) {
  const element = document.getElementById("databaseStatus");
  if (!element) return;
  element.dataset.state = state;
  element.innerHTML = `<i></i> ${message}`;
}

function showPlaceholder(title) {
  pageView.innerHTML = `
    <h2 class="section-title">${title.toUpperCase()}</h2>
    <section class="card placeholder-card">
      <div>
        <strong>${title}</strong>
        <p>Kerangka halaman tersedia. Komponen dan integrasi data akan dikembangkan pada tahap modul berikutnya.</p>
      </div>
    </section>
    <div class="development-note">
      <b>i</b><div><strong>UI scaffold</strong><p>Data operasional belum ditampilkan pada halaman ini.</p></div>
    </div>`;
}

function initializeDatabase() {
  try {
    getSupabaseClient();
    setDatabaseStatus("connected", "Supabase connected");
    console.info("[Supabase] Client initialized.");
    initOverview();
  } catch (error) {
    setDatabaseStatus("error", "Database unavailable");
    console.error("[Supabase] Initialization failed:", error.message);
  }
}

initDateFilter();
initNavigation({
  onOverview: () => restoreOverview(overviewMarkup),
  onPlaceholder: showPlaceholder
});
initializeDatabase();
