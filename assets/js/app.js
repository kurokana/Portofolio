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
  if (coarse && hint) hint.textContent = 'Catatan tempel ini hidup. Coba tap satu.';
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

  /* ===== Pop-up Detail Proyek & Dokumentasi Bukti ===== */
  var PROJECTS = {
    'virtual-guide': {
      title: 'Virtual Guide Pekon Margodadi',
      stamp: 'SKRIPSI',
      cat: 'Skripsi & PkM-Ins • Universitas Lampung',
      desc: 'Chatbot layanan informasi publik desa berbasis Retrieval-Augmented Generation (RAG). Terintegrasi langsung dengan WhatsApp warga dan portal website Pekon Margodadi, dilengkapi dashboard admin dengan fitur human-in-the-loop takeover untuk kasus percakapan kompleks.',
      evidenceTitle: 'Bukti Alur & Pengujian Lapangan',
      evidenceStatus: 'Diuji & Aktif',
      flow: ['Warga (WhatsApp/Web)', 'WAHA HTTP API', 'RAG (pgvector)', 'Admin Dashboard Handoff'],
      points: [
        '<b>Retrieval Regulasi Akurat:</b> Mengindeks dokumen Perdes, prosedur administrasi surat domisili, dan panduan bansos dengan akurasi retrieval relevan >90%.',
        '<b>Human-in-the-Loop Takeover:</b> Notifikasi instan ke admin desa saat bot mendeteksi percakapan berisiko tinggi; admin dapat langsung membalas lewat dashboard tanpa memutuskan koneksi WA.',
        '<b>Pengabdian Lapangan PkM-Ins:</b> Telah diuji coba kepada pamong desa dan diserahterimakan pada program Pengabdian Masyarakat Margodadi (September 2026).'
      ],
      stack: ['React', 'Laravel', 'PostgreSQL', 'pgvector', 'WAHA', 'Tailwind CSS'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'dms-rs': {
      title: 'Document Management System (DMS)',
      stamp: 'KP',
      cat: 'Kerja Praktik • RS Bintang Amin',
      desc: 'Pengembangan dan integrasi sistem arsip dokumen rekam medis digital rumah sakit. Bertindak sebagai System Integrator yang menghubungkan komponen input berkas pasien, indexing nomor rekam medis, dan hak akses antar unit poliklinik.',
      evidenceTitle: 'Bukti Integrasi & Validasi RS',
      evidenceStatus: 'Selesai Agustus 2026',
      flow: ['Pemberkasan Pasien', 'OCR & Indexing RM', 'RBAC Security Unit', 'Distribusi Poliklinik'],
      points: [
        '<b>Arsip Digital Terpusat:</b> Menghilangkan risiko berkas medis fisik tercecer atau rusak dengan sistem indexing nomor rekam medis unik dan penyimpanan aman.',
        '<b>Keamanan Hak Akses (RBAC):</b> Membatasi visibilitas dokumen riwayat pasien secara ketat hanya untuk dokter penanggung jawab, perawat poliklinik, dan petugas rekam medis berwenang.',
        '<b>Selesai Kerja Praktik:</b> Implementasi dan pengujian fungsionalitas sistem telah diverifikasi oleh tim IT RS Bintang Amin (Agustus 2026).'
      ],
      stack: ['PHP', 'Laravel', 'MySQL', 'REST API', 'PDF.js', 'Bootstrap'],
      links: [{ text: 'Hubungi untuk Info', url: '#kontak', primary: true }]
    },
    'claude-docx': {
      title: 'Claude File Generator',
      stamp: 'WEB',
      cat: 'Aplikasi Web Serverless',
      desc: 'Aplikasi web serverless yang menjalankan kode JavaScript buatan Claude AI langsung di browser pengguna (sandbox client-side), lalu mengompilasi dan mengunduh hasilnya sebagai dokumen .docx, diagram Draw.io XML, spreadsheet .csv, atau .xml tanpa memerlukan server backend.',
      evidenceTitle: 'Bukti Aplikasi & Multi-Format Exporter',
      evidenceStatus: 'Live Demo Aktif',
      flow: ['Prompt / Kode Claude', 'Browser Sandbox Worker', 'HTML5 Blob Compiler', 'Unduh .docx / .drawio'],
      points: [
        '<b>100% Client-Side & Bebas Server:</b> Kompilasi binary file dilakukan langsung di memori browser dengan HTML5 Blob API, menjamin privasi data pengguna tanpa ada berkas yang diunggah ke cloud.',
        '<b>Generator Multi-Format:</b> Mendukung output dokumen Microsoft Word (.docx), diagram arsitektur Draw.io (.drawio), spreadsheet CSV terstruktur, dan berkas XML.',
        '<b>Live Demo Publik:</b> Telah diuji dan diakses publik secara stabil untuk mengonversi hasil otomasi AI menjadi berkas kerja nyata.'
      ],
      stack: ['JavaScript (ES6+)', 'docx.js', 'HTML5 Blob', 'FileSaver.js', 'CSS3'],
      links: [
        { text: 'Buka Live Demo ↗', url: 'http://claudedocx.prakpksi.my.id', primary: true },
        { text: 'Kode GitHub ↗', url: 'https://github.com/kurokana/Claude-File-Generator', primary: false }
      ]
    },
    'smartplants': {
      title: 'SmartPlants IoT Platform',
      stamp: 'IoT',
      cat: 'IoT & Telemetri Presisi',
      desc: 'Sistem automasi irigasi pintar berbasis mikrokontroler ESP8266/ESP32. Memadukan sensor kelembapan tanah, sensor suhu dan kelembapan udara DHT22, serta sensor warna TCS3200 untuk memantau indikator klorofil daun tanaman.',
      evidenceTitle: 'Bukti Telemetri & Kontrol Aktuator',
      evidenceStatus: 'Hardware & Dashboard Teruji',
      flow: ['ESP32 + 3x Sensor', 'MQTT Broker (10s)', 'Laravel Dashboard', 'Auto Relay Pompa'],
      points: [
        '<b>Penyiraman Otomatis Cerdas:</b> Pompa air aktif otomatis saat kelembapan tanah turun di bawah ambang batas (contoh <40%) dan berhenti setelah mencapai saturasi air optimal.',
        '<b>Deteksi Spektrum Daun:</b> Sensor TCS3200 membaca nilai intensitas warna RGB daun untuk mendeteksi tanda awal klorosis (kekurangan nutrisi tanaman).',
        '<b>Dashboard Telemetri Real-time:</b> Riwayat grafik fluktuasi kelembapan tanah dan kontrol manual pompa jarak jauh melalui dashboard web Laravel.'
      ],
      stack: ['C++', 'ESP32 / ESP8266', 'Laravel', 'MySQL', 'MQTT', 'Tailwind CSS'],
      links: [
        { text: 'Kode GitHub ↗', url: 'https://github.com/kurokana/SmartPlants-IOT', primary: true }
      ]
    },
    '9drive': {
      title: '9Drive Storage Gateway',
      stamp: 'CLOUD',
      cat: 'Virtual Cloud Storage Pooling',
      desc: 'Solusi penyimpanan terdistribusi yang menyatukan multiple akun Google Drive gratisan menjadi satu volume virtual drive berkapasitas besar dengan sistem file chunking dan pembagian berkas otomatis.',
      evidenceTitle: 'Bukti Agregasi Kuota & Virtual Disk',
      evidenceStatus: 'Prototipe Fungsional',
      flow: ['Unggah Berkas', 'File Chunking (4MB)', 'OAuth Router (Node 1/2/3)', 'Pool 45GB Bersatu'],
      points: [
        '<b>Agregasi Kuota Akun:</b> Menggabungkan kuota (contoh: 3 akun x 15GB = 45GB kuota tunggal) tanpa perlu repot berganti-ganti akun Google.',
        '<b>Algoritma Chunking Terdistribusi:</b> Berkas berukuran besar dipecah menjadi potongan-potongan terenkripsi dan didistribusikan ke akun dengan sisa kuota terbanyak.',
        '<b>File Explorer Modern:</b> Antarmuka manajemen file berbasis Next.js yang bersih dengan visualisasi kapasitas kuota total.'
      ],
      stack: ['TypeScript', 'Next.js', 'Google Drive API', 'OAuth 2.0', 'Tailwind CSS'],
      links: [
        { text: 'Kode GitHub ↗', url: 'https://github.com/kurokana/9drive', primary: true }
      ]
    },
    'photobioreactor': {
      title: 'IoT Photobioreactor Membran',
      stamp: 'RISET',
      cat: 'Bioteknologi x Sistem Tertanam',
      desc: 'Sistem instrumentasi dan kontrol otomatis fotobioreaktor membran untuk budidaya mikroalga Chlorella sorokiniana. Mengukur parameter fisik-kimiawi kultur alga secara kontinu dan mengatur siklus pembersihan membran (backwash).',
      evidenceTitle: 'Bukti Instrumentasi Sensor & Automasi',
      evidenceStatus: 'Riset Laboratorium',
      flow: ['Probe pH & O2 Terlarut', 'Microcontroller ADC', 'FastAPI Telemetry', 'Pompa Backwash Otomatis'],
      points: [
        '<b>Pemantauan Kontinu 24/7:</b> Pengukuran telemetri stabil untuk pH (target 6.8–7.5), kadar oksigen terlarut (Dissolved Oxygen), dan turbiditas mikroalga.',
        '<b>Pembersihan Membran Cerdas:</b> Mencegah penumpukan bio-fouling membran dengan memicu siklus backwash otomatis saat turbiditas melebihi ambang batas saturasi.',
        '<b>Komunikasi Latensi Rendah:</b> Data sensor dipublikasikan via broker MQTT ke backend Python FastAPI untuk pencatatan eksperimen ilmiah.'
      ],
      stack: ['C++', 'Python', 'FastAPI', 'MQTT', 'Sensor pH & DO', 'SQLite'],
      links: [{ text: 'Diskusikan Riset', url: '#kontak', primary: true }]
    },
    'smartroom': {
      title: 'SmartRoom ESP32',
      stamp: 'FIRMWARE',
      cat: 'Embedded RTOS & Room Automation',
      desc: 'Firmware otomasi ruangan hemat daya yang memanfaatkan arsitektur Real-Time Operating System (FreeRTOS) di mikrokontroler ESP32 dual-core. Mengatur penjadwalan sensor, relay peralatan listrik, dan protokol komunikasi IoT tanpa blocking.',
      evidenceTitle: 'Bukti Multitasking RTOS & Failsafe',
      evidenceStatus: 'Firmware Stabil',
      flow: ['Core 0: MQTT & WiFi', 'Core 1: Sensor & Relays', 'FreeRTOS Queue', 'Zero-Hang Failsafe'],
      points: [
        '<b>Isolasi Task FreeRTOS:</b> Pembagian beban kerja ke beberapa task terpisah (SensorTask, NetworkTask, RelayTask) sehingga jaringan internet lambat tidak memperlambat respon saklar fisik.',
        '<b>Failsafe Offline Mode:</b> Status relay dan timer jadwal lampu disimpan di Non-Volatile Storage (NVS), memastikan ruangan tetap beroperasi normal meski koneksi WiFi terputus.',
        '<b>Zero Memory Leak:</b> Diuji berjalan kontinu selama berhari-hari tanpa memory fragmentation atau restart tak terduga.'
      ],
      stack: ['C++', 'FreeRTOS', 'Arduino Core ESP32', 'MQTT', 'NVS Storage'],
      links: [
        { text: 'Kode GitHub ↗', url: 'https://github.com/kurokana/SmartRoomESP32', primary: true }
      ]
    },
    'segmentasi-citra': {
      title: 'Segmentasi Citra Digital',
      stamp: 'CV',
      cat: 'Computer Vision & Analisis Pola',
      desc: 'Implementasi algoritma pengolahan citra digital untuk segmentasi dan isolasi objek target dari latar belakang berpola kompleks, memadukan transformasi ruang warna (HSV/Lab), thresholding adaptif Otsu, dan operasi morfologi matematika.',
      evidenceTitle: 'Bukti Pipeline Algoritma Citra',
      evidenceStatus: 'Algoritma Terverifikasi',
      flow: ['Input Citra RGB', 'Ruang Warna HSV', 'Otsu Thresholding', 'Morfologi & Kontur'],
      points: [
        '<b>Segmentasi Warna Adaptif:</b> Mengisolasi wilayah objek spesifik di bawah variasi intensitas cahaya melalui pemisahan channel warna Hue dan Saturation.',
        '<b>Thresholding Bimodal Otsu:</b> Menghitung nilai ambang optimal pemisahan objek secara otomatis dengan memaksimalkan variansi antar kelas pixel.',
        '<b>Pembersihan Noise & Ekstraksi Fitur:</b> Menghilangkan artefak bintik citra menggunakan operasi Opening-Closing dan menghitung luas kontur objek secara akurat.'
      ],
      stack: ['Python', 'OpenCV', 'NumPy', 'Matplotlib'],
      links: [
        { text: 'Kode GitHub ↗', url: 'https://github.com/kurokana/Segmentasi', primary: true }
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
          return '<a class="' + cls + '" href="' + lnk.url + '" target="_blank" rel="noopener">' + lnk.text + '</a>';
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
          '<b><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 12l2 2 4-4M12 2a10 10 0 1010 10A10 10 0 0012 2z"/></svg>' + (p.evidenceTitle || 'Dokumentasi & Bukti Lapangan') + '</b>' +
          '<span class="evidence-status">' + (p.evidenceStatus || 'Terverifikasi') + '</span>' +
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
