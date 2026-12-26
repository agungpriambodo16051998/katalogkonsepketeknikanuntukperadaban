const catalogData = {
  bab1: {
    label: 'BAB 1: ERA PRA-MEKANIK & MEKANIK',
    subtitle: 'Melahirkan Logika Hitung dan Otomasi Mekanik Awal',
    period: '3000 SM – 1900-an',
    intro:
      'Seiring tumbuhnya kota-kota kuno, perdagangan lintas benua, dan sensus populasi, manusia membutuhkan alat bantu untuk mempercepat kalkulasi serta menekan kesalahan manusia (human error). Bab ini merekam transisi dari alat bantu hitung manual hingga lahirnya konsep mesin terprogram pertama di dunia.',
    items: [
      {
        num: '01',
        title: 'Sempoa Kuno (Abacus)',
        tagline: 'Alat Hitung Pra-Mekanik Pertama',
        caption: 'Artefak: Sempoa Kayu Tradisional (Abacus)',
        image: 'images/abacus.jpg',
        points: [
          'Penemuan kuno berbasis manik-manik geser pada bingkai kayu untuk operasi aritmatika dasar.',
          'Digunakan luas di Mesopotamia, Tiongkok, dan Romawi untuk perdagangan dan administrasi.',
          'Mengubah perhitungan dari hafalan menjadi manipulasi fisik yang cepat, taktis, dan akurat.',
          'Fondasi awal pemahaman nilai tempat dan aritmatika sistematis dalam peradaban manusia.',
        ],
      },
      {
        num: '02',
        title: 'Mesin Analitis Babbage (Analytical Engine)',
        tagline: 'Cikal Bakal Komputer Mekanis Terprogram',
        caption: 'Artefak: Replika Mekanis Analytical Engine (Charles Babbage)',
        image: 'images/analytical-engine.jpg',
        points: [
          'Konsep komputer mekanis pertama yang dirancang oleh Charles Babbage pada abad ke-19.',
          'Memperkenalkan unit pemrosesan (Mill), memori penyimpanan (Store), dan input kartu berlubang.',
          'Dirancang untuk menyelesaikan kalkulasi tabel matematika kompleks secara otomatis tanpa human error.',
          'Menginspirasi Ada Lovelace menulis algoritma pertama, menandai lahirnya era pemrograman.',
        ],
      },
      {
        num: '03',
        title: 'Algoritma Ada Lovelace',
        tagline: 'Programmer Pertama dalam Sejarah Komputasi',
        caption: 'Artefak: Catatan Algoritma Bilangan Bernoulli (1843)',
        image: 'images/ada-lovelace.jpg',
        points: [
          'Menulis instruksi komputasi pertama untuk menghitung bilangan Bernoulli pada Mesin Analitis.',
          'Memiliki visi jauh ke depan bahwa mesin dapat memproses simbol dan musik, bukan sekadar angka.',
          'Meletakkan dasar konsep perulangan (looping) dan logika kondisional dalam pemrograman.',
        ],
      },
      {
        num: '04',
        title: 'Mesin Tabulasi Hollerith',
        tagline: 'Otomasi Pemrosesan Data Skala Nasional',
        caption: 'Artefak: Mesin Tabulasi Kartu Berlubang Herman Hollerith',
        image: 'images/hollerith-tabulator.jpg',
        points: [
          'Memanfaatkan kartu berlubang (punched card) untuk merekam dan membaca data sensus AS 1890.',
          'Memangkas waktu pengolahan data sensus dari sekitar 8 tahun menjadi kurang dari 2 tahun.',
          'Menjadi cikal bakal berdirinya perusahaan komputasi raksasa IBM.',
        ],
      },
    ],
    quote:
      '“Dari manik kayu hingga roda gigi presisi, setiap inovasi mekanik adalah langkah manusia memindahkan beban komputasi dari pikiran ke mesin.”',
  },

  bab2: {
    label: 'BAB 2: ERA ELEKTRONIK & KOMPUTER AWAL',
    subtitle: 'Transisi dari Roda Gigi ke Sinyal Elektronik Berkecepatan Tinggi',
    period: '1940 – 1950-an',
    intro:
      'Kebutuhan kriptografi, balistik, dan kalkulasi ilmiah pada pertengahan abad ke-20 mendorong manusia meninggalkan komponen mekanik yang lambat menuju tabung vakum, logika biner, dan transistor.',
    items: [
      {
        num: '01',
        title: 'Mesin Bombe Alan Turing',
        tagline: 'Terobosan Kriptografi & Komputasi Perang',
        caption: 'Artefak: Replika Mesin Bombe di Bletchley Park',
        image: 'images/turing-bombe.jpg',
        points: [
          'Dirancang untuk membantu memecahkan kode rahasia Enigma selama Perang Dunia II.',
          'Membuktikan kekuatan pemrosesan paralel dan logika matematis terotomatisasi.',
          'Mempercepat perkembangan ilmu komputer teoretis dan konsep Mesin Turing.',
        ],
      },
      {
        num: '02',
        title: 'ENIAC',
        tagline: 'Komputer Elektronik Serba Guna Pertama',
        caption: 'Artefak: Pengoperasian Panel ENIAC (1946)',
        image: 'images/eniac.jpg',
        points: [
          'Menggunakan lebih dari 17.000 tabung vakum dengan bobot sekitar 27 ton.',
          'Mampu melakukan ribuan operasi penjumlahan per detik, jauh melampaui mesin mekanis.',
          'Pemrograman awal dilakukan dengan menyambung ulang kabel fisik dan sakelar.',
        ],
      },
      {
        num: '03',
        title: 'Arsitektur Von Neumann',
        tagline: 'Fondasi Komputer Modern (Stored-Program)',
        caption: 'Diagram: Konsep CPU, Memori, dan I/O',
        image: 'images/von-neumann.jpg',
        points: [
          'Menyatukan data dan instruksi program dalam satu memori utama yang sama.',
          'Terdiri atas unit kontrol, ALU, memori, serta perangkat input dan output.',
          'Menjadi cetak biru hampir seluruh komputer modern hingga hari ini.',
        ],
      },
      {
        num: '04',
        title: 'Penemuan Transistor (1947)',
        tagline: 'Miniaturisasi Pengganti Tabung Vakum',
        caption: 'Artefak: Replika Transistor Point-Contact Pertama',
        image: 'images/transistor.jpg',
        points: [
          'Ditemukan di Bell Labs oleh Bardeen, Brattain, dan Shockley.',
          'Jauh lebih kecil, hemat daya, tahan lama, dan tidak cepat panas dibanding tabung vakum.',
          'Membuka jalan bagi revolusi mikroelektronika dan komputer pribadi.',
        ],
      },
    ],
    quote:
      '“Kecepatan elektron menggantikan gerak mekanik, melahirkan era baru di mana informasi dapat diproses dalam hitungan milidetik.”',
  },

  bab3: {
    label: 'BAB 3: REVOLUSI MIKROPROSESOR & KOMPUTER PERSONAL',
    subtitle: 'Membawa Daya Komputasi dari Laboratorium ke Meja Masyarakat',
    period: '1958 – 1980-an',
    intro:
      'Penemuan sirkuit terpadu (IC) dan mikroprosesor memungkinkan jutaan transistor dipadatkan dalam satu keping silikon kecil, sehingga komputer tidak lagi eksklusif milik institusi besar.',
    items: [
      {
        num: '01',
        title: 'Sirkuit Terpadu (IC)',
        tagline: 'Integrasi Komponen dalam Satu Chip Silikon',
        caption: 'Artefak: Chip Sirkuit Terpadu (Integrated Circuit)',
        image: 'images/integrated-circuit.jpg',
        points: [
          'Menggabungkan transistor, resistor, dan kapasitor dalam satu lempeng semikonduktor.',
          'Menurunkan biaya produksi sekaligus meningkatkan keandalan perangkat elektronik.',
          'Memicu percepatan inovasi mengikuti tren Hukum Moore.',
        ],
      },
      {
        num: '02',
        title: 'Mikroprosesor Intel 4004',
        tagline: 'CPU Komersial Pertama dalam Satu Chip',
        caption: 'Artefak: Intel 4004 (1971)',
        image: 'images/intel-4004.jpg',
        points: [
          'Dirilis tahun 1971 sebagai prosesor 4-bit pertama yang dipasarkan secara komersial.',
          'Menyatukan seluruh fungsi pemrosesan utama dalam ukuran sebesar kuku jari.',
          'Menjadi pemicu utama lahirnya era komputer meja (desktop) dan sistem tertanam.',
        ],
      },
      {
        num: '03',
        title: 'Komputer Personal (PC) & GUI',
        tagline: 'Demokratisasi Teknologi Informasi',
        caption: 'Artefak: Era Awal Komputer Personal dengan Antarmuka Grafis',
        image: 'images/personal-computer.jpg',
        points: [
          'Antarmuka grafis (GUI) dengan ikon, jendela, dan mouse menggantikan perintah teks murni.',
          'Memungkinkan masyarakat umum menggunakan komputer untuk menulis, mendesain, dan berhitung.',
          'Mengubah ruang kerja modern, pendidikan, serta industri kreatif secara permanen.',
        ],
      },
    ],
    quote:
      '“Ketika komputer menjadi cukup kecil untuk diletakkan di atas meja, setiap individu memperoleh alat pemberdayaan intelektual yang tak pernah ada sebelumnya.”',
  },

  bab4: {
    label: 'BAB 4: KELAHIRAN INTERNET & ERA INFORMASI GLOBAL',
    subtitle: 'Menghubungkan Komputer Menjadi Jaringan Pengetahuan Dunia',
    period: '1969 – 2000-an',
    intro:
      'Komputer yang semula berdiri sendiri mulai saling terhubung lintas benua. Protokol jaringan standar dan World Wide Web mengubah cara manusia berkomunikasi, belajar, dan berdagang.',
    items: [
      {
        num: '01',
        title: 'ARPANET & Protokol TCP/IP',
        tagline: 'Tulang Punggung Komunikasi Digital Global',
        caption: 'Ilustrasi: Peta Jaringan Awal ARPANET',
        image: 'images/arpanet.jpg',
        points: [
          'Menerapkan konsep packet switching agar data tetap sampai meski sebagian jalur terputus.',
          'Protokol TCP/IP memungkinkan berbagai jenis komputer berbeda saling bertukar data.',
          'Menjadi fondasi teknis internet modern yang beroperasi hingga saat ini.',
        ],
      },
      {
        num: '02',
        title: 'World Wide Web (WWW)',
        tagline: 'Akses Informasi Terbuka Melalui Peramban',
        caption: 'Artefak: Server Pertama CERN (NeXT Computer)',
        image: 'images/www.jpg',
        points: [
          'Digagas oleh Tim Berners-Lee pada 1989 dengan HTML, HTTP, dan URL.',
          'Mengubah internet dari jaringan riset berbasis teks menjadi ruang dokumen hipermedia.',
          'Mempercepat demokratisasi pengetahuan dan kolaborasi ilmiah global.',
        ],
      },
      {
        num: '03',
        title: 'Mesin Pencari & Web 2.0',
        tagline: 'Dari Pembaca Pasif Menjadi Kreator Aktif',
        caption: 'Ilustrasi: Era Kolaborasi Web 2.0 & E-Commerce',
        image: 'images/search-engine-web2.jpg',
        points: [
          'Mesin pencari mengindeks miliaran halaman sehingga informasi dapat ditemukan dalam sekejap.',
          'Platform Web 2.0 memungkinkan interaksi dua arah, media sosial, dan konten buatan pengguna.',
          'Mendorong lahirnya ekonomi digital dan perdagangan elektronik (e-commerce).',
        ],
      },
    ],
    quote:
      '“Internet meruntuhkan batas geografis—mengubah peradaban lokal menjadi masyarakat informasi global yang saling terhubung.”',
  },

  bab5: {
    label: 'BAB 5: EKOSISTEM MOBILE, CLOUD, IOT, & BIG DATA',
    subtitle: 'Komputasi yang Hadir di Mana Saja, Kapan Saja',
    period: '2007 – 2010-an',
    intro:
      'Perangkat pintar di saku, server awan tanpa batas ruang fisik, serta jutaan sensor yang saling terhubung menghasilkan volume data raksasa yang mengubah cara kota, bisnis, dan layanan publik bekerja.',
    items: [
      {
        num: '01',
        title: 'Komputasi Mobile (Smartphone)',
        tagline: 'Komputer Pribadi dalam Genggaman Tangan',
        caption: 'Ilustrasi: Ekosistem Aplikasi Mobile',
        image: 'images/mobile-computing.jpg',
        points: [
          'Menggabungkan telepon, kamera, GPS, dan peramban web dalam satu perangkat layar sentuh.',
          'Ekosistem aplikasi menghadirkan layanan perbankan, navigasi, dan belanja secara instan.',
          'Memperluas inklusi digital hingga ke wilayah yang sebelumnya tidak memiliki komputer desktop.',
        ],
      },
      {
        num: '02',
        title: 'Cloud Computing',
        tagline: 'Infrastruktur Komputasi Sesuai Permintaan',
        caption: 'Artefak: Pusat Data (Data Center) Modern',
        image: 'images/cloud-computing.jpg',
        points: [
          'Menyediakan penyimpanan, basis data, dan daya komputasi melalui internet (on-demand).',
          'Menghilangkan hambatan biaya investasi server fisik bagi perusahaan rintisan maupun peneliti.',
          'Mendukung kerja jarak jauh dan kolaborasi dokumen secara real-time lintas negara.',
        ],
      },
      {
        num: '03',
        title: 'Internet of Things (IoT) & Big Data',
        tagline: 'Konektivitas Sensor & Analisis Skala Raksasa',
        caption: 'Ilustrasi: Jaringan IoT Rumah, Medis, Kendaraan, & Industri',
        image: 'images/iot-bigdata.jpg',
        points: [
          'Menghubungkan perangkat fisik (rumah pintar, kendaraan, alat medis, pabrik) ke jaringan.',
          'Menghasilkan data bervolume besar, berkecepatan tinggi, dan beragam format (Big Data).',
          'Memungkinkan pengambilan keputusan berbasis bukti untuk efisiensi energi, logistik, dan kesehatan.',
        ],
      },
    ],
    quote:
      '“Ketika setiap perangkat terhubung ke awan, data menjadi bahan bakar baru yang membentuk efisiensi peradaban modern.”',
  },

  bab6: {
    label: 'BAB 6: KECERDASAN BUATAN (AI) & VISI SOCIETY 5.0',
    subtitle: 'Menyelaraskan Inovasi Teknologi dengan Nilai Kemanusiaan',
    period: '2020-an – Sekarang',
    intro:
      'Kemajuan pembelajaran mendalam (deep learning) dan AI generatif membuka babak baru di mana mesin tidak hanya mengeksekusi aturan, tetapi juga mampu mengenali pola, merancang konten, dan membantu menyelesaikan tantangan global.',
    items: [
      {
        num: '01',
        title: 'Deep Learning & AI Generatif',
        tagline: 'Mesin yang Mampu Belajar & Berkreasi',
        caption: 'Ilustrasi: Arsitektur Jaringan Saraf Tiruan (Neural Network)',
        image: 'images/deep-learning-ai.jpg',
        points: [
          'Model bahasa besar (LLM) memahami dan menghasilkan teks, kode program, serta ringkasan kompleks.',
          'AI generatif mempercepat riset ilmiah, diagnosis medis, dan produktivitas kreatif.',
          'Menuntut literasi digital baru agar manusia tetap menjadi pengendali dan verifikator utama.',
        ],
      },
      {
        num: '02',
        title: 'Keamanan Siber (Cybersecurity)',
        tagline: 'Perisai Kepercayaan di Era Digital',
        caption: 'Ilustrasi: Perlindungan Infrastruktur Digital & Data',
        image: 'images/cybersecurity.jpg',
        points: [
          'Melindungi infrastruktur kritis, layanan finansial, dan data pribadi dari ancaman siber.',
          'Menerapkan enkripsi, autentikasi berlapis, dan deteksi anomali berbasis kecerdasan buatan.',
          'Menjadi prasyarat mutlak agar masyarakat dapat mempercayai ekosistem digital.',
        ],
      },
      {
        num: '03',
        title: 'Society 5.0 & SDGs',
        tagline: 'Masyarakat Super Cerdas yang Berpusat pada Manusia',
        caption: 'Ilustrasi: Integrasi Ruang Siber dan Fisik untuk Kesejahteraan',
        image: 'images/society-5-sdgs.jpg',
        points: [
          'Memadukan ruang siber dan ruang fisik untuk memecahkan persoalan sosial dan lingkungan.',
          'Mendukung target pembangunan berkelanjutan (SDGs) seperti energi bersih dan pendidikan merata.',
          'Menempatkan manusia sebagai tujuan akhir dari setiap kemajuan rekayasa teknologi.',
        ],
      },
    ],
    quote:
      '“Teknologi terbaik bukanlah yang paling canggih secara teknis, melainkan yang paling mampu memuliakan kehidupan manusia secara adil dan berkelanjutan.”',
  },
};

const glossaryItems = [
  { term: 'Algoritma', def: 'Serangkaian langkah logis dan terstruktur untuk menyelesaikan masalah atau melakukan komputasi.' },
  { term: 'Arsitektur Von Neumann', def: 'Rancangan komputer yang menyimpan data dan instruksi program dalam satu memori utama yang sama.' },
  { term: 'Big Data', def: 'Kumpulan data bervolume sangat besar, cepat berubah, dan beragam yang membutuhkan metode pemrosesan khusus.' },
  { term: 'Cloud Computing', def: 'Penyediaan layanan komputasi (server, penyimpanan, basis data) melalui jaringan internet sesuai kebutuhan.' },
  { term: 'IoT (Internet of Things)', def: 'Jaringan perangkat fisik ber-sensor yang saling terhubung dan bertukar data melalui internet.' },
  { term: 'Society 5.0', def: 'Konsep masyarakat berpusat pada manusia yang menyeimbangkan kemajuan ekonomi dengan solusi sosial melalui teknologi.' },
];

const references = [
  'Berners-Lee, T. (1999). Weaving the Web: The Original Design and Ultimate Destiny of the World Wide Web. HarperSanFrancisco.',
  'Ceruzzi, P. E. (2012). Computing: A Concise History. MIT Press.',
  'Floridi, L. (2014). The Fourth Revolution: How the Infosphere is Reshaping Human Reality. Oxford University Press.',
  'Russell, S., & Norvig, P. (2021). Artificial Intelligence: A Modern Approach (4th ed.). Pearson.',
  'Tanenbaum, A. S., & Wetherall, D. J. (2021). Computer Networks (6th ed.). Pearson.',
  'UNESCO. (2021). Recommendation on the Ethics of Artificial Intelligence. United Nations Educational, Scientific and Cultural Organization.',
];

let activeUploadTarget = null;
const uploader = document.getElementById('imageUploader');

uploader.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file || !activeUploadTarget) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const imgEl = document.getElementById(activeUploadTarget);
    if (imgEl) imgEl.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  uploader.value = '';
});

function triggerImageUpload(imgId) {
  activeUploadTarget = imgId;
  uploader.click();
}

function updateActiveNav(target) {
  document.querySelectorAll('#topNav .nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === target);
  });
}

function renderCover() {
  return `
    <section class="fade-in cover-card">
      <div>
        <span class="cover-badge">Katalog Akademik Interaktif &bull; 2026</span>
        <h1 class="cover-title">INFORMATIKA &amp; <span>PERADABAN</span></h1>
        <p class="cover-subtitle">
          Katalog Inovasi, Pergeseran Paradigma, dan Etika Rekayasa Digital
        </p>
      </div>
      <div class="cover-footer">
        <div class="cover-meta">
          <p class="author">Agung Priambodo</p>
          <p>NIM 260703027 &bull; Program Studi Teknik Informatika</p>
          <p class="course">Universitas Yarsi Pratama &mdash; Konsep Keteknikan untuk Peradaban</p>
        </div>
        <div class="btn-group">
          <button onclick="navigateTo('preface')" class="btn btn-cyan">Mulai Membaca &rarr;</button>
          <button onclick="navigateTo('bab1')" class="btn btn-outline-light">Langsung ke Bab 1</button>
        </div>
      </div>
    </section>
  `;
}

function renderPreface() {
  const chapters = [
    { id: 'bab1', code: 'BAB 01', title: 'Era Pra-Mekanik & Mekanik', desc: 'Sempoa, Mesin Analitis Babbage, Ada Lovelace, Hollerith' },
    { id: 'bab2', code: 'BAB 02', title: 'Era Elektronik & Komputer Awal', desc: 'Bombe, ENIAC, Arsitektur Von Neumann, Transistor' },
    { id: 'bab3', code: 'BAB 03', title: 'Mikroprosesor & Komputer Personal', desc: 'IC, Intel 4004, PC, & Antarmuka Grafis (GUI)' },
    { id: 'bab4', code: 'BAB 04', title: 'Internet & Era Informasi Global', desc: 'ARPANET, TCP/IP, World Wide Web, Mesin Pencari' },
    { id: 'bab5', code: 'BAB 05', title: 'Mobile, Cloud, IoT, & Big Data', desc: 'Smartphone, Komputasi Awan, Sensor Terhubung' },
    { id: 'bab6', code: 'BAB 06', title: 'Kecerdasan Buatan & Society 5.0', desc: 'AI Generatif, Keamanan Siber, SDGs' },
    { id: 'closing', code: 'PENUTUP', title: 'Etika Rekayasa, Glosarium & Pustaka', desc: 'Privasi, Transparansi, Keberlanjutan, APA 7th' },
  ];

  return `
    <section class="fade-in section-stack">
      <div class="chapter-header">
        <div class="dot-matrix"></div>
        <p class="chapter-period"><span class="dot"></span> Halaman Pengantar</p>
        <h2 class="chapter-title">KATA PENGANTAR &amp; DAFTAR ISI</h2>
        <p class="chapter-subtitle">Memahami Evolusi Teknologi Informasi dalam Bingkai Kemanusiaan</p>
      </div>

      <div class="preface-grid">
        <div class="intro-frame">
          <h3 style="margin-bottom:0.75rem; color:#0f2131;">Kata Pengantar</h3>
          <p style="margin-bottom:0.75rem;">
            Katalog <strong>Informatika &amp; Peradaban</strong> ini disusun sebagai dokumentasi visual dan konseptual atas perjalanan panjang teknologi informasi—dari alat bantu hitung kayu sederhana hingga ekosistem kecerdasan buatan modern.
          </p>
          <p>
            Setiap bab tidak hanya menampilkan artefak teknis, tetapi juga menyoroti pergeseran paradigma cara manusia berpikir, bekerja, dan berinteraksi di tengah arus inovasi digital.
          </p>
        </div>

        <div class="info-card">
          <h3 style="margin-bottom:1rem; font-size:1.15rem;">Daftar Isi Katalog</h3>
          <div class="toc-list">
            ${chapters
              .map(
                (c) => `
              <button onclick="navigateTo('${c.id}')" class="toc-item">
                <div>
                  <span class="toc-code">${c.code}</span>
                  <span style="opacity:0.4; margin:0 0.35rem;">|</span>
                  <span class="toc-title">${c.title}</span>
                  <div class="toc-desc">${c.desc}</div>
                </div>
                <span style="color:var(--cyan); font-weight:700;">&rarr;</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderChapter(key) {
  const ch = catalogData[key];
  const order = ['bab1', 'bab2', 'bab3', 'bab4', 'bab5', 'bab6'];
  const idx = order.indexOf(key);
  const prevId = idx === 0 ? 'preface' : order[idx - 1];
  const prevLabel = idx === 0 ? 'Kata Pengantar' : `Bab ${idx}`;
  const nextId = idx === order.length - 1 ? 'closing' : order[idx + 1];
  const nextLabel = idx === order.length - 1 ? 'Penutup & Glosarium' : `Bab ${idx + 2}`;

  const zigZagHtml = ch.items
    .map((item, i) => {
      const reversedClass = i % 2 === 1 ? 'is-reversed' : '';
      const imgId = `img-${key}-${item.num}`;

      return `
        <article class="zigzag-row ${reversedClass}">
          <div class="artifact-card">
            <div class="artifact-img-wrap">
              <img
                id="${imgId}"
                src="${item.image}"
                alt="${item.title}"
                onerror="this.src='https://placehold.co/640x480/e2e8f0/0f2131?text=${encodeURIComponent(item.title)}'"
              />
              <button onclick="triggerImageUpload('${imgId}')" class="upload-btn no-print">Ganti Foto</button>
            </div>
            <div>
              <span class="artifact-caption">${item.caption}</span>
            </div>
          </div>

          <div class="info-card">
            <div class="info-heading">
              <span class="info-num">${item.num}</span>
              <span class="info-sep">|</span>
              <h3>${item.title}</h3>
            </div>
            <p class="info-tagline">${item.tagline}</p>
            <ul class="info-points">
              ${item.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
        </article>
      `;
    })
    .join('');

  return `
    <section class="fade-in section-stack">
      <div class="chapter-header">
        <div class="dot-matrix"></div>
        <div class="chapter-period"><span class="dot"></span> Periode: ${ch.period}</div>
        <h2 class="chapter-title">${ch.label}</h2>
        <p class="chapter-subtitle">${ch.subtitle}</p>
      </div>

      <div class="intro-frame">
        <p>${ch.intro}</p>
      </div>

      <div class="zigzag-list">
        ${zigZagHtml}
      </div>

      <div class="quote-box">${ch.quote}</div>

      <div class="chapter-nav no-print">
        <button onclick="navigateTo('${prevId}')" class="btn btn-outline">&larr; ${prevLabel}</button>
        <button onclick="navigateTo('${nextId}')" class="btn btn-navy">${nextLabel} &rarr;</button>
      </div>
    </section>
  `;
}

function renderClosing() {
  return `
    <section class="fade-in section-stack">
      <div class="chapter-header">
        <p class="chapter-period"><span class="dot"></span> Bagian Akhir</p>
        <h2 class="chapter-title">PENUTUP: ETIKA REKAYASA &amp; GLOSARIUM</h2>
        <p class="chapter-subtitle">Kompas Moral, Istilah Kunci, dan Referensi Akademik</p>
      </div>

      <div class="pillars-grid">
        <div class="info-card">
          <div style="color:var(--cyan); font-weight:700; font-size:1.1rem; margin-bottom:0.5rem;">01 | Privasi &amp; Keamanan</div>
          <p style="font-size:0.88rem; line-height:1.6; color:#e2e8f0;">
            Sistem informasi harus menjaga kerahasiaan data pengguna, meminimalkan pengumpulan data berlebih, dan menerapkan standar keamanan modern.
          </p>
        </div>
        <div class="info-card">
          <div style="color:var(--cyan); font-weight:700; font-size:1.1rem; margin-bottom:0.5rem;">02 | Transparansi &amp; Keadilan</div>
          <p style="font-size:0.88rem; line-height:1.6; color:#e2e8f0;">
            Algoritma dan kecerdasan buatan wajib dapat dipertanggungjawabkan serta bebas dari bias yang merugikan kelompok masyarakat tertentu.
          </p>
        </div>
        <div class="info-card">
          <div style="color:var(--cyan); font-weight:700; font-size:1.1rem; margin-bottom:0.5rem;">03 | Keberlanjutan</div>
          <p style="font-size:0.88rem; line-height:1.6; color:#e2e8f0;">
            Inovasi rekayasa digital harus memperhatikan efisiensi energi pusat data, pengelolaan limbah elektronik, serta dampak jangka panjang bagi lingkungan.
          </p>
        </div>
      </div>

      <div class="artifact-card">
        <h3 style="color:var(--navy); font-size:1.25rem; border-bottom:1px solid #e2e8f0; padding-bottom:0.65rem;">Glosarium Ringkas</h3>
        <div class="glossary-grid">
          ${glossaryItems
            .map(
              (g) => `
            <div class="glossary-item">
              <h4>${g.term}</h4>
              <p>${g.def}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="intro-frame">
        <h3 style="color:var(--navy); font-size:1.25rem; margin-bottom:0.5rem;">Daftar Pustaka (APA 7th Edition)</h3>
        <ul class="ref-list">
          ${references.map((ref) => `<li>${ref}</li>`).join('')}
        </ul>
      </div>

      <div class="chapter-nav no-print">
        <button onclick="navigateTo('bab6')" class="btn btn-outline">&larr; Kembali ke Bab 6</button>
        <button onclick="window.print()" class="btn btn-navy">Cetak / Simpan PDF</button>
      </div>
    </section>
  `;
}

function navigateTo(section) {
  const container = document.getElementById('mainContainer');
  updateActiveNav(section);
  if (section === 'cover') container.innerHTML = renderCover();
  else if (section === 'preface') container.innerHTML = renderPreface();
  else if (section === 'closing') container.innerHTML = renderClosing();
  else if (catalogData[section]) container.innerHTML = renderChapter(section);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navigateTo('bab1');