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

  /* ===== Project Detail Modal & Documentation Gallery ===== */
  var PROJECTS = {
    'virtual-guide': {
      title: 'Virtual Guide Pekon Margodadi',
      stamp: 'SKRIPSI / PKM',
      cat: 'Proyek Nyata • Pekon Margodadi, Ambarawa, Pringsewu',
      desc: 'Chatbot layanan informasi publik dan direktori potensi UMKM berbasis Retrieval-Augmented Generation (RAG) untuk Pekon Margodadi, Ambarawa, Pringsewu. Terhubung ke portal web desa dan WhatsApp warga melalui WAHA, serta dilengkapi dashboard operator untuk memantau percakapan dan mengambil alih respons (human-in-the-loop).',
      evidenceTitle: 'Arsitektur & Implementasi Lapangan',
      evidenceStatus: 'Diterapkan & Dikembangkan',
      flow: ['Warga (Web / WA)', 'WAHA API', 'RAG (pgvector)', 'Dashboard HITL'],
      points: [
        '<b>Portal Layanan &amp; Direktori UMKM:</b> Membantu warga menelusuri syarat administrasi (SKU, SKTM, e-KTP, domisili) sekaligus menampilkan potensi UMKM lokal Pekon Margodadi.',
        '<b>Dashboard Monitoring Human-in-the-Loop:</b> Memantau analitik percakapan portal web dan WhatsApp serta antrean eskalasi agar operator pekon dapat mengambil alih balasan secara langsung.',
        '<b>Pengabdian &amp; Serah Terima Pekon:</b> Telah disosialisasikan dan diserahterimakan di Balai Desa serta Kantor Pelayanan Administrasi Pekon Margodadi (Oktober–November 2026), sekaligus dikembangkan lebih lanjut sebagai topik skripsi.'
      ],
      media: [
        { src: 'assets/img/projects/01-virtual-guide-margodadi/portal-layanan-pekon-margodadi.webp', w: 1280, h: 740, caption: 'Portal Layanan Cerdas Pekon Margodadi' },
        { src: 'assets/img/projects/01-virtual-guide-margodadi/dashboard-monitoring-hitl-rag.webp', w: 1280, h: 736, caption: 'Dashboard Monitoring AI RAG & Antrean HITL' },
        { src: 'assets/img/projects/01-virtual-guide-margodadi/sosialisasi-pkm-pekon-margodadi.webp', w: 1280, h: 720, caption: 'Sosialisasi Sistem kepada Perangkat Desa' },
        { src: 'assets/img/projects/01-virtual-guide-margodadi/foto-bersama-perangkat-pekon.webp', w: 1280, h: 720, caption: 'Dokumentasi Tim & Perangkat Pekon Margodadi' },
        { src: 'assets/img/projects/01-virtual-guide-margodadi/serah-terima-sistem-kantor-pekon.webp', w: 1280, h: 960, caption: 'Serah Terima di Kantor Pelayanan Administrasi' },
        { src: 'assets/img/projects/01-virtual-guide-margodadi/dokumentasi-serah-terima-pekon.webp', w: 1280, h: 960, caption: 'Penyerahan Portal Virtual Guide Pekon Margodadi' }
      ],
      stack: ['React', 'Laravel', 'PostgreSQL', 'pgvector', 'WAHA'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'persuratan-rsba': {
      title: 'Sistem Persuratan RS Bintang Amin (PKCS#12)',
      stamp: 'KP / RSBA',
      cat: 'Proyek Nyata • Kerja Praktik RS Bintang Amin',
      desc: 'Pengembangan dan integrasi sistem persuratan Rumah Sakit Bintang Amin dengan pengamanan sertifikat digital PKCS#12. Dilengkapi portal verifikasi keaslian dokumen resmi melalui pemindaian QR Code, input kode hash QR, maupun unggah berkas PDF.',
      evidenceTitle: 'Alur Pengamanan & Verifikasi Surat',
      evidenceStatus: 'Terintegrasi',
      flow: ['Pembuatan Surat', 'Penandatanganan PKCS#12', 'QR & Hash Dokumen', 'Portal Verifikasi RSBA'],
      points: [
        '<b>Keamanan Sertifikat PKCS#12:</b> Menerapkan mekanisme penandatanganan digital berbasis PKCS#12 untuk menjaga keabsahan dan integritas dokumen persuratan rumah sakit.',
        '<b>Verifikasi Multi-Metode:</b> Menyediakan halaman verifikasi publik RS Bintang Amin yang mendukung pemindaian QR Code kamera, input kode hash QR, serta validasi langsung dari unggahan berkas PDF.',
        '<b>Integrasi Sistem Instansi:</b> Menyelaraskan alur pengesahan surat internal dengan modul verifikasi digital agar pengecekan dokumen berlangsung cepat dan akurat.'
      ],
      media: [
        { src: 'assets/img/projects/02-persuratan-rsba-pkcs12/portal-verifikasi-surat-rsba-pkcs12.webp', w: 1280, h: 738, caption: 'Portal Verifikasi Keaslian Surat Digital RS Bintang Amin' }
      ],
      stack: ['PKCS#12', 'QR Verification', 'PDF Digital', 'System Integration'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'display-antrian-rs': {
      title: 'Display Antrian & Ruang RS Bintang Amin',
      stamp: 'SISTEM RS',
      cat: 'Proyek Nyata • RS Bintang Amin',
      desc: 'Pengembangan sistem display informasi rumah sakit untuk layar publik dengan kontrol terpadu pada satu dashboard admin dan tampilan multi-view, mencakup rekapitulasi ketersediaan kamar rawat inap, jadwal tindakan kamar operasi, serta sinkronisasi cache data BPJS.',
      evidenceTitle: 'Arsitektur Kontrol Multi-View',
      evidenceStatus: 'Multi-View Aktif',
      flow: ['1 Admin Panel', 'Mapping Display & IP', 'Cache & Jadwal RSBA', 'Layar Multi-View'],
      points: [
        '<b>Kontrol Terpadu 1 Dashboard:</b> Mengelola perangkat monitor terdaftar (ID display dan IP Armbian), memetakan konten tiap layar, memantau data cache BPJS, log audit, dan pengaturan ruangan custom.',
        '<b>Display Ketersediaan Kamar Rawat Inap:</b> Menampilkan rekapitulasi total tempat tidur, jumlah terisi, dan kamar tersedia secara real-time di area publik rumah sakit.',
        '<b>Display Jadwal Kamar Operasi:</b> Menyajikan status tindakan operasi pasien (Menunggu, Berjalan, Selesai) per ruang OK dengan penyamaran nama pasien demi privasi.'
      ],
      media: [
        { src: 'assets/img/projects/03-display-antrian-rs/display-ketersediaan-kamar-rsba.webp', w: 1280, h: 732, caption: 'Display Publik Ketersediaan Kamar Rawat Inap RSBA' },
        { src: 'assets/img/projects/03-display-antrian-rs/display-jadwal-kamar-operasi-rsba.webp', w: 1280, h: 732, caption: 'Display Jadwal & Status Kamar Operasi 1' },
        { src: 'assets/img/projects/03-display-antrian-rs/panel-admin-mapping-monitor-rsba.webp', w: 1280, h: 856, caption: 'Display Monitor Admin Panel & Pemetaan Konten' }
      ],
      stack: ['Laravel 12', 'Livewire', 'Multi-View Display', 'BPJS Cache', 'Armbian'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'kotak-sampah-iot': {
      title: 'Kotak Sampah Pintar IoT Ponpes Al-Asy\'ariah',
      stamp: 'IoT / PKM',
      cat: 'Proyek Nyata • PKM DIPA FT Universitas Lampung',
      desc: 'Pengembangan sistem tempat sampah otomatis berbasis IoT yang terkoneksi internet untuk mendukung pemberdayaan pengelola lingkungan di Pondok Pesantren Al-Asy\'ariah Margodadi, Pringsewu.',
      evidenceTitle: 'Implementasi & Penyerahan Lapangan',
      evidenceStatus: 'Diserahterimakan',
      flow: ['Sensor Ultrasonik', 'Node Mikrokontroler', 'Konektivitas Internet', 'Pemantauan Kapasitas'],
      points: [
        '<b>Deteksi Otomatis Berbasis Sensor:</b> Menggunakan sensor ultrasonik pada unit kotak sampah untuk mendeteksi objek dan kondisi kapasitas secara otomatis.',
        '<b>Konektivitas IoT:</b> Menghubungkan perangkat tempat sampah ke jaringan internet guna mendukung pemantauan pengelolaan sampah lingkungan pesantren.',
        '<b>Pemberdayaan Lingkungan Pesantren:</b> Diserahterimakan dan disosialisasikan bersama pengasuh serta santri Ponpes Al-Asy\'ariah Margodadi dalam program PKM Fakultas Teknik Universitas Lampung.'
      ],
      media: [
        { src: 'assets/img/projects/04-kotak-sampah-iot-ponpes/penyerahan-kotak-sampah-iot-ponpes.webp', w: 1280, h: 1706, caption: 'Serah Terima Kotak Sampah Pintar IoT di Ponpes Al-Asy\'ariah' },
        { src: 'assets/img/projects/04-kotak-sampah-iot-ponpes/dokumentasi-pkm-ponpes-al-asyariah.webp', w: 1280, h: 1706, caption: 'Dokumentasi Tim PKM FT Unila Bersama Pimpinan Pondok' },
        { src: 'assets/img/projects/04-kotak-sampah-iot-ponpes/foto-bersama-santri-ponpes-margodadi.webp', w: 1280, h: 1706, caption: 'Foto Bersama Santri Ponpes Al-Asy\'ariah Margodadi' }
      ],
      stack: ['IoT', 'Sensor Ultrasonik', 'Mikrokontroler', 'Konektivitas Web'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'smart-farming-surya': {
      title: 'Smart Farming Energi Surya Desa Margodadi',
      stamp: 'IoT / SURYA',
      cat: 'Proyek Nyata • PKM Unggulan Universitas Lampung',
      desc: 'Pengembangan sistem irigasi otomatis berbasis teknologi smart farming bertenaga panel surya untuk mendukung ketahanan pangan dan pemanfaatan energi bersih pada Kelompok Tani di Desa Margodadi, Kabupaten Pringsewu.',
      evidenceTitle: 'Implementasi Energi Surya & Uji Lapangan',
      evidenceStatus: 'Uji Lapangan & Sosialisasi',
      flow: ['Panel Surya & Controller', 'Baterai DC 12V', 'Kontrol Irigasi', 'Lahan Kelompok Tani'],
      points: [
        '<b>Catu Daya Energi Surya Mandiri:</b> Memanfaatkan panel surya, solar charge controller, MCB proteksi DC, dan baterai 12V agar sistem irigasi tetap berjalan di area lahan tanpa listrik PLN.',
        '<b>Otomasi Irigasi Lahan:</b> Mengintegrasikan modul pengendali untuk mengatur penyaluran air irigasi secara otomatis bagi lahan pertanian kelompok tani.',
        '<b>Sosialisasi & Pengujian Lapangan:</b> Diuji langsung bersama tim PKM LPPM Universitas Lampung dan disosialisasikan kepada Kelompok Tani Margodadi Farm (Agustus 2026).'
      ],
      media: [
        { src: 'assets/img/projects/05-smart-farming-surya-margodadi/panel-surya-smart-farming-margodadi.webp', w: 1280, h: 960, caption: 'Unit Panel Surya, Box Controller & Baterai DC di Lahan' },
        { src: 'assets/img/projects/05-smart-farming-surya-margodadi/pengujian-controller-irigasi-surya.webp', w: 1280, h: 960, caption: 'Pengujian Rangkaian Controller & Tegangan di Lapangan' },
        { src: 'assets/img/projects/05-smart-farming-surya-margodadi/sosialisasi-kelompok-tani-margodadi.webp', w: 1280, h: 960, caption: 'Demonstrasi Alat Bersama Kelompok Tani Margodadi' },
        { src: 'assets/img/projects/05-smart-farming-surya-margodadi/tim-pkm-smart-farming-margodadi.webp', w: 1280, h: 960, caption: 'Tim Pengabdian LPPM Unila di Margodadi Farm' }
      ],
      stack: ['IoT', 'Panel Surya', 'Solar Charge Controller', 'Otomasi Irigasi'],
      links: [{ text: 'Diskusikan Proyek', url: '#kontak', primary: true }]
    },
    'tiket-ttd-elektro': {
      title: 'SiTeJo — Tiket Tanda Tangan Jurusan Teknik Elektro',
      stamp: 'MATAKULIAH',
      cat: 'Proyek Matakuliah • Jurusan Teknik Elektro Unila',
      desc: 'Sistem informasi ticketing digital untuk pengajuan, peninjauan, dan persetujuan surat yang membutuhkan tanda tangan dosen di Jurusan Teknik Elektro Universitas Lampung, dilengkapi fitur verifikasi nomor surat.',
      evidenceTitle: 'Alur Pengajuan & Persetujuan Multi-Peran',
      evidenceStatus: 'Studi Kasus Akademik',
      flow: ['Mahasiswa Buat Tiket', 'Tinjauan & ACC Dosen', 'Admin Proses Prioritas', 'Verifikasi Nomor Surat'],
      points: [
        '<b>Dashboard Mahasiswa:</b> Memudahkan pengajuan tiket surat baru serta pemantauan status secara terstruktur (Menunggu, Sedang Ditinjau, Disetujui, Ditolak, hingga Selesai).',
        '<b>Panel Tinjauan Dosen:</b> Menyajikan daftar tiket yang memerlukan perhatian dan persetujuan tanda tangan dari dosen pembimbing maupun penguji.',
        '<b>Dashboard Admin &amp; Verifikasi Surat:</b> Mengelompokkan tiket berdasarkan tingkat prioritas (Tinggi, Sedang, Rendah) dan menyediakan fitur publik verifikasi nomor surat.'
      ],
      media: [
        { src: 'assets/img/projects/06-tiket-ttd-teknik-elektro/halaman-utama-sitejo-teknik-elektro.webp', w: 1280, h: 736, caption: 'Halaman Utama SiTeJo & Verifikasi Nomor Surat' },
        { src: 'assets/img/projects/06-tiket-ttd-teknik-elektro/dashboard-mahasiswa-sitejo.webp', w: 1280, h: 730, caption: 'Dashboard Mahasiswa — Pengajuan & Status Tiket' },
        { src: 'assets/img/projects/06-tiket-ttd-teknik-elektro/dashboard-dosen-sitejo.webp', w: 1280, h: 726, caption: 'Dashboard Dosen — Tinjauan Tiket Menunggu' },
        { src: 'assets/img/projects/06-tiket-ttd-teknik-elektro/dashboard-admin-sitejo.webp', w: 1280, h: 732, caption: 'Dashboard Admin — Pemrosesan Berdasarkan Prioritas' }
      ],
      stack: ['Ticketing System', 'Multi-Role RBAC', 'Verifikasi Surat'],
      links: [{ text: 'Tanya Detail Proyek', url: '#kontak', primary: true }]
    },
    'ecommerce-beutify': {
      title: 'E-Commerce Beutify (Beauty Store)',
      stamp: 'MATAKULIAH',
      cat: 'Proyek Matakuliah • E-Commerce Penjualan Kosmetik',
      desc: 'Aplikasi web e-commerce penjualan produk kosmetik dan skincare (Beutify Beauty Store) yang menyediakan etalase pencarian produk, manajemen akun pelanggan, sistem voucher promo, serta panel administrator toko terpusat.',
      evidenceTitle: 'Fitur Etalase & Manajemen Toko',
      evidenceStatus: 'Studi Kasus Akademik',
      flow: ['Katalog & Pencarian', 'Akun & Voucher Promo', 'Pesanan Pelanggan', 'Dashboard Admin'],
      points: [
        '<b>Etalase Kosmetik &amp; Pencarian:</b> Menampilkan daftar produk berdasarkan merek dan kategori skincare/makeup dengan fitur pencarian cepat serta banner promosi.',
        '<b>Manajemen Katalog Skala Penuh:</b> Panel admin mengelola lebih dari 100 entri produk beserta relasi merek, kategori, dan voucher diskon.',
        '<b>Pengelolaan Pesanan &amp; Laporan:</b> Menyediakan ringkasan pesanan masuk, manajemen pengguna, rekap pendapatan, dan laporan penjualan toko.'
      ],
      media: [
        { src: 'assets/img/projects/07-ecommerce-beutify/etalase-ecommerce-beutify.webp', w: 1280, h: 742, caption: 'Halaman Etalase & Pencarian Produk Beutify' },
        { src: 'assets/img/projects/07-ecommerce-beutify/dashboard-admin-beutify.webp', w: 1280, h: 736, caption: 'Dashboard Admin — Kelola Produk, Merek, Voucher & Pesanan' }
      ],
      stack: ['E-Commerce', 'Katalog Produk', 'Voucher System', 'Admin Dashboard'],
      links: [{ text: 'Tanya Detail Proyek', url: '#kontak', primary: true }]
    },
    'tracking-jasa-perbaikan': {
      title: 'HIRAWR — Pencatatan & Tracking Jasa Perbaikan',
      stamp: 'MATAKULIAH',
      cat: 'Proyek Matakuliah • Layanan Servis Elektronik',
      desc: 'Sistem layanan penjualan elektronik sekaligus pencatatan dan pelacakan order jasa perbaikan perangkat (laptop, komputer, dan smartphone) yang menghubungkan pelanggan, admin penugasan, dan teknisi.',
      evidenceTitle: 'Alur Work Order & Pelacakan Servis',
      evidenceStatus: 'Studi Kasus Akademik',
      flow: ['Order Layanan Pelanggan', 'Admin Cek & Pembayaran', 'Penugasan Teknisi', 'Tracking Work Order'],
      points: [
        '<b>Portal Layanan &amp; Katalog Servis:</b> Menampilkan layanan perbaikan laptop, komputer, dan smartphone beserta sistem registrasi dan login pelanggan.',
        '<b>Dashboard Admin Terpadu:</b> Mengelola statistik pemesanan, konfirmasi pembayaran, rekap pemasukan, log aktivitas, dan penugasan order ke teknisi.',
        '<b>Panel Kerja Teknisi:</b> Halaman khusus teknisi untuk menerima daftar work order yang ditugaskan dan memperbarui progres pengerjaan servis.'
      ],
      media: [
        { src: 'assets/img/projects/08-tracking-jasa-perbaikan/halaman-utama-hirawr-servis.webp', w: 1280, h: 734, caption: 'Halaman Utama Layanan Elektronik & Jasa Perbaikan HIRAWR' },
        { src: 'assets/img/projects/08-tracking-jasa-perbaikan/dashboard-admin-jasa-perbaikan.webp', w: 1280, h: 734, caption: 'Dashboard Admin — Penugasan Teknisi & Rekap Pemasukan' },
        { src: 'assets/img/projects/08-tracking-jasa-perbaikan/dashboard-teknisi-work-order.webp', w: 1280, h: 732, caption: 'Dashboard Teknisi — Daftar Pesanan & Work Orders' }
      ],
      stack: ['Laravel', 'Admin Panel', 'Teknisi Work Order', 'Tracking Status'],
      links: [{ text: 'Tanya Detail Proyek', url: '#kontak', primary: true }]
    }
  };

  var modal = document.getElementById('project-modal');
  var modalBackdrop = document.getElementById('modal-backdrop');
  var modalCloseBtn = document.getElementById('modal-close-btn');
  var modalStamp = document.getElementById('modal-stamp');
  var modalCat = document.getElementById('modal-cat');
  var modalContent = document.getElementById('modal-content');
  var lastFocusedEl = null;

  var lightbox = document.getElementById('img-lightbox');
  var lightboxBackdrop = document.getElementById('lightbox-backdrop');
  var lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var currentMediaList = [];
  var currentMediaIndex = 0;
  var lastGalleryTrigger = null;

  function updateLightboxView() {
    if (!currentMediaList.length || !lightboxImg) return;
    var item = currentMediaList[currentMediaIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || 'Dokumentasi proyek';
    if (lightboxCaption) lightboxCaption.textContent = item.caption || '';
    if (lightboxCounter) lightboxCounter.textContent = (currentMediaIndex + 1) + ' / ' + currentMediaList.length;
    var single = currentMediaList.length <= 1;
    if (lightboxPrev) lightboxPrev.hidden = single;
    if (lightboxNext) lightboxNext.hidden = single;
  }

  function openLightbox(mediaList, index, triggerEl) {
    if (!lightbox || !mediaList || !mediaList.length) return;
    currentMediaList = mediaList;
    currentMediaIndex = index || 0;
    lastGalleryTrigger = triggerEl || document.activeElement;
    updateLightboxView();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    if (lightboxImg) lightboxImg.src = '';
    if (lastGalleryTrigger && typeof lastGalleryTrigger.focus === 'function') {
      lastGalleryTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!currentMediaList.length) return;
    currentMediaIndex = (currentMediaIndex + delta + currentMediaList.length) % currentMediaList.length;
    updateLightboxView();
  }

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

    var galleryHtml = '';
    if (p.media && p.media.length) {
      galleryHtml = '<div class="modal-gallery">' +
        '<div class="gallery-head"><b>Dokumentasi &amp; Tangkapan Layar</b><span>' + p.media.length + ' foto (klik untuk perbesar)</span></div>' +
        '<div class="gallery-grid">' +
        p.media.map(function (item, idx) {
          return '<button type="button" class="gallery-item" data-media-index="' + idx + '">' +
            '<span class="gallery-thumb"><img src="' + item.src + '" alt="' + item.caption + '" loading="lazy" decoding="async"></span>' +
            '<span class="gallery-caption">' + item.caption + '</span>' +
          '</button>';
        }).join('') +
        '</div>' +
      '</div>';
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
      galleryHtml +
      '<div class="modal-footer">' +
        stackHtml +
        linksHtml +
      '</div>';

    modalContent.querySelectorAll('.gallery-item').forEach(function (gBtn) {
      gBtn.addEventListener('click', function () {
        var idx = parseInt(gBtn.getAttribute('data-media-index'), 10) || 0;
        openLightbox(p.media, idx, gBtn);
      });
    });

    modalContent.querySelectorAll('.modal-dismiss-btn').forEach(function (btnEl) {
      btnEl.addEventListener('click', closeModal);
    });

    modalContent.querySelectorAll('a[href^="#"]').forEach(function (a) {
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
    closeLightbox();
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.grid .paper[data-project]').forEach(function (card) {
    var id = card.getAttribute('data-project');
    card.addEventListener('click', function (e) {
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

  document.querySelectorAll('.grid .paper .links a').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });

  window.addEventListener('keydown', function (e) {
    if (lightbox && lightbox.classList.contains('open')) {
      if (e.key === 'Escape') { closeLightbox(); return; }
      if (e.key === 'ArrowLeft') { stepLightbox(-1); return; }
      if (e.key === 'ArrowRight') { stepLightbox(1); return; }
    }
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();
