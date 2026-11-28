// === URL BACKEND GOOGLE APPS SCRIPT ===
const GAS_URL = 'https://script.google.com/macros/s/AKfycbwTSX6vQNwKBQGZbaJ7DXJxnRN6t1WEKvVEQMYcZC_TEsUysP4LMCnNK697fFmbic6J/exec';

// === DAFTAR 114 SURAH AL-QUR'AN [No, Nama, Jumlah Ayat] ===
const SURAHS = [
  [1,"Al-Fatihah",7],[2,"Al-Baqarah",286],[3,"Ali 'Imran",200],[4,"An-Nisa'",176],[5,"Al-Ma'idah",120],
  [6,"Al-An'am",165],[7,"Al-A'raf",206],[8,"Al-Anfal",75],[9,"At-Taubah",129],[10,"Yunus",109],
  [11,"Hud",123],[12,"Yusuf",111],[13,"Ar-Ra'd",43],[14,"Ibrahim",52],[15,"Al-Hijr",99],
  [16,"An-Nahl",128],[17,"Al-Isra'",111],[18,"Al-Kahf",110],[19,"Maryam",98],[20,"Taha",135],
  [21,"Al-Anbiya'",112],[22,"Al-Hajj",78],[23,"Al-Mu'minun",118],[24,"An-Nur",64],[25,"Al-Furqan",77],
  [26,"Asy-Syu'ara'",227],[27,"An-Naml",93],[28,"Al-Qasas",88],[29,"Al-'Ankabut",69],[30,"Ar-Rum",60],
  [31,"Luqman",34],[32,"As-Sajdah",30],[33,"Al-Ahzab",73],[34,"Saba'",54],[35,"Fatir",45],
  [36,"Yasin",83],[37,"As-Saffat",182],[38,"Sad",88],[39,"Az-Zumar",75],[40,"Gafir",85],
  [41,"Fussilat",54],[42,"Asy-Syura",53],[43,"Az-Zukhruf",89],[44,"Ad-Dukhan",59],[45,"Al-Jasiyah",37],
  [46,"Al-Ahqaf",35],[47,"Muhammad",38],[48,"Al-Fath",29],[49,"Al-Hujurat",18],[50,"Qaf",45],
  [51,"Az-Zariyat",60],[52,"At-Tur",49],[53,"An-Najm",62],[54,"Al-Qamar",55],[55,"Ar-Rahman",78],
  [56,"Al-Waqi'ah",96],[57,"Al-Hadid",29],[58,"Al-Mujadalah",22],[59,"Al-Hasyr",24],[60,"Al-Mumtahanah",13],
  [61,"As-Saff",14],[62,"Al-Jumu'ah",11],[63,"Al-Munafiqun",11],[64,"At-Tagabun",18],[65,"At-Talaq",12],
  [66,"At-Tahrim",12],[67,"Al-Mulk",30],[68,"Al-Qalam",52],[69,"Al-Haqqah",52],[70,"Al-Ma'arij",44],
  [71,"Nuh",28],[72,"Al-Jinn",28],[73,"Al-Muzzammil",20],[74,"Al-Muddassir",56],[75,"Al-Qiyamah",40],
  [76,"Al-Insan",31],[77,"Al-Mursalat",50],[78,"An-Naba'",40],[79,"An-Nazi'at",46],[80,"'Abasa",42],
  [81,"At-Takwir",29],[82,"Al-Infitar",19],[83,"Al-Mutaffifin",36],[84,"Al-Insyiqaq",25],[85,"Al-Buruj",22],
  [86,"At-Tariq",17],[87,"Al-A'la",19],[88,"Al-Gasyiyah",26],[89,"Al-Fajr",30],[90,"Al-Balad",20],
  [91,"Asy-Syams",15],[92,"Al-Lail",21],[93,"Ad-Duha",11],[94,"Asy-Syarh",8],[95,"At-Tin",8],
  [96,"Al-'Alaq",19],[97,"Al-Qadr",5],[98,"Al-Bayyinah",8],[99,"Az-Zalzalah",8],[100,"Al-'Adiyat",11],
  [101,"Al-Qari'ah",11],[102,"At-Takasur",8],[103,"Al-'Asr",3],[104,"Al-Humazah",9],[105,"Al-Fil",5],
  [106,"Quraisy",4],[107,"Al-Ma'un",7],[108,"Al-Kausar",3],[109,"Al-Kafirun",6],[110,"An-Nasr",3],
  [111,"Al-Lahab",5],[112,"Al-Ikhlas",4],[113,"Al-Falaq",5],[114,"An-Nas",6]
];

// === STATE APLIKASI ===
let state = {
  santri: JSON.parse(localStorage.getItem('thf_santri') || '[]'),
  setoran: JSON.parse(localStorage.getItem('thf_setoran') || '[]'),
  absensi: JSON.parse(localStorage.getItem('thf_absensi') || '[]'),
  pengaturan: JSON.parse(localStorage.getItem('thf_pengaturan') || '{"nama_lembaga":"Lembaga Tahfidz Al-Qur\'an","alamat_lembaga":"Jl. Pendidikan Islam No. 1","kepala_tahfidz":"Ust. Koordinator Tahfidz","logo":"","ttd":"","stempel":""}')
};

let tempAbsensi = {};

// === PWA INSTALL BANNER & SERVICE WORKER ===
let deferredPrompt = null;
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const pwaBanner = document.getElementById('pwa-banner');
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (!isStandalone && !sessionStorage.getItem('pwa_dismissed')) {
    pwaBanner.style.display = 'flex';
  }
});

window.addEventListener('DOMContentLoaded', () => {
  if (!isStandalone && !sessionStorage.getItem('pwa_dismissed')) {
    if (isIOS) {
      document.getElementById('pwa-desc').textContent = 'Ketuk ikon Share (⬆️) lalu pilih "Add to Home Screen".';
      document.getElementById('btn-pwa-install').style.display = 'none';
      pwaBanner.style.display = 'flex';
    } else {
      setTimeout(() => {
        if (!deferredPrompt && !isStandalone && !sessionStorage.getItem('pwa_dismissed')) {
          pwaBanner.style.display = 'flex';
        }
      }, 1500);
    }
  }
});

document.getElementById('btn-pwa-install').addEventListener('click', async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') showToast('Aplikasi berhasil diinstal!', 'success');
    deferredPrompt = null;
    pwaBanner.style.display = 'none';
  } else {
    showToast('Buka menu browser (⋮) lalu pilih "Install Aplikasi / Tambah ke Layar Utama".');
  }
});

document.getElementById('btn-pwa-close').addEventListener('click', () => {
  pwaBanner.style.display = 'none';
  sessionStorage.setItem('pwa_dismissed', '1');
});

// === UTILITAS UI & LOADING ===
function showToast(msg, type = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 3400);
}

function showLoader(text = 'Memproses data...') {
  document.getElementById('loader-text').textContent = text;
  document.getElementById('global-loader').classList.add('active');
}

function hideLoader() {
  document.getElementById('global-loader').classList.remove('active');
}

function setBtnLoading(btnId, isLoading, loadingText = 'Menyimpan...') {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  if (isLoading) {
    btn.dataset.originalHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="btn-spinner"></span> ${loadingText}`;
  } else {
    btn.disabled = false;
    if (btn.dataset.originalHtml) btn.innerHTML = btn.dataset.originalHtml;
  }
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function confirmAction(message, onConfirm) {
  document.getElementById('confirm-msg').textContent = message;
  document.getElementById('btn-confirm-yes').onclick = () => {
    closeModal('modal-confirm');
    onConfirm();
  };
  openModal('modal-confirm');
}

function switchTab(tabName) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  document.querySelectorAll('.nav-btn, .bottom-nav button').forEach(b => {
    b.classList.toggle('active', b.getAttribute('onclick')?.includes(`'${tabName}'`));
  });
  if (tabName === 'absensi') renderAbsensiInput();
  if (tabName === 'laporan') {
    renderLaporan();
    renderRekapAbsensi();
  }
  window.scrollTo(0, 0);
}

function switchPrintTab(type) {
  document.getElementById('print-pane-rapor').classList.toggle('active', type === 'rapor');
  document.getElementById('print-pane-absensi').classList.toggle('active', type === 'absensi');
  document.getElementById('btn-sub-rapor').classList.toggle('active', type === 'rapor');
  document.getElementById('btn-sub-absensi').classList.toggle('active', type === 'absensi');
  if (type === 'rapor') renderLaporan();
  if (type === 'absensi') renderRekapAbsensi();
}

function setSyncStatus(text, cls = '') {
  ['sync-status-mobile', 'sync-status-desktop'].forEach(id => {
    const el = document.getElementById(id);
    el.textContent = text;
    el.className = 'status-pill ' + cls + (id === 'sync-status-desktop' ? ' full' : '');
  });
}

function saveLocal() {
  localStorage.setItem('thf_santri', JSON.stringify(state.santri));
  localStorage.setItem('thf_setoran', JSON.stringify(state.setoran));
  localStorage.setItem('thf_absensi', JSON.stringify(state.absensi));
  localStorage.setItem('thf_pengaturan', JSON.stringify(state.pengaturan));
}

// === KOMUNIKASI GOOGLE APPS SCRIPT ===
async function gasPost(payload) {
  setSyncStatus('● Menyimpan...', 'syncing');
  try {
    const res = await fetch(GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    setSyncStatus('● Terhubung', 'online');
    return json;
  } catch (err) {
    setSyncStatus('● Offline (Lokal)', '');
    showToast('Disimpan lokal (jaringan sedang offline)', 'error');
    return { status: 'error' };
  }
}

async function syncFromGAS() {
  setSyncStatus('● Sinkronisasi...', 'syncing');
  showLoader('Menarik data terbaru...');
  try {
    const res = await fetch(GAS_URL);
    const json = await res.json();
    if (json.status === 'success') {
      state.santri = json.data.santri || [];
      state.setoran = json.data.setoran || [];
      state.absensi = json.data.absensi || [];
      if (json.data.pengaturan && json.data.pengaturan.nama_lembaga) {
        state.pengaturan = { ...state.pengaturan, ...json.data.pengaturan };
      }
      saveLocal();
      renderAll();
      setSyncStatus('● Terhubung', 'online');
      showToast('Data berhasil disinkronkan!', 'success');
    }
  } catch (err) {
    setSyncStatus('● Offline (Lokal)', '');
    showToast('Gagal sinkronisasi. Menampilkan data lokal.', 'error');
  } finally {
    hideLoader();
  }
}

// === UPLOAD & KOMPRESI GAMBAR (LOGO, TTD, STEMPEL) ===
function compressImage(file, maxSize = 220) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let w = img.width;
        let h = img.height;
        if (w > h && w > maxSize) {
          h = Math.round((h * maxSize) / w);
          w = maxSize;
        } else if (h >= w && h > maxSize) {
          w = Math.round((w * maxSize) / h);
          h = maxSize;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleImageUpload(e, key) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const dataUrl = await compressImage(file, 220);
    if (dataUrl.length > 48000) {
      showToast('Gambar terlalu kompleks, coba file yang lebih sederhana.', 'error');
      return;
    }
    state.pengaturan[key] = dataUrl;
    renderPengaturanUI();
    showToast('Gambar siap. Klik "Simpan Semua Pengaturan" untuk menyimpan.', 'success');
  } catch {
    showToast('Gagal memproses gambar', 'error');
  } finally {
    e.target.value = '';
  }
}

function clearImage(key) {
  state.pengaturan[key] = '';
  renderPengaturanUI();
  showToast('Gambar dihapus. Klik "Simpan Semua Pengaturan" untuk menerapkan.');
}

// === AUTO-NIS URUT & ISI SLOT KOSONG ===
function generateNextNIS() {
  const year = String(new Date().getFullYear());
  const usedNumbers = new Set();

  state.santri.forEach(s => {
    const nis = String(s.nis || '').trim();
    if (nis.startsWith(year) && /^\d+$/.test(nis.slice(year.length))) {
      const num = parseInt(nis.slice(year.length), 10);
      if (num > 0) usedNumbers.add(num);
    }
  });

  // Cari nomor urut terkecil mulai dari 1 yang masih kosong
  let nextNum = 1;
  while (usedNumbers.has(nextNum)) {
    nextNum++;
  }
  return year + String(nextNum).padStart(3, '0');
}

// === INISIALISASI DROPDOWN & TANGGAL ===
function initStaticControls() {
  const juzSel = document.getElementById('str-juz');
  for (let i = 1; i <= 30; i++) {
    juzSel.innerHTML += `<option value="${i}">Juz ${i}</option>`;
  }
  const surahSel = document.getElementById('str-surah');
  SURAHS.forEach(s => {
    surahSel.innerHTML += `<option value="${s[0]}. ${s[1]}" data-ayat="${s[2]}">${s[0]}. ${s[1]} (${s[2]} ayat)</option>`;
  });

  const today = new Date().toISOString().slice(0, 10);
  const firstDay = today.slice(0, 8) + '01';
  document.getElementById('str-tanggal').value = today;
  document.getElementById('abs-tanggal').value = today;
  document.getElementById('rekap-abs-dari').value = firstDay;
  document.getElementById('rekap-abs-sampai').value = today;
}

function updateMaxAyat() {
  const sel = document.getElementById('str-surah');
  const maxAyat = sel.options[sel.selectedIndex]?.dataset.ayat || 286;
  document.getElementById('str-ayat-mulai').max = maxAyat;
  document.getElementById('str-ayat-selesai').max = maxAyat;
  document.getElementById('str-ayat-selesai').value = maxAyat;
}

function autoFillPembimbing() {
  const santriId = document.getElementById('str-santri').value;
  const ustadzInput = document.getElementById('str-ustadz');
  const santriObj = state.santri.find(s => String(s.id) === String(santriId));
  ustadzInput.value = santriObj && santriObj.pembimbing ? santriObj.pembimbing : '';
}

// === CRUD SANTRI ===
function openSantriModal(id = null) {
  document.getElementById('form-santri').reset();
  document.getElementById('snt-id').value = '';
  if (id) {
    const s = state.santri.find(x => String(x.id) === String(id));
    if (!s) return;
    document.getElementById('modal-santri-title').textContent = 'Edit Data Santri';
    document.getElementById('snt-id').value = s.id;
    document.getElementById('snt-nis').value = s.nis || '';
    document.getElementById('snt-nama').value = s.nama || '';
    document.getElementById('snt-halaqah').value = s.halaqah || '';
    document.getElementById('snt-pembimbing').value = s.pembimbing || '';
    document.getElementById('snt-target').value = s.target_juz || 30;
    document.getElementById('snt-wali').value = s.wali || '';
    document.getElementById('snt-wa').value = s.wa_wali || '';
  } else {
    document.getElementById('modal-santri-title').textContent = 'Tambah Data Santri';
    // Isi NIS otomatis sesuai urutan yang masih kosong
    document.getElementById('snt-nis').value = generateNextNIS();
  }
  openModal('modal-santri');
}

async function saveSantri(e) {
  e.preventDefault();
  setBtnLoading('btn-save-santri', true, 'Menyimpan...');
  try {
    const id = document.getElementById('snt-id').value;
    const data = {
      id: id || 'SNT-' + Date.now(),
      nis: document.getElementById('snt-nis').value.trim(),
      nama: document.getElementById('snt-nama').value.trim(),
      halaqah: document.getElementById('snt-halaqah').value.trim(),
      pembimbing: document.getElementById('snt-pembimbing').value.trim(),
      target_juz: Number(document.getElementById('snt-target').value) || 30,
      wali: document.getElementById('snt-wali').value.trim(),
      wa_wali: document.getElementById('snt-wa').value.replace(/[^0-9]/g, '')
    };

    if (id) {
      const idx = state.santri.findIndex(x => String(x.id) === String(id));
      if (idx > -1) state.santri[idx] = data;
      await gasPost({ action: 'update_santri', data });
      showToast('Data santri diperbarui', 'success');
    } else {
      state.santri.push(data);
      await gasPost({ action: 'add_santri', data });
      showToast('Santri berhasil ditambahkan', 'success');
    }
    saveLocal();
    renderAll();
    closeModal('modal-santri');
  } finally {
    setBtnLoading('btn-save-santri', false);
  }
}

function deleteSantri(id, nama) {
  confirmAction(`Hapus santri "${nama}"?`, async () => {
    showLoader('Menghapus data santri...');
    try {
      await gasPost({ action: 'delete_santri', id });
      state.santri = state.santri.filter(x => String(x.id) !== String(id));
      saveLocal();
      renderAll();
      showToast('Santri dihapus', 'success');
    } finally {
      hideLoader();
    }
  });
}

// === UNGGAH (UPSERT BY NIS) & EXPORT CSV SANTRI ===
function downloadTemplateCSV() {
  const csv = "nis,nama,halaqah,pembimbing,target_juz,wali,wa_wali\n2026001,Ahmad Fauzi,Kelas 1,Ust. Hasan,30,Bpk. Abdullah,6281234567890\n2026002,Aisyah Rahma,Kelas 2,Ustzh. Fatimah,15,Ibu Aminah,6285678901234";
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'template_santri_tahfidz.csv';
  a.click();
}

function exportSantriCSV() {
  let csv = "nis,nama,halaqah,pembimbing,target_juz,wali,wa_wali\n";
  state.santri.forEach(s => {
    csv += `"${s.nis||''}","${s.nama||''}","${s.halaqah||''}","${s.pembimbing||''}","${s.target_juz||30}","${s.wali||''}","${s.wa_wali||''}"\n`;
  });
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'data_santri_tahfidz.csv';
  a.click();
}

function handleCSVUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    const lines = ev.target.result.split(/\r?\n/).filter(l => l.trim() !== '');
    if (lines.length <= 1) return showToast('File CSV kosong atau tidak valid', 'error');

    const payloadItems = [];
    let addedCount = 0;
    let updatedCount = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(/[,;]/).map(c => c.replace(/^"|"$/g, '').trim());
      if (!cols[1]) continue;

      const nisVal = cols[0] || generateNextNIS();
      const itemData = {
        nis: nisVal,
        nama: cols[1] || '',
        halaqah: cols[2] || 'Umum',
        pembimbing: cols[3] || '',
        target_juz: Number(cols[4]) || 30,
        wali: cols[5] || '',
        wa_wali: (cols[6] || '').replace(/[^0-9]/g, '')
      };

      // Cek apakah NIS sudah ada di data santri
      const existingIdx = state.santri.findIndex(
        s => String(s.nis || '').trim().toLowerCase() === nisVal.toLowerCase()
      );

      if (existingIdx > -1) {
        // Perbarui data santri lama
        const updatedObj = { ...state.santri[existingIdx], ...itemData };
        state.santri[existingIdx] = updatedObj;
        payloadItems.push(updatedObj);
        updatedCount++;
      } else {
        // Tambah santri baru
        const newObj = { id: 'SNT-' + Date.now() + '-' + i, ...itemData };
        state.santri.push(newObj);
        payloadItems.push(newObj);
        addedCount++;
      }
    }

    if (payloadItems.length === 0) return showToast('Tidak ada baris santri valid', 'error');

    showLoader(`Memproses ${payloadItems.length} data santri...`);
    try {
      await gasPost({ action: 'bulk_santri', data: payloadItems });
      saveLocal();
      renderAll();
      showToast(`Selesai! ${addedCount} santri baru, ${updatedCount} data diperbarui.`, 'success');
    } finally {
      hideLoader();
      e.target.value = '';
    }
  };
  reader.readAsText(file);
}

// === CRUD SETORAN ===
async function saveSetoran(e) {
  e.preventDefault();
  const santriId = document.getElementById('str-santri').value;
  const santriObj = state.santri.find(s => String(s.id) === String(santriId));
  if (!santriObj) return showToast('Pilih santri terlebih dahulu', 'error');

  setBtnLoading('btn-save-setoran', true, 'Menyimpan...');
  try {
    const id = document.getElementById('setoran-id').value;
    const data = {
      id: id || 'STR-' + Date.now(),
      tanggal: document.getElementById('str-tanggal').value,
      santri_id: santriId,
      santri_nama: santriObj.nama,
      jenis: document.getElementById('str-jenis').value,
      juz: Number(document.getElementById('str-juz').value),
      surah: document.getElementById('str-surah').value,
      ayat_mulai: Number(document.getElementById('str-ayat-mulai').value),
      ayat_selesai: Number(document.getElementById('str-ayat-selesai').value),
      predikat: document.getElementById('str-predikat').value,
      nilai: Number(document.getElementById('str-nilai').value),
      catatan: document.getElementById('str-catatan').value.trim(),
      ustadz: document.getElementById('str-ustadz').value.trim() || santriObj.pembimbing || ''
    };

    if (id) {
      const idx = state.setoran.findIndex(x => String(x.id) === String(id));
      if (idx > -1) state.setoran[idx] = data;
      await gasPost({ action: 'update_setoran', data });
      showToast('Setoran diperbarui', 'success');
    } else {
      state.setoran.unshift(data);
      await gasPost({ action: 'add_setoran', data });
      showToast('Setoran hafalan tersimpan!', 'success');
    }
    saveLocal();
    resetSetoranForm();
    renderAll();
  } finally {
    setBtnLoading('btn-save-setoran', false);
  }
}

function editSetoran(id) {
  const s = state.setoran.find(x => String(x.id) === String(id));
  if (!s) return;
  document.getElementById('setoran-id').value = s.id;
  document.getElementById('str-tanggal').value = s.tanggal;
  document.getElementById('str-santri').value = s.santri_id;
  document.getElementById('str-jenis').value = s.jenis;
  document.getElementById('str-juz').value = s.juz;
  document.getElementById('str-surah').value = s.surah;
  document.getElementById('str-ayat-mulai').value = s.ayat_mulai;
  document.getElementById('str-ayat-selesai').value = s.ayat_selesai;
  document.getElementById('str-predikat').value = s.predikat;
  document.getElementById('str-nilai').value = s.nilai;
  document.getElementById('str-catatan').value = s.catatan || '';
  document.getElementById('str-ustadz').value = s.ustadz || '';
  document.getElementById('form-setoran-title').textContent = 'Edit Setoran Hafalan';
  document.getElementById('btn-cancel-edit-setoran').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetSetoranForm() {
  document.getElementById('form-setoran').reset();
  document.getElementById('setoran-id').value = '';
  document.getElementById('str-tanggal').value = new Date().toISOString().slice(0, 10);
  document.getElementById('str-nilai').value = 90;
  document.getElementById('form-setoran-title').textContent = 'Catat Setoran Hafalan';
  document.getElementById('btn-cancel-edit-setoran').classList.add('hidden');
}

function deleteSetoran(id) {
  confirmAction('Hapus catatan setoran ini?', async () => {
    showLoader('Menghapus catatan setoran...');
    try {
      await gasPost({ action: 'delete_setoran', id });
      state.setoran = state.setoran.filter(x => String(x.id) !== String(id));
      saveLocal();
      renderAll();
      showToast('Setoran dihapus', 'success');
    } finally {
      hideLoader();
    }
  });
}

function kirimWA(setoranId) {
  const s = state.setoran.find(x => String(x.id) === String(setoranId));
  if (!s) return;
  const santri = state.santri.find(x => String(x.id) === String(s.santri_id));
  const wa = santri?.wa_wali || '';
  const pesan = `*LAPORAN TAHFIDZ AL-QUR'AN*\n_${state.pengaturan.nama_lembaga}_\n\n` +
    `Assalamu'alaikum Wr. Wb.\nBerikut laporan setoran ananda:\n\n` +
    `• Nama: *${s.santri_nama}*\n` +
    `• Tanggal: ${s.tanggal}\n` +
    `• Jenis: *${s.jenis}*\n` +
    `• Hafalan: Juz ${s.juz}, Surah ${s.surah} (Ayat ${s.ayat_mulai}-${s.ayat_selesai})\n` +
    `• Predikat: *${s.predikat}* (Nilai: ${s.nilai})\n` +
    `• Catatan: ${s.catatan || '-'}\n\n` +
    `Semoga Allah mudahkan dalam menjaga Al-Qur'an. Aamiin.`;
  window.open(`https://wa.me/${wa}?text=${encodeURIComponent(pesan)}`, '_blank');
}

// === FITUR ABSENSI HARIAN & CETAK DAFTAR KEHADIRAN ===
function renderAbsensiInput() {
  const tgl = document.getElementById('abs-tanggal').value;
  const hal = document.getElementById('abs-halaqah').value;
  const list = state.santri.filter(s => !hal || s.halaqah === hal);

  tempAbsensi = {};
  list.forEach(s => {
    const existing = state.absensi.find(a => a.tanggal === tgl && String(a.santri_id) === String(s.id));
    tempAbsensi[s.id] = {
      status: existing ? existing.status : 'H',
      keterangan: existing ? (existing.keterangan || '') : ''
    };
  });

  const tbody = document.getElementById('table-absensi-input');
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">Belum ada data santri pada halaqah ini.</td></tr>`;
    return;
  }

  tbody.innerHTML = list.map((s, idx) => {
    const cur = tempAbsensi[s.id];
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${s.nama}</strong></td>
        <td>${s.halaqah || '-'}</td>
        <td>
          <div class="abs-group" id="abs-grp-${s.id}">
            ${['H','I','S','A'].map(st => `
              <button type="button" class="abs-btn ${cur.status === st ? 'active-' + st : ''}"
                onclick="setStatusAbsensi('${s.id}', '${st}')">${st}</button>
            `).join('')}
          </div>
        </td>
        <td>
          <input type="text" class="form-control abs-ket" placeholder="Catatan..."
            value="${cur.keterangan}" oninput="setKetAbsensi('${s.id}', this.value)">
        </td>
      </tr>
    `;
  }).join('');
}

function setStatusAbsensi(santriId, status) {
  if (!tempAbsensi[santriId]) tempAbsensi[santriId] = { status: 'H', keterangan: '' };
  tempAbsensi[santriId].status = status;
  const grp = document.getElementById('abs-grp-' + santriId);
  if (grp) {
    Array.from(grp.children).forEach(btn => {
      const st = btn.textContent;
      btn.className = 'abs-btn' + (st === status ? ' active-' + st : '');
    });
  }
}

function setKetAbsensi(santriId, val) {
  if (!tempAbsensi[santriId]) tempAbsensi[santriId] = { status: 'H', keterangan: '' };
  tempAbsensi[santriId].keterangan = val;
}

function setAllHadir() {
  Object.keys(tempAbsensi).forEach(id => setStatusAbsensi(id, 'H'));
  showToast('Semua santri ditandai Hadir (H)');
}

async function saveAbsensi() {
  const tgl = document.getElementById('abs-tanggal').value;
  if (!tgl) return showToast('Pilih tanggal absensi', 'error');

  const items = Object.keys(tempAbsensi).map((sntId, idx) => {
    const s = state.santri.find(x => String(x.id) === String(sntId));
    return {
      id: 'ABS-' + Date.now() + '-' + idx,
      tanggal: tgl,
      santri_id: sntId,
      santri_nama: s ? s.nama : '',
      halaqah: s ? (s.halaqah || '') : '',
      status: tempAbsensi[sntId].status,
      keterangan: tempAbsensi[sntId].keterangan || ''
    };
  });
  if (!items.length) return showToast('Tidak ada santri untuk diabsen', 'error');

  setBtnLoading('btn-save-absensi', true, 'Menyimpan...');
  try {
    const keySet = new Set(items.map(it => it.tanggal + '|' + it.santri_id));
    state.absensi = state.absensi.filter(a => !keySet.has(a.tanggal + '|' + a.santri_id));
    state.absensi.push(...items);
    await gasPost({ action: 'save_absensi_batch', data: items });
    saveLocal();
    renderDashboard();
    renderRekapAbsensi();
    showToast(`Absensi tanggal ${tgl} tersimpan!`, 'success');
  } finally {
    setBtnLoading('btn-save-absensi', false);
  }
}

function renderRekapAbsensi() {
  const hal = document.getElementById('rekap-abs-halaqah').value;
  const dari = document.getElementById('rekap-abs-dari').value;
  const sampai = document.getElementById('rekap-abs-sampai').value;

  document.getElementById('kop-periode-abs').textContent =
    (dari || sampai) ? `Periode: ${dari || '...'} s/d ${sampai || '...'}${hal ? ' • ' + hal : ''}` : 'Semua Periode';

  const santriList = state.santri.filter(s => !hal || s.halaqah === hal);
  const absFiltered = state.absensi.filter(a => {
    if (dari && a.tanggal < dari) return false;
    if (sampai && a.tanggal > sampai) return false;
    return true;
  });

  const tbody = document.getElementById('table-rekap-absensi');
  if (!santriList.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">Tidak ada data santri.</td></tr>`;
    return;
  }

  tbody.innerHTML = santriList.map((s, idx) => {
    const records = absFiltered.filter(a => String(a.santri_id) === String(s.id));
    const h = records.filter(r => r.status === 'H').length;
    const i = records.filter(r => r.status === 'I').length;
    const sk = records.filter(r => r.status === 'S').length;
    const a = records.filter(r => r.status === 'A').length;
    const total = h + i + sk + a;
    const persen = total ? Math.round((h / total) * 100) + '%' : '-';
    return `
      <tr>
        <td>${idx + 1}</td>
        <td>${s.nis || '-'}</td>
        <td><strong>${s.nama}</strong></td>
        <td>${s.halaqah || '-'}</td>
        <td class="text-center">${h}</td>
        <td class="text-center">${i}</td>
        <td class="text-center">${sk}</td>
        <td class="text-center">${a}</td>
        <td class="text-center"><strong>${persen}</strong></td>
      </tr>
    `;
  }).join('');
}

function cetakAbsensi() {
  document.body.classList.remove('print-rapor');
  document.body.classList.add('print-absensi');
  window.print();
  setTimeout(() => document.body.classList.remove('print-absensi'), 500);
}

function cetakRapor() {
  document.body.classList.remove('print-absensi');
  document.body.classList.add('print-rapor');
  window.print();
  setTimeout(() => document.body.classList.remove('print-rapor'), 500);
}

// === RENDER SEMUA TAMPILAN ===
function renderAll() {
  renderPengaturanUI();
  renderDropdowns();
  renderDashboard();
  renderSantri();
  renderSetoran();
  renderAbsensiInput();
  renderRekapAbsensi();
  renderLaporan();
}

function renderPengaturanUI() {
  const p = state.pengaturan;
  document.getElementById('header-lembaga').textContent = p.nama_lembaga || 'Tahfidz Pro';
  document.getElementById('sidebar-lembaga').textContent = p.nama_lembaga || 'Tahfidz Pro';
  document.querySelectorAll('.kop-lembaga-text').forEach(el => el.textContent = p.nama_lembaga || "LEMBAGA TAHFIDZ AL-QUR'AN");
  document.querySelectorAll('.kop-alamat-text').forEach(el => el.textContent = p.alamat_lembaga || '');
  document.querySelectorAll('.ttd-kepala-text').forEach(el => el.textContent = p.kepala_tahfidz || '');

  document.getElementById('cfg-lembaga').value = p.nama_lembaga || '';
  document.getElementById('cfg-alamat').value = p.alamat_lembaga || '';
  document.getElementById('cfg-kepala').value = p.kepala_tahfidz || '';

  const logoHtml = p.logo ? `<img src="${p.logo}" alt="Logo">` : '📖';
  document.getElementById('sidebar-logo-box').innerHTML = logoHtml;
  document.getElementById('mobile-logo-box').innerHTML = logoHtml;

  document.querySelectorAll('.kop-logo-img').forEach(img => {
    if (p.logo) { img.src = p.logo; img.classList.remove('hidden'); }
    else { img.classList.add('hidden'); }
  });

  document.querySelectorAll('.ttd-img').forEach(img => {
    if (p.ttd) { img.src = p.ttd; img.classList.remove('hidden'); }
    else { img.classList.add('hidden'); }
  });
  document.querySelectorAll('.stempel-img').forEach(img => {
    if (p.stempel) { img.src = p.stempel; img.classList.remove('hidden'); }
    else { img.classList.add('hidden'); }
  });

  document.getElementById('prev-logo').innerHTML = p.logo ? `<img src="${p.logo}" alt="Logo">` : `<span class="empty-prev">Belum ada logo</span>`;
  document.getElementById('prev-ttd').innerHTML = p.ttd ? `<img src="${p.ttd}" alt="TTD">` : `<span class="empty-prev">Belum ada TTD</span>`;
  document.getElementById('prev-stempel').innerHTML = p.stempel ? `<img src="${p.stempel}" alt="Stempel">` : `<span class="empty-prev">Belum ada stempel</span>`;
}

function renderDropdowns() {
  const opts = state.santri.map(s => `<option value="${s.id}">${s.nama} (${s.halaqah || '-'})</option>`).join('');
  document.getElementById('str-santri').innerHTML = `<option value="">-- Pilih Santri --</option>` + opts;
  document.getElementById('lap-santri').innerHTML = `<option value="">-- Semua Santri --</option>` + opts;

  const halaqahs = [...new Set(state.santri.map(s => s.halaqah).filter(Boolean))];
  const halOpts = `<option value="">Semua Halaqah</option>` + halaqahs.map(h => `<option value="${h}">${h}</option>`).join('');
  ['filter-halaqah', 'abs-halaqah', 'rekap-abs-halaqah'].forEach(id => {
    const el = document.getElementById(id);
    const cur = el.value;
    el.innerHTML = halOpts;
    el.value = cur;
  });
}

function renderDashboard() {
  const today = new Date().toISOString().slice(0, 10);
  document.getElementById('stat-santri').textContent = state.santri.length;
  document.getElementById('stat-hari-ini').textContent = state.setoran.filter(s => s.tanggal === today).length;
  document.getElementById('stat-hadir-hari-ini').textContent = state.absensi.filter(a => a.tanggal === today && a.status === 'H').length;
  const avg = state.setoran.length ? Math.round(state.setoran.reduce((a, b) => a + Number(b.nilai || 0), 0) / state.setoran.length) : 0;
  document.getElementById('stat-rata').textContent = avg;

  const recent = state.setoran.slice(0, 8);
  document.getElementById('recent-setoran-body').innerHTML = recent.length ? recent.map(s => `
    <tr>
      <td>${s.tanggal}</td>
      <td><strong>${s.santri_nama}</strong></td>
      <td><span class="badge badge-${s.jenis === 'Ziyadah' ? 'ziyadah' : s.jenis === 'Murojaah' ? 'murojaah' : 'tasmi'}">${s.jenis}</span></td>
      <td>Juz ${s.juz} • ${s.surah} (${s.ayat_mulai}-${s.ayat_selesai})</td>
      <td><span class="badge ${s.predikat === 'Perlu Mengulang' ? 'badge-ulang' : 'badge-mumtaz'}">${s.predikat} (${s.nilai})</span></td>
    </tr>
  `).join('') : `<tr><td colspan="5" class="empty-cell">Belum ada data setoran.</td></tr>`;
}

function renderSantri() {
  const q = document.getElementById('search-santri').value.toLowerCase();
  const hal = document.getElementById('filter-halaqah').value;
  const filtered = state.santri.filter(s => {
    const matchQ = (s.nama + ' ' + s.nis + ' ' + s.wali).toLowerCase().includes(q);
    const matchH = !hal || s.halaqah === hal;
    return matchQ && matchH;
  });

  document.getElementById('table-santri-body').innerHTML = filtered.length ? filtered.map(s => `
    <tr>
      <td>${s.nis || '-'}</td>
      <td><strong>${s.nama}</strong></td>
      <td>${s.halaqah || '-'}</td>
      <td>${s.pembimbing || '-'}</td>
      <td>${s.target_juz || 30} Juz</td>
      <td>${s.wali || '-'}<br><small style="color:var(--muted)">${s.wa_wali || '-'}</small></td>
      <td class="nowrap">
        <button class="btn btn-outline btn-sm" onclick="openSantriModal('${s.id}')">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteSantri('${s.id}','${(s.nama||'').replace(/'/g,"\\'")}')">🗑️</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="7" class="empty-cell">Belum ada data santri. Klik "+ Tambah Santri" atau "Unggah CSV".</td></tr>`;
}

function renderSetoran() {
  const q = document.getElementById('search-setoran').value.toLowerCase();
  const jenis = document.getElementById('filter-jenis').value;
  const filtered = state.setoran.filter(s => {
    const matchQ = (s.santri_nama + ' ' + s.surah + ' ' + s.catatan).toLowerCase().includes(q);
    const matchJ = !jenis || s.jenis === jenis;
    return matchQ && matchJ;
  });

  document.getElementById('table-setoran-body').innerHTML = filtered.length ? filtered.map(s => `
    <tr>
      <td class="nowrap">${s.tanggal}</td>
      <td><strong>${s.santri_nama}</strong><br><small style="color:var(--muted)">${s.ustadz || ''}</small></td>
      <td><span class="badge badge-${s.jenis === 'Ziyadah' ? 'ziyadah' : s.jenis === 'Murojaah' ? 'murojaah' : 'tasmi'}">${s.jenis}</span></td>
      <td>Juz ${s.juz} • ${s.surah}<br><small style="color:var(--muted)">Ayat ${s.ayat_mulai}–${s.ayat_selesai} ${s.catatan ? '• ' + s.catatan : ''}</small></td>
      <td><strong>${s.nilai}</strong><br><small>${s.predikat}</small></td>
      <td class="nowrap">
        <button class="btn btn-wa btn-sm" title="Kirim WA Wali" onclick="kirimWA('${s.id}')">WA</button>
        <button class="btn btn-outline btn-sm" onclick="editSetoran('${s.id}')">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="deleteSetoran('${s.id}')">🗑️</button>
      </td>
    </tr>
  `).join('') : `<tr><td colspan="6" class="empty-cell">Belum ada riwayat setoran.</td></tr>`;
}

function renderLaporan() {
  const sntId = document.getElementById('lap-santri').value;
  const dari = document.getElementById('lap-dari').value;
  const sampai = document.getElementById('lap-sampai').value;

  document.getElementById('kop-periode').textContent = (dari || sampai) ? `Periode: ${dari || '...'} s/d ${sampai || '...'}` : 'Semua Periode';

  const infoEl = document.getElementById('lap-info-santri');
  if (sntId) {
    const s = state.santri.find(x => String(x.id) === String(sntId));
    infoEl.innerHTML = s ? `<strong>Nama Santri:</strong> ${s.nama} (${s.nis || '-'}) &nbsp;|&nbsp; <strong>Halaqah:</strong> ${s.halaqah || '-'} &nbsp;|&nbsp; <strong>Target:</strong> ${s.target_juz || 30} Juz` : '';
  } else {
    infoEl.innerHTML = '';
  }

  const filtered = state.setoran.filter(x => {
    if (sntId && String(x.santri_id) !== String(sntId)) return false;
    if (dari && x.tanggal < dari) return false;
    if (sampai && x.tanggal > sampai) return false;
    return true;
  });

  document.getElementById('table-laporan-body').innerHTML = filtered.length ? filtered.map((s, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${s.tanggal}</td>
      <td>${s.santri_nama}</td>
      <td>${s.jenis}</td>
      <td>${s.juz}</td>
      <td>${s.surah} (${s.ayat_mulai}-${s.ayat_selesai})</td>
      <td>${s.predikat} (${s.nilai})</td>
      <td>${s.catatan || '-'}</td>
    </tr>
  `).join('') : `<tr><td colspan="8" class="empty-cell">Tidak ada data pada filter ini.</td></tr>`;
}

// === SIMPAN PENGATURAN ===
async function savePengaturanLembaga() {
  setBtnLoading('btn-save-lembaga', true, 'Menyimpan...');
  try {
    state.pengaturan.nama_lembaga = document.getElementById('cfg-lembaga').value.trim();
    state.pengaturan.alamat_lembaga = document.getElementById('cfg-alamat').value.trim();
    state.pengaturan.kepala_tahfidz = document.getElementById('cfg-kepala').value.trim();

    await gasPost({ action: 'save_pengaturan', data: state.pengaturan });
    saveLocal();
    renderPengaturanUI();
    showToast('Pengaturan, logo, TTD & stempel berhasil disimpan!', 'success');
  } finally {
    setBtnLoading('btn-save-lembaga', false);
  }
}

// === STARTUP ===
initStaticControls();
renderAll();
syncFromGAS();