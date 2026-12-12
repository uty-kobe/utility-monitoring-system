const pages = {
 overview:["Dashboard Utama","Ringkasan kondisi utility, konsumsi sumber daya, dan kepatuhan parameter."],
 performance:["Utility Performance","Ringkasan performa seluruh sistem utility."],
 compressor:["Compressor Monitoring","Monitoring kondisi dan parameter operasional compressor."],
 n2:["N2 Generator Monitoring","Monitoring purity, pressure, flow, dan kondisi nitrogen generator."],
 boiler:["Boiler Monitoring","Monitoring steam, feed water, temperatur, dan parameter operasi boiler."],
 wtp:["WTP Monitoring","Monitoring proses water treatment dan kondisi unit WTP."],
 lvmdp:["LVMDP Monitoring","Monitoring parameter kelistrikan dan distribusi daya."],
 energy:["Energy Monitoring","Monitoring konsumsi energi dan pembacaan meter listrik."],
 gas:["Gas Monitoring","Monitoring konsumsi dan pembacaan meter gas."],
 water:["Water Monitoring","Monitoring pemakaian air dan pembacaan meter sumur."],
 cleanliness:["Area Cleanliness","Monitoring hasil inspeksi kebersihan area utility."],
 maintenance:["Maintenance Monitoring","Monitoring aktivitas dan histori maintenance utility."],
 compliance:["Parameter Compliance","Evaluasi data aktual terhadap batas parameter yang telah diverifikasi."],
 import:["Import Data","Upload data monitoring melalui template Excel yang tervalidasi."],
 explorer:["Data Explorer","Pencarian, filter, dan pemeriksaan data monitoring."],
 export:["Export Data","Ekspor data monitoring sesuai modul dan periode yang dipilih."],
 history:["Import History","Riwayat proses import, hasil validasi, dan status penyimpanan data."],
 master:["Master Data","Pengelolaan master aset, PIC, meter, dan batas parameter."],
 settings:["Application Settings","Pengaturan aplikasi dan preferensi pengguna."]
};

const sidebar=document.getElementById("sidebar");
const backdrop=document.getElementById("sidebarBackdrop");
const menuButton=document.getElementById("menuToggle");
const pageTitle=document.getElementById("pageTitle");
const pageDescription=document.getElementById("pageDescription");
const pageView=document.getElementById("pageView");

function setSidebar(open){
 sidebar.classList.toggle("open",open);
 backdrop.classList.toggle("show",open);
 menuButton.setAttribute("aria-expanded",String(open));
}
menuButton.addEventListener("click",()=>setSidebar(!sidebar.classList.contains("open")));
backdrop.addEventListener("click",()=>setSidebar(false));

document.querySelectorAll(".nav-link").forEach(button=>{
 button.addEventListener("click",()=>{
  const key=button.dataset.page;
  const item=pages[key]||pages.overview;
  document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link===button));
  pageTitle.textContent=item[0];
  pageDescription.textContent=item[1];
  if(key==="overview"){
   pageView.innerHTML=`
    <h2 class="section-title">UTILITY PERFORMANCE OVERVIEW</h2>
    <section class="card placeholder-card"><div><strong>Dashboard Utama</strong><p>Refresh halaman untuk kembali ke ringkasan overview awal.</p></div></section>`;
  }else{
   pageView.innerHTML=`
    <h2 class="section-title">${item[0].toUpperCase()}</h2>
    <section class="card placeholder-card"><div><strong>${item[0]}</strong><p>Kerangka halaman sudah tersedia. Komponen tabel, grafik, filter, dan data Supabase akan dibangun pada tahap implementasi modul.</p></div></section>
    <div class="development-note"><b>i</b><div><strong>UI scaffold</strong><p>Belum ada data operasional yang ditampilkan pada halaman ini.</p></div></div>`;
  }
  setSidebar(false);
 });
});

function localDateString(date){
 const year=date.getFullYear();
 const month=String(date.getMonth()+1).padStart(2,"0");
 const day=String(date.getDate()).padStart(2,"0");
 return `${year}-${month}-${day}`;
}
const today=new Date();
document.getElementById("todayLabel").textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).format(today);
const from=document.getElementById("dateFrom");
const to=document.getElementById("dateTo");
from.value=localDateString(today);
to.value=localDateString(today);
document.getElementById("todayButton").addEventListener("click",()=>{
 const value=localDateString(new Date());
 from.value=value;
 to.value=value;
});
