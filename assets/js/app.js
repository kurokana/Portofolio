(function () {
  var d = document.documentElement, lamp = document.getElementById('lamp'), KEY = 'faisal-night';
  function setNight(n) {
    d.toggleAttribute('data-night', n);
    var tc = document.querySelector('meta[name=theme-color]');
    if (tc) tc.content = n ? '#0D1614' : '#2B5A4E';
    if (lamp) {
      lamp.setAttribute('aria-pressed', n);
      lamp.querySelector('span').textContent = n ? 'Matikan lampu' : 'Nyalakan lampu';
    }
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setNight(saved ? saved === '1' : matchMedia('(prefers-color-scheme: dark)').matches);
  if (lamp) lamp.addEventListener('click', function () {
    var n = !d.hasAttribute('data-night');
    setNight(n);
    try { localStorage.setItem(KEY, n ? '1' : '0'); } catch (e) {}
  });
  var btn = document.getElementById('copy-mail');
  if (btn) btn.addEventListener('click', function () {
    var label = btn.textContent;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(btn.dataset.mail).then(function () {
      btn.textContent = 'Tersalin';
      setTimeout(function () { btn.textContent = label; }, 1600);
    }, function () {});
  });
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  var coarse = matchMedia('(pointer: coarse)').matches, hint = document.getElementById('note-hint');
  if (coarse && hint) hint.textContent = 'Catatan tempel ini interaktif. Coba ketuk salah satunya.';
  document.querySelectorAll('.note').forEach(function (n) {
    if (coarse) {
      n.addEventListener('click', function () { n.classList.remove('wig'); void n.offsetWidth; n.classList.add('wig'); });
      return;
    }
    var x = 0, yy = 0, sx = 0, sy = 0;
    n.addEventListener('pointerdown', function (e) {
      sx = e.clientX - x; sy = e.clientY - yy;
      n.setPointerCapture(e.pointerId);
      n.classList.add('drag');
    });
    n.addEventListener('pointermove', function (e) {
      if (!n.classList.contains('drag')) return;
      x = e.clientX - sx; yy = e.clientY - sy;
      n.style.translate = x + 'px ' + yy + 'px';
    });
    n.addEventListener('pointerup', function () { n.classList.remove('drag'); });
    n.addEventListener('pointercancel', function () { n.classList.remove('drag'); });
  });

  /* ===== Project Detail Modal Data ===== */
  var PROJECTS = {
    'virtual-guide': {
      title: 'Virtual Guide Pekon Margodadi',
      stamp: 'SKRIPSI',
      cat: 'Skripsi & PkM-Ins • Universitas Lampung',
      desc: 'Sistem asisten virtual berbasis Retrieval-Augmented Generation (RAG) untuk melayani informasi publik di Pekon Margodadi. Terintegrasi ke portal web dan WhatsApp warga melalui WAHA, serta dilengkapi dashboard admin untuk memantau obrolan dan mengambil alih respons secara langsung (human-in-the-loop).',
      evidenceTitle: 'Arsitektur & Implementasi',
      evidenceStatus: 'Diuji di Lapangan',
      flow: ['Warga (Web / WA)', 'WAHA API', 'RAG (pgvector)', 'Admin Handoff'],
      points: [
        '<b>Pencarian Dokumen Layanan (RAG):</b> Mengindeks peraturan desa (Perdes), alur administrasi surat, dan panduan layanan publik agar jawaban tetap mengacu pada sumber resmi pekon.',
        '<b>Mekanisme Human Handoff:</b> Admin dapat memantau percakapan secara terpusat di dashboard dan langsung mengambil alih balasan WhatsApp warga saat pertanyaan membutuhkan penanganan staf.',
        '<b>Implementasi PkM-Ins &amp; Skripsi:</b> Layanan telah diserahterimakan dan diuji bersama perangkat desa pada program PkM-Ins Margodadi (September 2026), sementara modul monitoring terus dikembangkan untuk skripsi.'
      ],
      stack: ['React', 'Laravel', 'PostgreSQL', 'pgvector', 'WAHA'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'dms-rs': {
      title: 'Document Management System (DMS)',
      stamp: 'KP',
      cat: 'Kerja Praktik • RS Bintang Amin',
      desc: 'Pengembangan dan integrasi Document Management System (DMS) untuk pengelolaan arsip rekam medis rumah sakit. Berperan sebagai System Integrator untuk memastikan alur unggah berkas, indeks nomor rekam medis, dan kontrol akses antar unit berjalan selaras.',
      evidenceTitle: 'Alur Integrasi & Lingkup Kerja',
      evidenceStatus: 'Selesai Agustus 2026',
      flow: ['Input Berkas Pasien', 'Indeks Rekam Medis', 'Kontrol Akses (RBAC)', 'Akses Unit Terkait'],
      points: [
        '<b>Digitalisasi &amp; Indeks Terpusat:</b> Menyatukan pengarsipan berkas berbasis nomor rekam medis agar dokumen pasien lebih mudah ditelusuri dan meminimalkan risiko tercecer.',
        '<b>Pembatasan Akses Berbasis Peran:</b> Mengatur visibilitas dokumen sesuai hak akses masing-masing unit layanan dan petugas rekam medis yang berwenang.',
        '<b>Integrasi Antar Modul:</b> Menjembatani alur data antar komponen sistem serta memverifikasi kelancaran proses bersama tim IT RS Bintang Amin (selesai Agustus 2026).'
      ],
      stack: ['System Integration', 'REST API', 'Laravel', 'MySQL', 'RBAC'],
      links: [{ text: 'Hubungi untuk Detail', url: '#kontak', primary: true }]
    },
    'claude-docx': {
      title: 'Claude File Generator',
      stamp: 'WEB',
      cat: 'Aplikasi Web Client-Side',
      desc: 'Utilitas web yang berjalan penuh di sisi klien (client-side) untuk mengeksekusi skrip JavaScript buatan Claude AI langsung di browser, lalu mengonversi hasilnya menjadi dokumen siap unduh dalam format .docx, .drawio, .csv, maupun .xml tanpa perlu server backend.',
      evidenceTitle: 'Alur Pemrosesan Client-Side',
      evidenceStatus: 'Demo Aktif',
      flow: ['Skrip JS Claude', 'Eksekusi di Browser', 'HTML5 Blob', 'Ekspor .docx / .drawio'],
      points: [
        '<b>Pemrosesan Lokal di Browser:</b> Seluruh proses kompilasi berkas memanfaatkan HTML5 Blob langsung di perangkat pengguna tanpa mengunggah konten ke server eksternal.',
        '<b>Dukungan Multi-Format:</b> Menghasilkan dokumen Word (.docx), diagram Draw.io (.drawio), data tabel (.csv), hingga struktur .xml dalam satu alur kerja.',
        '<b>Akses Web Tanpa Instalasi:</b> Dapat dijalankan langsung lewat browser sebagai alat bantu konversi output kode AI menjadi berkas siap pakai.'
      ],
      stack: ['JavaScript', 'docx', 'HTML5 Blob'],
      links: [
        { text: 'Buka Demo ↗', url: 'http://claudedocx.prakpksi.my.id', primary: true },
        { text: 'Lihat Kode ↗', url: 'https://github.com/kurokana/Claude-File-Generator', primary: false }
      ]
    },
    'smartplants': {
      title: 'SmartPlants IoT Platform',
      stamp: 'IoT',
      cat: 'IoT & Dashboard Pemantauan',
      desc: 'Platform pemantauan dan penyiraman tanaman otomatis berbasis mikrokontroler ESP8266/ESP32. Menggabungkan pembacaan kelembapan tanah, suhu dan kelembapan udara (DHT22), serta sensor warna daun (TCS3200) yang terhubung ke dashboard web Laravel.',
      evidenceTitle: 'Arsitektur Telemetri & Kontrol',
      evidenceStatus: 'Hardware & Web Terintegrasi',
      flow: ['ESP32/8266 + Sensor', 'Sinkronisasi Data', 'Dashboard Laravel', 'Kontrol Relay Pompa'],
      points: [
        '<b>Otomasi Penyiraman:</b> Pompa air dikendalikan melalui modul relay berdasarkan ambang batas kelembapan tanah yang dibaca sensor.',
        '<b>Pemantauan Kondisi Daun &amp; Lingkungan:</b> Mengumpulkan data suhu dan kelembapan udara dari DHT22 serta pembacaan nilai RGB daun dari TCS3200 sebagai indikator awal kondisi tanaman.',
        '<b>Dashboard Kontrol Web:</b> Menyajikan riwayat data sensor dan opsi kendali pompa jarak jauh melalui antarmuka Laravel dan basis data MySQL.'
      ],
      stack: ['C++', 'ESP32 / ESP8266', 'Laravel', 'MySQL', 'Tailwind'],
      links: [
        { text: 'Lihat Kode ↗', url: 'https://github.com/kurokana/SmartPlants-IOT', primary: true }
      ]
    },
    '9drive': {
      title: '9Drive Storage Gateway',
      stamp: 'CLOUD',
      cat: 'Agregasi Penyimpanan Cloud',
      desc: 'Aplikasi web yang menyatukan beberapa akun Google Drive ke dalam satu antarmuka penyimpanan virtual. Berkas dikelola melalui mekanisme pemecahan (chunking) dan distribusi otomatis ke akun yang memiliki sisa kapasitas.',
      evidenceTitle: 'Alur Distribusi & Kuota',
      evidenceStatus: 'Prototipe Fungsional',
      flow: ['Unggah Berkas', 'File Chunking', 'Routing OAuth Akun', 'Ruang Virtual Terpadu'],
      points: [
        '<b>Penggabungan Kuota Multi-Akun:</b> Menampilkan total kapasitas dari beberapa akun Google Drive yang terhubung dalam satu tampilan terpusat.',
        '<b>Chunking &amp; Distribusi Otomatis:</b> Memecah berkas dan menyalurkannya ke node akun dengan sisa ruang penyimpanan yang tersedia.',
        '<b>Antarmuka Pengelolaan Berkas:</b> Dibangun dengan Next.js dan TypeScript untuk memudahkan unggah, penelusuran, dan pemantauan kuota gabungan.'
      ],
      stack: ['TypeScript', 'Next.js', 'Google Drive API', 'OAuth 2.0'],
      links: [
        { text: 'Lihat Kode ↗', url: 'https://github.com/kurokana/9drive', primary: true }
      ]
    },
    'photobioreactor': {
      title: 'IoT Photobioreactor Membran',
      stamp: 'RISET',
      cat: 'Riset • Bioteknologi & IoT',
      desc: 'Sistem instrumentasi dan kendali otomatis untuk riset fotobioreaktor membran pada budidaya mikroalga Chlorella sorokiniana. Memantau parameter kultur secara kontinu dan mengatur siklus pembersihan membran (backwash).',
      evidenceTitle: 'Alur Telemetri & Kontrol Riset',
      evidenceStatus: 'Riset Laboratorium',
      flow: ['Sensor pH, DO & Turbiditas', 'Mikrokontroler', 'MQTT & FastAPI', 'Pompa Backwash'],
      points: [
        '<b>Pemantauan Parameter Kultur:</b> Membaca kondisi pH, kadar oksigen terlarut (DO), dan tingkat kekeruhan (turbiditas) media kultur secara berkala.',
        '<b>Siklus Backwash Otomatis:</b> Mengaktifkan pompa pembersih membran ketika nilai turbiditas melewati ambang batas untuk mengurangi penyumbatan (bio-fouling).',
        '<b>Pencatatan Data Eksperimen:</b> Mengirimkan telemetri sensor melalui protokol MQTT ke backend Python FastAPI guna keperluan analisis riset.'
      ],
      stack: ['C++', 'Python', 'FastAPI', 'MQTT'],
      links: [{ text: 'Diskusikan Riset', url: '#kontak', primary: true }]
    },
    'smartroom': {
      title: 'SmartRoom ESP32',
      stamp: 'FIRMWARE',
      cat: 'Firmware Embedded & FreeRTOS',
      desc: 'Firmware otomasi ruangan berbasis mikrokontroler ESP32 dengan arsitektur FreeRTOS. Mengelola pembacaan sensor lingkungan, penjadwalan berbasis timer interrupt, kontrol relay perangkat listrik, serta komunikasi MQTT secara paralel.',
      evidenceTitle: 'Arsitektur Task & Keandalan',
      evidenceStatus: 'Firmware Aktif',
      flow: ['Task Sensor & Timer', 'Task MQTT & Jaringan', 'Antrean FreeRTOS', 'Kontrol Relay'],
      points: [
        '<b>Pemisahan Task FreeRTOS:</b> Memisahkan eksekusi pembacaan sensor, timer interrupt, dan komunikasi jaringan ke task berbeda agar respons kontrol tetap stabil.',
        '<b>Penjadwalan &amp; Kendali Relay:</b> Mengatur nyala-mati perangkat ruangan baik melalui jadwal otomatis maupun perintah jarak jauh via MQTT.',
        '<b>Arsitektur Non-Blocking:</b> Dirancang agar gangguan koneksi jaringan tidak menghentikan fungsi kontrol utama di sisi mikrokontroler.'
      ],
      stack: ['C++', 'FreeRTOS', 'ESP32', 'MQTT'],
      links: [
        { text: 'Lihat Kode ↗', url: 'https://github.com/kurokana/SmartRoomESP32', primary: true }
      ]
    },
    'segmentasi-citra': {
      title: 'Segmentasi Citra Digital',
      stamp: 'CV',
      cat: 'Pengolahan Citra Digital',
      desc: 'Implementasi pipeline pengolahan citra digital menggunakan Python dan OpenCV untuk mengisolasi objek target dari latar belakang melalui pemisahan ruang warna, thresholding Otsu, penyaringan morfologi, dan ekstraksi fitur.',
      evidenceTitle: 'Tahapan Pipeline Citra',
      evidenceStatus: 'Repositori Publik',
      flow: ['Input Citra RGB', 'Konversi Ruang Warna', 'Otsu Thresholding', 'Morfologi & Fitur'],
      points: [
        '<b>Segmentasi Berbasis Warna:</b> Memisahkan area objek dengan memanfaatkan transformasi ruang warna sebelum proses binerisasi.',
        '<b>Thresholding Adaptif Otsu:</b> Menentukan nilai ambang binerisasi secara otomatis untuk memisahkan objek dari latar belakang.',
        '<b>Pembersihan Morfologi &amp; Ekstraksi Fitur:</b> Mengurangi noise pada hasil segmentasi serta menghitung karakteristik area dan kontur objek.'
      ],
      stack: ['Python', 'OpenCV', 'NumPy'],
      links: [
        { text: 'Lihat Kode ↗', url: 'https://github.com/kurokana/Segmentasi', primary: true }
      ]
    }
  };

  var modal = document.getElementById('project-modal');
  var modalBackdrop = document.getElementById('modal-backdrop');
  var modalCloseBtn = document.getElementById('modal-close-btn');
  var modalStamp = document.getElementById('modal-stamp');
  var modalCat = document.getElementById('modal-cat');
  var modalContent = document.getElementById('modal-content');
  var lastFocusedEl = null;

  function renderModal(p) {
    if (!p) return;
    if (modalStamp) modalStamp.textContent = p.stamp || 'PROYEK';
    if (modalCat) modalCat.textContent = p.cat || '';

    var flowHtml = '';
    if (p.flow && p.flow.length) {
      flowHtml = '<div class="evidence-flow" aria-label="Alur sistem">' +
        p.flow.map(function (step, i) {
          return '<span class="flow-step">' + step + '</span>' +
            (i < p.flow.length - 1 ? '<span class="flow-arrow" aria-hidden="true">→</span>' : '');
        }).join('') +
      '</div>';
    }

    var pointsHtml = '';
    if (p.points && p.points.length) {
      pointsHtml = '<ul class="evidence-points">' +
        p.points.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') +
      '</ul>';
    }

    var stackHtml = '';
    if (p.stack && p.stack.length) {
      stackHtml = '<div class="modal-stack" aria-label="Teknologi yang digunakan">' +
        p.stack.map(function (s) { return '<span>' + s + '</span>'; }).join('') +
      '</div>';
    }

    var linksHtml = '';
    if (p.links && p.links.length) {
      linksHtml = '<div class="modal-actions">' +
        p.links.map(function (lnk) {
          var cls = lnk.primary ? 'btn p' : 'btn';
          var isInternal = lnk.url && lnk.url.charAt(0) === '#';
          var attrs = isInternal ? '' : ' target="_blank" rel="noopener"';
          return '<a class="' + cls + '" href="' + lnk.url + '"' + attrs + '>' + lnk.text + '</a>';
        }).join('') +
        '<button type="button" class="btn modal-dismiss-btn">Tutup</button>' +
      '</div>';
    } else {
      linksHtml = '<div class="modal-actions"><button type="button" class="btn p modal-dismiss-btn">Tutup</button></div>';
    }

    modalContent.innerHTML =
      '<h2 class="modal-title">' + p.title + '</h2>' +
      '<p class="modal-desc">' + p.desc + '</p>' +
      '<div class="evidence-box">' +
        '<div class="evidence-head">' +
          '<b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 12l2 2 4-4M12 2a10 10 0 1010 10A10 10 0 0012 2z"/></svg>' + (p.evidenceTitle || 'Ringkasan Teknis & Alur') + '</b>' +
          '<span class="evidence-status">' + (p.evidenceStatus || 'Selesai') + '</span>' +
        '</div>' +
        flowHtml +
        pointsHtml +
      '</div>' +
      '<div class="modal-footer">' +
        stackHtml +
        linksHtml +
      '</div>';

    // Hook internal close buttons in content
    var dismissBtns = modalContent.querySelectorAll('.modal-dismiss-btn');
    dismissBtns.forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });

    // If there's an internal #kontak link, close modal on click
    var internalLinks = modalContent.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        closeModal();
      });
    });
  }

  function openModal(projectId, triggerEl) {
    var p = PROJECTS[projectId];
    if (!p || !modal) return;
    lastFocusedEl = triggerEl || document.activeElement;
    renderModal(p);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  // Hook all project cards
  document.querySelectorAll('.grid .paper[data-project]').forEach(function (card) {
    var id = card.getAttribute('data-project');
    card.addEventListener('click', function (e) {
      // Don't trigger if clicked directly on an external anchor link inside card
      if (e.target.closest('a')) return;
      openModal(id, card);
    });

    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('a')) return;
        e.preventDefault();
        openModal(id, card);
      }
    });
  });

  // Direct links inside cards stop propagation
  document.querySelectorAll('.grid .paper .links a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();
