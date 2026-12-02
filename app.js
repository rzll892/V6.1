(() => {
  'use strict';

  const APP_VERSION = 'V6.1';
  const STORAGE_KEY = 'riz_studio_v6_1_pos';
  const LEGACY_STORAGE_KEY_V60 = 'riz_studio_v6_0_pos';
  const LEGACY_STORAGE_KEY = 'riz_studio_v5_9_pos';
  const LEGACY_STORAGE_KEY_V58 = 'riz_studio_v5_8_pos';
  const LEGACY_STORAGE_KEY_V57 = 'riz_studio_v5_7_pos';
  const LEGACY_STORAGE_KEY_OLD = 'riz_studio_v5_6_pos';

  const DURATION_OPTIONS = [
    { value: 5, label: '5 Detik · Hook Cepat' },
    { value: 10, label: '10 Detik · Standar TikTok/Reels' },
    { value: 15, label: '15 Detik · Cerita Menengah' },
    { value: 20, label: '20 Detik · Monolog Panjang' },
    { value: 30, label: '30 Detik · Narasi Mendalam' }
  ];

  const ENGINES = [
    {
      id: 'customImageScribble',
      name: 'Gambar Sendiri (Pensil)',
      desc: 'Ubah foto/ilustrasi menjadi arsir pensil tajam & terbaca'
    },
    {
      id: 'hollowScribble',
      name: 'Hollow House Scribble',
      desc: 'Siluet menunduk dengan rumah hampa & tetesan hitam'
    },
    {
      id: 'shatteredFacade',
      name: 'Shattered Facade',
      desc: 'Wajah profil arsir retak dengan serpihan kaca melayang'
    },
    {
      id: 'heavyBurden',
      name: 'Heavy Burden',
      desc: 'Sosok tertunduk menahan gulungan beban berat di pundak'
    },
    {
      id: 'dissolvingEcho',
      name: 'Dissolving Echo',
      desc: 'Siluet kepala menunduk dengan gema bayangan memudar'
    },
    {
      id: 'pencilSketch',
      name: 'Broken Silhouette',
      desc: 'Sketsa figur minimalis dengan retakan batin di dada'
    },
    // === 4 ADEGAN POSE SKETSA PENSIL ARSIR BARU ===
    {
      id: 'kneelingSolitude',
      name: 'Memeluk Lutut (Arsir)',
      desc: 'Figur duduk memeluk lutut menunduk dalam diam dengan arsir pensil'
    },
    {
      id: 'skywardGaze',
      name: 'Menatap Langit (Arsir)',
      desc: 'Siluet menengadah menatap langit dengan partikel cahaya melayang'
    },
    {
      id: 'wearyStride',
      name: 'Langkah Berat (Arsir)',
      desc: 'Figur berjalan pelan membungkuk melawan angin dan debu sketsa'
    },
    {
      id: 'ledgeContemplation',
      name: 'Duduk di Tepi (Arsir)',
      desc: 'Figur duduk melamun di tepi tebing/langkan malam sunyi'
    },
    // === 8 TEMPLATE GARIS BERGERAK UTAMA ===
    {
      id: 'kiteRunner',
      name: 'Kejar Layangan',
      desc: 'Figur anak berlari sambil menarik benang layangan di angin'
    },
    {
      id: 'rainWalk',
      name: 'Langkah di Tengah Hujan',
      desc: 'Figur berjalan pelan memakai payung di bawah rintik hujan'
    },
    {
      id: 'parkBench',
      name: 'Bangku Taman Berdua',
      desc: 'Dua figur duduk berdampingan di bawah lampu & daun jatuh'
    },
    {
      id: 'trainWait',
      name: 'Menunggu Kereta',
      desc: 'Figur berdiri di tepi peron saat siluet kereta melintas'
    },
    {
      id: 'midnightDesk',
      name: 'Meja Kerja Tengah Malam',
      desc: 'Figur di depan laptop dengan cahaya lampu & asap kopi'
    },
    {
      id: 'nightWindow',
      name: 'Menatap Jendela Malam',
      desc: 'Figur menatap bulan sabit dari balik tirai jendela'
    },
    {
      id: 'eveningBike',
      name: 'Menyusuri Sepeda Sore',
      desc: 'Figur mengayuh sepeda santai ditemani burung di kejauhan'
    },
    {
      id: 'climbStairs',
      name: 'Mendaki Tangga Pelan',
      desc: 'Figur melangkah naik satu per satu di tangga tanpa ujung'
    },
    // === 12 TAMBAHAN TEMPLATE GARIS BERGERAK ===
    {
      id: 'treeSwing',
      name: 'Ayunan di Bawah Pohon',
      desc: 'Figur berayun pelan di dahan pohon dengan angin sepoi'
    },
    {
      id: 'pierFishing',
      name: 'Memancing di Dermaga',
      desc: 'Figur duduk tenang memancing di tepi dermaga beriak'
    },
    {
      id: 'cafeReader',
      name: 'Membaca di Kafe Sudut',
      desc: 'Figur duduk membaca buku ditemani secangkir kopi hangat'
    },
    {
      id: 'morningPlants',
      name: 'Menyiram Tanaman Pagi',
      desc: 'Figur merawat tanaman dengan tetesan air segar di pagi hari'
    },
    {
      id: 'dogWalk',
      name: 'Berjalan dengan Anjing',
      desc: 'Figur berjalan santai menemani anjing kecil berlari riang'
    },
    {
      id: 'paperPlane',
      name: 'Menerbangkan Pesawat Kertas',
      desc: 'Figur melempar pesawat kertas yang melayang meliuk di udara'
    },
    {
      id: 'canvasPainter',
      name: 'Melukis di Kanvas',
      desc: 'Figur berdiri mengayunkan kuas di depan penyangga kanvas'
    },
    {
      id: 'porchGuitar',
      name: 'Gitar di Teras Sore',
      desc: 'Figur duduk memetik gitar dengan nada tipis melayang'
    },
    {
      id: 'morningJog',
      name: 'Berlari Pagi di Taman',
      desc: 'Figur berlari ringan melewati pepohonan di pagi hari'
    },
    {
      id: 'lakeRowing',
      name: 'Perahu Dayung di Danau',
      desc: 'Figur mendayung perahu kecil di atas riak air tenang'
    },
    {
      id: 'busStop',
      name: 'Menunggu di Halte Bus',
      desc: 'Figur duduk menunggu di halte saat kendaraan melintas'
    },
    {
      id: 'fireworksGaze',
      name: 'Melihat Kembang Api',
      desc: 'Figur mendongak menatap percikan garis kembang api malam'
    },
    // === 3 ADEGAN BARU V5.7 ===
    {
      id: 'candleMelt',
      name: 'Lilin yang Meleleh',
      desc: 'Lilin menyala pelan, lelehan menetes dan api bergoyang tipis'
    },
    {
      id: 'emptyChair',
      name: 'Kursi Kosong',
      desc: 'Kursi kosong dengan syal tertiup dan bayangan yang memanjang'
    },
    {
      id: 'openDoor',
      name: 'Pintu yang Terbuka',
      desc: 'Pintu terbuka perlahan, cahaya tumpah ke lantai di depan sosok'
    }
  ];

  const THEMES = [
    {
      id: 'noir',
      name: 'Hitam Pekat',
      isLight: false,
      bgTop: '#06070a',
      bgMid: '#0d0f14',
      bgBottom: '#030406',
      glow: 'rgba(226, 232, 240, 0.25)',
      secondaryGlow: 'rgba(148, 163, 184, 0.14)',
      accent: '#e2e8f0',
      inkPrimary: '#f8fafc',
      inkSecondary: 'rgba(226, 232, 240, 0.56)'
    },
    {
      id: 'paperWhite',
      name: 'Kertas Putih',
      isLight: true,
      bgTop: '#fbfaf7',
      bgMid: '#f5f3ee',
      bgBottom: '#eeebe3',
      glow: 'rgba(24, 24, 27, 0.12)',
      secondaryGlow: 'rgba(63, 63, 70, 0.08)',
      accent: '#18181b',
      inkPrimary: '#111114',
      inkSecondary: 'rgba(39, 39, 42, 0.62)'
    },
    {
      id: 'midnight',
      name: 'Midnight Rain',
      isLight: false,
      bgTop: '#070b14',
      bgMid: '#0f172a',
      bgBottom: '#04060b',
      glow: 'rgba(56, 189, 248, 0.42)',
      secondaryGlow: 'rgba(99, 102, 241, 0.28)',
      accent: '#7dd3fc',
      inkPrimary: '#f8fafc',
      inkSecondary: 'rgba(203, 213, 225, 0.54)'
    },
    {
      id: 'amber',
      name: 'Warm Dusk',
      isLight: false,
      bgTop: '#140c08',
      bgMid: '#27150c',
      bgBottom: '#080504',
      glow: 'rgba(251, 146, 60, 0.45)',
      secondaryGlow: 'rgba(245, 158, 11, 0.26)',
      accent: '#fdba74',
      inkPrimary: '#fff7ed',
      inkSecondary: 'rgba(254, 215, 170, 0.54)'
    },
    {
      id: 'emerald',
      name: 'Quiet Forest',
      isLight: false,
      bgTop: '#05110e',
      bgMid: '#0b221c',
      bgBottom: '#030806',
      glow: 'rgba(52, 211, 153, 0.38)',
      secondaryGlow: 'rgba(16, 185, 129, 0.22)',
      accent: '#6ee7b7',
      inkPrimary: '#ecfdf5',
      inkSecondary: 'rgba(167, 243, 208, 0.54)'
    },
    {
      id: 'rose',
      name: 'Velvet Rose',
      isLight: false,
      bgTop: '#14070d',
      bgMid: '#260d18',
      bgBottom: '#080306',
      glow: 'rgba(244, 114, 182, 0.40)',
      secondaryGlow: 'rgba(192, 132, 252, 0.24)',
      accent: '#f9a8d4',
      inkPrimary: '#fdf2f8',
      inkSecondary: 'rgba(251, 207, 232, 0.54)'
    }
  ];

  // =========================================================================
  // V5.9: GENERATOR MOOD. Tiap mood memuat kata-kata (3 nada), struktur seri 3 kutipan,
  // caption, hashtag, dan "resep tampilan" (adegan, tema, cuaca) yang cocok.
  // =========================================================================
  const TONE_LABEL = { lembut: 'Lembut', tegas: 'Tegas', puitis: 'Puitis' };

  const CTA_POOL = [
    'Simpan kalau kamu butuh ini nanti.',
    'Kirim ke orang yang sedang berjuang diam-diam.',
    'Menurutmu bagian mana yang paling kena?',
    'Tulis satu kata yang menggambarkan harimu di komentar.',
    'Bagikan kalau kamu pernah merasakannya.',
    'Ingat, kamu tidak sendirian.',
    'Tag seseorang yang perlu membaca ini hari ini.',
    'Baca pelan-pelan, lalu tarik napas.'
  ];

  const CONTENT_TOPICS = [
    {
      id: 'healing',
      label: 'Healing & Ketenangan',
      kicker: 'PROGRES PELAN',
      sub: '— pengingat untuk diri sendiri',
      font: 'sans',
      textAnim: 'blurFocus',
      transition: 'fade',
      scenes: ['rainWalk', 'morningPlants', 'lakeRowing', 'treeSwing', 'kiteRunner'],
      themes: ['paperWhite', 'emerald'],
      weather: ['leaves', 'none'],
      keywords: ['pelan', 'napas', 'ruang', 'istirahat', 'bertahan'],
      hooks: {
        lembut: [
          'Tidak apa-apa berjalan *pelan*, asal kamu tidak berhenti melangkah.',
          'Terkadang yang kamu butuhkan bukan jawaban, tapi *ruang* untuk bernapas.',
          'Kamu boleh istirahat. Dunia tidak akan *runtuh* hanya karena kamu berhenti sebentar.',
          'Hari ini cukup jadi manusia biasa yang *bertahan*. Itu sudah banyak.'
        ],
        tegas: [
          'Berhenti membandingkan *prosesmu* dengan hasil orang lain.',
          'Kamu tidak harus *kuat* setiap hari. Tapi kamu harus jujur pada dirimu sendiri.',
          'Istirahat bukan kemalasan. Itu cara tubuhmu *menyelamatkanmu*.',
          'Jangan tunggu benar-benar hancur untuk mengakui bahwa kamu sedang *lelah*.'
        ],
        puitis: [
          'Hatiku seperti rumah tua di sore hari: sepi, tapi masih *hangat* oleh cahaya.',
          'Ada luka yang tidak sembuh, ia hanya belajar *berdamai* dengan pagi.',
          'Pelan-pelan, seperti embun yang tahu cara *turun* tanpa suara.',
          'Napasmu adalah *pulang* yang paling dekat, jadi pulanglah sebentar.'
        ]
      },
      stages: {
        luka: [
          'Akhir-akhir ini aku terlalu sering bilang *baik-baik saja*.',
          'Ada hari ketika bangun pagi pun terasa seperti *pekerjaan*.',
          'Aku terlalu lama menahan, sampai lupa rasanya *lega*.'
        ],
        sudut: [
          'Baik-baik saja bukan kewajiban. Kamu boleh *tidak*.',
          'Lelah itu tanda kamu sudah *berusaha*, bukan tanda kamu gagal.',
          'Yang kamu butuhkan bukan lebih keras, tapi lebih *lembut*.'
        ],
        harapan: [
          'Pelan-pelan saja. Kamu masih *di sini*, dan itu cukup.',
          'Besok mungkin belum ringan, tapi kamu akan lebih *siap*.',
          'Tarik napas. Satu langkah kecil hari ini sudah *berarti*.'
        ]
      },
      closers: ['Dan itu *tidak apa-apa*.', 'Pelan-pelan saja, kamu masih *di sini*.', 'Kamu berhak untuk *beristirahat*.'],
      captions: [
        'Ambil jeda sejenak hari ini. Kamu sudah bertahan sejauh ini, dan itu sudah lebih dari cukup.',
        'Kalau hari ini terasa berat, kamu tidak sendirian. Istirahat sebentar, lalu lanjut dengan caramu sendiri.'
      ],
      tags: ['#healing', '#selfreminder', '#ketenangan', '#quotesindonesia', '#katakata', '#selfhealing', '#mentalhealthindonesia']
    },
    {
      id: 'hollow',
      label: 'Lelah Mental & Hampa',
      kicker: 'YANG TAK TERUCAP',
      sub: '— yang jarang diceritakan',
      font: 'serif',
      textAnim: 'blurFocus',
      transition: 'erase',
      scenes: ['kneelingSolitude', 'heavyBurden', 'wearyStride', 'emptyChair', 'hollowScribble', 'rainWalk'],
      themes: ['noir', 'paperWhite', 'midnight'],
      weather: ['rain', 'none'],
      keywords: ['lelah', 'diam', 'pura-pura', 'bertahan', 'utuh'],
      hooks: {
        lembut: [
          'Ada fase di mana kita hanya butuh *diam*, bukan karena marah, tapi karena terlalu lelah.',
          'Kalau hari ini kamu hanya mampu *bertahan*, itu pun sudah perjuangan.',
          'Tidak semua yang terlihat tenang itu *baik-baik* saja di dalam.',
          'Kamu boleh tidak punya *semangat* hari ini. Besok kita coba lagi.'
        ],
        tegas: [
          'Yang paling melelahkan bukan pekerjaannya, tapi *pura-pura* tidak merasakan apa-apa.',
          'Berhenti menyebut dirimu *lemah* hanya karena kamu sudah terlalu lama kuat.',
          'Kamu tidak berutang *senyuman* pada siapa pun.',
          'Lelah itu nyata. Jangan biarkan siapa pun menyebutnya *berlebihan*.'
        ],
        puitis: [
          'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
          'Hatiku seperti ruangan lama yang lampunya *padam*, dan tak ada yang menanyakan kabarnya.',
          'Ada sunyi yang bukan kosong, ia hanya penuh oleh hal yang tak sempat *diucapkan*.',
          'Aku tertawa paling keras di ruangan, lalu pulang membawa *keheningan* paling panjang.'
        ]
      },
      stages: {
        luka: [
          'Aku tersenyum seharian, lalu *menangis* diam-diam di kamar.',
          'Rasanya seperti berlari, padahal tubuh sudah lama *berhenti*.',
          'Capeknya bukan di badan, tapi di *hati* yang terlalu lama kuat.'
        ],
        sudut: [
          'Kuat bukan berarti tidak pernah *runtuh*.',
          'Menyembunyikan lelah tidak membuatmu kuat, hanya membuatmu *sendirian*.',
          'Kamu tidak rusak. Kamu hanya terlalu lama *menahan*.'
        ],
        harapan: [
          'Mulai dari satu hal kecil: *jujur* pada dirimu hari ini.',
          'Ceritakan pada satu orang yang aman. Bebanmu bisa jadi lebih *ringan*.',
          'Pelan-pelan. Kamu akan pulih dengan *waktumu* sendiri.'
        ]
      },
      closers: ['Kamu *tidak sendirian* dalam hal ini.', 'Lelah bukan akhir, ia hanya *jeda*.', 'Dan kamu masih *boleh* meminta tolong.'],
      captions: [
        'Tidak semua luka mengeluarkan darah, beberapa hanya membuat kita kehilangan kata-kata.',
        'Kalau kamu sedang lelah tanpa alasan yang jelas, itu juga alasan yang cukup untuk beristirahat.'
      ],
      tags: ['#mentalhealth', '#lelah', '#overthinking', '#quotesgalau', '#katakata', '#selfreminder', '#healingjourney']
    },
    {
      id: 'midnight',
      label: 'Overthinking Tengah Malam',
      kicker: 'TENGAH MALAM',
      sub: '— catatan tengah malam',
      font: 'serif',
      textAnim: 'blurFocus',
      transition: 'fade',
      scenes: ['midnightDesk', 'nightWindow', 'candleMelt', 'hollowScribble', 'emptyChair'],
      themes: ['midnight', 'noir', 'amber'],
      weather: ['stars', 'rain'],
      keywords: ['malam', 'pikiran', 'besok', 'tidur', 'selesai'],
      hooks: {
        lembut: [
          'Tenangkan pikiranmu. Tidak semua hal harus *selesai* malam ini juga.',
          'Malam ini cukup. Sisanya kita lanjutkan *besok*.',
          'Pikiranmu terlalu ramai karena kamu terlalu lama *peduli*. Biarkan ia istirahat.',
          'Tidurlah. Masalahmu akan menunggu, dan kamu akan lebih *kuat* menghadapinya pagi nanti.'
        ],
        tegas: [
          'Jam dua pagi bukan waktu untuk mengambil *keputusan* hidup.',
          'Berhenti memutar ulang hal yang tidak bisa kamu *ubah*.',
          'Overthinking itu bukan persiapan. Itu hanya *kecemasan* yang pakai seragam.',
          'Letakkan ponselmu. Yang kamu cari malam ini *bukan* di layar itu.'
        ],
        puitis: [
          'Malam selalu punya cara untuk mengingatkan hal-hal yang *sengaja* kita lupakan siang hari.',
          'Matanya terpejam, tapi *pikirannya* masih berlari ke mana-mana.',
          'Lampu kamar padam, tapi kenangan menyala satu per satu seperti *bintang* yang terlambat.',
          'Sunyi pukul tiga: tempat semua hal yang *tak terucap* akhirnya bicara.'
        ]
      },
      stages: {
        luka: [
          'Jam sudah lewat tengah malam, dan aku masih *memutar* percakapan tadi.',
          'Tubuh ingin tidur, tapi pikiranku belum mau *pulang*.',
          'Aku mengira-ngira semua kemungkinan yang bahkan belum *terjadi*.'
        ],
        sudut: [
          'Sebagian besar hal yang kamu cemaskan *tidak* akan terjadi.',
          'Pikiran malam hari sering lebih *gelap* dari kenyataannya.',
          'Tidak semua pertanyaan harus dijawab *sekarang*.'
        ],
        harapan: [
          'Tarik napas dalam-dalam. Besok adalah *halaman* baru.',
          'Pagi akan datang, dan semuanya akan terlihat lebih *kecil*.',
          'Tidurlah. Kamu sudah melakukan yang *terbaik* hari ini.'
        ]
      },
      closers: ['Besok adalah *halaman* baru.', 'Biarkan malam menyimpannya *sampai pagi*.', 'Kamu boleh *berhenti* memikirkannya malam ini.'],
      captions: [
        'Tarik napas dalam-dalam, lepaskan pelan. Besok adalah halaman baru.',
        'Kalau malam ini pikiranmu ramai, taruh di sini dulu. Kita bereskan besok pagi.'
      ],
      tags: ['#overthinking', '#midnightthoughts', '#insomnia', '#selfcare', '#katakata', '#quotesmalam', '#fyp']
    },
    {
      id: 'stoic',
      label: 'Dewasa & Fokus Diri',
      kicker: 'CATATAN DEWASA',
      sub: '— catatan bertumbuh',
      font: 'sans',
      textAnim: 'fadeLine',
      transition: 'tear',
      scenes: ['climbStairs', 'canvasPainter', 'pierFishing', 'cafeReader', 'ledgeContemplation', 'skywardGaze'],
      themes: ['noir', 'paperWhite'],
      weather: ['none', 'stars'],
      keywords: ['tenang', 'bertumbuh', 'disiplin', 'dirimu', 'mengerti'],
      hooks: {
        lembut: [
          'Dewasa adalah saat kamu memilih *tenang* daripada membalas semua hal.',
          'Tidak semua orang harus *mengerti* jalan yang sedang kamu tempuh.',
          'Kamu tidak perlu menjelaskan *dirimu* kepada orang yang memang tidak ingin paham.',
          'Bertumbuh itu sepi, tapi di situlah kamu belajar *mengenal* dirimu.'
        ],
        tegas: [
          'Fokuslah membangun *dirimu*, biarkan hasil yang berbicara nanti.',
          'Berhenti mencari *validasi*. Mulailah mencari kemajuan.',
          'Tidak semua pertengkaran layak *dimenangkan*.',
          'Disiplin akan membawamu ke tempat yang *motivasi* tidak sanggup.'
        ],
        puitis: [
          'Orang dewasa jarang menangis keras, mereka belajar *menghabiskan* malam dengan tenang.',
          'Akar tumbuh paling dalam saat tak seorang pun *melihatnya*.',
          'Diam bukan kalah. Kadang ia hanya cara samudra *menyimpan* kedalamannya.',
          'Aku memilih menjadi *sunyi*, agar langkahku yang berbicara.'
        ]
      },
      stages: {
        luka: [
          'Aku lelah menjelaskan diri kepada orang yang tidak ingin *paham*.',
          'Dulu aku ingin dianggap *hebat*. Sekarang aku hanya ingin tenang.',
          'Semakin dewasa, semakin sedikit orang yang *bertanya* kabar.'
        ],
        sudut: [
          'Tidak semua orang harus *mengerti*. Cukup kamu yang tahu arahmu.',
          'Tenang bukan berarti kalah. Itu tanda kamu sudah *memilih*.',
          'Yang bertumbuh dalam diam sering *sampai* lebih dulu.'
        ],
        harapan: [
          'Terus bangun dirimu. Hasilnya akan *berbicara* sendiri.',
          'Satu langkah disiplin hari ini lebih berarti dari seribu *rencana*.',
          'Suatu hari kamu akan menoleh dan *berterima kasih* pada dirimu hari ini.'
        ]
      },
      closers: ['Biarkan hasil yang *berbicara*.', 'Kamu sedang *bertumbuh*, bukan tertinggal.', 'Tenang adalah bentuk *kekuatan*.'],
      captions: [
        'Kurangi mengeluh, perbanyak bertumbuh dalam diam.',
        'Kamu tidak sedang tertinggal. Kamu sedang membangun sesuatu yang tidak perlu dipamerkan.'
      ],
      tags: ['#mindset', '#pengembangandiri', '#motivasi', '#stoicindonesia', '#dewasa', '#katakata', '#fyp']
    },
    {
      id: 'cinta',
      label: 'Rindu & Melepaskan',
      kicker: 'UNTUK YANG PERGI',
      sub: '— untuk yang pernah ada',
      font: 'serif',
      textAnim: 'blurFocus',
      transition: 'ink',
      scenes: ['kiteRunner', 'emptyChair', 'parkBench', 'busStop', 'trainWait', 'dissolvingEcho'],
      themes: ['rose', 'amber', 'paperWhite'],
      weather: ['leaves', 'rain'],
      keywords: ['rindu', 'pergi', 'rumah', 'melepaskan', 'asing'],
      hooks: {
        lembut: [
          'Terima kasih pernah menjadi *rumah*, meski akhirnya hanya tempat singgah.',
          'Beberapa orang datang bukan untuk *tinggal*, tapi untuk mengajarkan kita cara bertahan.',
          'Aku tidak membencimu. Aku hanya sedang belajar *tidak* mencarimu.',
          'Rindu itu tidak salah. Ia hanya *datang* di waktu yang tidak tepat.'
        ],
        tegas: [
          'Yang pergi tidak perlu *dikejar*. Yang tinggal tidak perlu dipertanyakan.',
          'Berhenti menunggu orang yang tidak pernah *berniat* kembali.',
          'Kamu boleh merindukannya, tapi jangan *menghubunginya*.',
          'Melepaskan bukan kehilangan. Itu cara menyelamatkan *dirimu* sendiri.'
        ],
        puitis: [
          'Kita hanya dua orang yang pernah *dekat*, lalu kembali menjadi asing.',
          'Namamu sudah lama berhenti jadi doaku, tapi masih sering jadi *sunyi* yang kupeluk.',
          'Rindu itu seperti hujan di jendela: tidak diminta, tidak bisa *dihentikan*.',
          'Kenangan kita seperti layangan putus: indah dilihat, tapi tak lagi bisa *kutarik*.'
        ]
      },
      stages: {
        luka: [
          'Aku masih sering membuka percakapan lama yang *tak pernah* kuhapus.',
          'Kamu pergi, tapi kebiasaan mencarimu *tinggal*.',
          'Rindu datang justru saat aku sudah *berhenti* berharap.'
        ],
        sudut: [
          'Tidak semua yang indah harus *dimiliki*.',
          'Beberapa orang memang hanya *singgah* untuk mengajarkan sesuatu.',
          'Merindukan tidak sama dengan harus *kembali*.'
        ],
        harapan: [
          'Suatu hari namanya akan terdengar *biasa* lagi di telingamu.',
          'Kamu akan menemukan *rumah* yang tidak membuatmu merasa sementara.',
          'Dan pada akhirnya, kamu akan baik-baik saja *tanpa* dia.'
        ]
      },
      closers: ['Suatu hari rindu ini akan *ringan*.', 'Terima kasih sudah *pernah* ada.', 'Kamu akan baik-baik saja, *dengan atau tanpa* dia.'],
      captions: [
        'Beberapa pertemuan memang hanya ditakdirkan untuk memberi pelajaran, bukan untuk menetap.',
        'Merindukan seseorang yang sudah pergi itu wajar. Yang penting kamu tetap memilih dirimu sendiri.'
      ],
      tags: ['#quotescinta', '#melepaskan', '#patahhati', '#sajakrindu', '#rindu', '#katakata', '#fyp']
    },
    {
      id: 'berani',
      label: 'Berani Melangkah',
      kicker: 'LANGKAH PERTAMA',
      sub: '— untuk keberanian kecil',
      font: 'sans',
      textAnim: 'spotlight',
      transition: 'tear',
      scenes: ['openDoor', 'climbStairs', 'morningJog', 'skywardGaze', 'kiteRunner'],
      themes: ['paperWhite', 'emerald', 'midnight'],
      weather: ['none', 'stars', 'leaves'],
      keywords: ['melangkah', 'mulai', 'berani', 'takut', 'siap'],
      hooks: {
        lembut: [
          'Takut itu wajar. Yang penting kamu tetap *melangkah* meski gemetar.',
          'Kamu tidak harus merasa siap. Kamu hanya perlu *mulai*.',
          'Pintu itu tidak akan terbuka sendiri. Tapi kamu bisa mengetuknya *pelan-pelan*.',
          'Satu langkah kecil yang berani lebih baik dari seribu rencana yang *diam*.'
        ],
        tegas: [
          'Berhenti menunggu *siap*. Tidak ada yang pernah benar-benar siap.',
          'Rasa takutmu hanya akan mengecil kalau kamu *menghadapinya*.',
          'Yang kamu hindari hari ini akan jadi *beban* besok.',
          'Berani bukan tidak takut. Berani adalah *tetap jalan* meski takut.'
        ],
        puitis: [
          'Keberanian itu sederhana: *melangkah* masuk sebelum cahaya itu menutup.',
          'Tangga paling tinggi pun dimulai dari satu anak tangga yang *kamu pijak*.',
          'Aku gemetar, tapi *kakiku* sudah memilih arah.',
          'Di balik pintu yang kamu takuti, mungkin ada *versi dirimu* yang sedang menunggu.'
        ]
      },
      stages: {
        luka: [
          'Aku tahu apa yang harus kulakukan, tapi aku terus *menunda*.',
          'Aku terlalu lama berdiri di depan pintu yang *sama*.',
          'Aku takut gagal, jadi aku memilih tidak *mencoba*.'
        ],
        sudut: [
          'Gagal itu pelajaran. Tidak mencoba itu *penyesalan*.',
          'Tidak ada yang merasa siap. Mereka hanya *berani* lebih dulu.',
          'Yang kamu takutkan sering lebih kecil dari yang kamu *bayangkan*.'
        ],
        harapan: [
          'Hari ini, pilih satu langkah kecil. Itu sudah *cukup*.',
          'Melangkahlah. Kamu akan *terkejut* seberapa jauh kamu bisa pergi.',
          'Ketuk pintunya. Cahayanya *sudah* menunggumu.'
        ]
      },
      closers: ['Melangkahlah, meski *gemetar*.', 'Satu langkah kecil hari ini sudah *cukup*.', 'Pintunya *terbuka* untukmu.'],
      captions: [
        'Satu langkah kecil hari ini lebih berarti dari seribu rencana yang tidak pernah dimulai.',
        'Kalau kamu menunggu merasa siap, kamu mungkin tidak akan mulai. Mulailah sambil takut.'
      ],
      tags: ['#motivasi', '#berani', '#mulaisekarang', '#selfreminder', '#semangat', '#katakata', '#fyp']
    },
    {
      id: 'ikhlas',
      label: 'Ikhlas & Merelakan',
      kicker: 'MERELAKAN',
      sub: '— belajar merelakan',
      font: 'serif',
      textAnim: 'blurFocus',
      transition: 'ink',
      scenes: ['kiteRunner', 'candleMelt', 'paperPlane', 'lakeRowing', 'emptyChair', 'dissolvingEcho'],
      themes: ['amber', 'paperWhite', 'rose'],
      weather: ['fireflies', 'leaves', 'none'],
      keywords: ['ikhlas', 'melepaskan', 'merelakan', 'pergi', 'genggam'],
      hooks: {
        lembut: [
          'Ikhlas bukan berarti tidak sakit. Ikhlas adalah *berhenti* menggenggam yang sudah pergi.',
          'Yang pergi tidak pernah benar-benar *hilang*. Ia hanya berpindah ke dalam doa.',
          'Tidak apa-apa kalau belum bisa merelakan. *Waktu* akan membantumu.',
          'Melepaskan itu bukan menyerah. Itu cara *mempercayai* bahwa kamu akan baik-baik saja.'
        ],
        tegas: [
          'Berhenti menggenggam sesuatu yang *melukai* tanganmu.',
          'Kamu tidak bisa memperbaiki masa lalu. Tapi kamu bisa *berhenti* memeliharanya.',
          'Yang sudah selesai tidak perlu *diperpanjang* hanya karena kamu belum siap.',
          'Merelakan adalah keputusan, bukan perasaan yang menunggu *datang*.'
        ],
        puitis: [
          'Seperti layangan yang kuserahkan pada angin: aku berhenti menarik, dan *langit* tetap luas.',
          'Lilin tidak kehilangan cahaya saat padam. Ia hanya *beristirahat* dari terang.',
          'Daun yang jatuh tidak menyesal. Ia tahu musim memang harus *berganti*.',
          'Aku melepas genggaman, dan ternyata tanganku *masih* utuh.'
        ]
      },
      stages: {
        luka: [
          'Aku masih menggenggam sesuatu yang sudah lama *pergi*.',
          'Aku sudah tahu harus melepaskan, tapi hatiku belum *setuju*.',
          'Ada yang hilang dari hidupku, dan aku belum tahu cara *merelakannya*.'
        ],
        sudut: [
          'Melepaskan bukan melupakan. Itu hanya berhenti *menyakiti* diri.',
          'Yang pergi memang sudah selesai *tugasnya* dalam hidupmu.',
          'Ikhlas itu proses, bukan *momen* sekali jadi.'
        ],
        harapan: [
          'Suatu hari kamu akan mengingatnya tanpa *sakit*.',
          'Ruang yang kosong itu akan terisi hal yang *lebih* sesuai.',
          'Tanganmu sudah lebih *ringan* dari yang kamu kira.'
        ]
      },
      closers: ['Biarkan ia *pergi* dengan tenang.', 'Dan kamu tetap *utuh*.', 'Langit tetap *luas* untukmu.'],
      captions: [
        'Melepaskan bukan berarti kalah. Kadang itu satu-satunya cara untuk bisa bergerak lagi.',
        'Kalau kamu belum bisa ikhlas hari ini, tidak apa-apa. Pelan-pelan saja, waktu akan membantu.'
      ],
      tags: ['#ikhlas', '#merelakan', '#melepaskan', '#selfhealing', '#quotesindonesia', '#katakata', '#fyp']
    },
    {
      id: 'mulai',
      label: 'Mulai Lagi dari Kecil',
      kicker: 'HARI BARU',
      sub: '— catatan hari baru',
      font: 'sans',
      textAnim: 'fadeLine',
      transition: 'fade',
      scenes: ['morningPlants', 'morningJog', 'openDoor', 'eveningBike', 'climbStairs', 'treeSwing'],
      themes: ['paperWhite', 'emerald'],
      weather: ['leaves', 'none'],
      keywords: ['mulai', 'kecil', 'hari ini', 'pelan', 'bergerak'],
      hooks: {
        lembut: [
          'Mulai dari yang *kecil* tidak membuatmu lambat. Itu membuatmu bertahan.',
          'Hari baru tidak meminta kamu sempurna. Ia hanya meminta kamu *hadir*.',
          'Kamu boleh mulai lagi sebanyak yang kamu *butuhkan*.',
          'Tanaman tidak tumbuh dalam semalam, dan itu *tidak apa-apa*.'
        ],
        tegas: [
          'Berhenti menunggu Senin, bulan baru, atau tahun baru. Mulai *sekarang*.',
          'Yang kamu butuhkan bukan motivasi besar, tapi *kebiasaan* kecil yang konsisten.',
          'Gagal kemarin bukan alasan untuk tidak *mencoba* hari ini.',
          'Satu persen lebih baik setiap hari sudah *cukup* mengubah hidupmu.'
        ],
        puitis: [
          'Pagi selalu datang tanpa menanyakan *kemarin* kita seperti apa.',
          'Benih paling kecil pun percaya pada *tanah* yang gelap.',
          'Setiap fajar adalah surat dari semesta: *mulailah* lagi, pelan saja.',
          'Aku menata ulang hidupku seperti menata *meja* pagi hari: satu per satu.'
        ]
      },
      stages: {
        luka: [
          'Rasanya aku sudah terlalu jauh *tertinggal*.',
          'Aku sudah mencoba berkali-kali dan *gagal*.',
          'Aku tidak tahu harus mulai dari *mana*.'
        ],
        sudut: [
          'Tidak ada kata terlambat untuk *mulai* lagi.',
          'Yang penting bukan seberapa cepat, tapi kamu *tidak* berhenti.',
          'Mulai dari hal paling kecil yang bisa kamu *selesaikan* hari ini.'
        ],
        harapan: [
          'Setahun lagi, kamu akan bersyukur karena *hari ini* kamu mulai.',
          'Pelan tapi pasti, kamu sedang *menuju* ke arah yang benar.',
          'Hari ini, mulai dari satu hal. Itu *cukup*.'
        ]
      },
      closers: ['Hari ini, mulai dari *satu* hal.', 'Kamu belum *terlambat*.', 'Pelan saja, yang penting *bergerak*.'],
      captions: [
        'Kamu tidak perlu mengubah seluruh hidupmu hari ini. Cukup mulai dari satu hal kecil.',
        'Awal yang kecil tetaplah awal. Dan awal selalu lebih baik daripada menunggu.'
      ],
      tags: ['#mulailagi', '#motivasi', '#progres', '#selfreminder', '#semangatpagi', '#katakata', '#fyp']
    },
    {
      id: 'sendiri',
      label: 'Sendiri, tapi Utuh',
      kicker: 'SENDIRI, TAPI UTUH',
      sub: '— catatan sunyi',
      font: 'serif',
      textAnim: 'blurFocus',
      transition: 'erase',
      scenes: ['parkBench', 'cafeReader', 'ledgeContemplation', 'porchGuitar', 'busStop', 'skywardGaze'],
      themes: ['midnight', 'noir', 'paperWhite'],
      weather: ['stars', 'none'],
      keywords: ['sendiri', 'sunyi', 'utuh', 'cukup', 'kesepian'],
      hooks: {
        lembut: [
          'Sendiri bukan berarti kesepian. Kadang itu satu-satunya cara *mendengar* dirimu sendiri.',
          'Kamu boleh berjalan sendirian, asal tidak *meninggalkan* dirimu di belakang.',
          'Tidak apa-apa tidak punya banyak teman. Yang penting *kamu* ada untuk dirimu.',
          'Ada kedamaian yang hanya bisa ditemukan saat kamu berhenti *mencari* keramaian.'
        ],
        tegas: [
          'Lebih baik sendiri dan *utuh* daripada ramai tapi pura-pura.',
          'Berhenti memaksa masuk ke tempat yang tidak *menginginkan* kamu.',
          'Kamu tidak kurang. Mereka saja yang belum cukup *dewasa* untuk memahami.',
          'Jangan takut sendirian. Takutlah kehilangan *dirimu* demi diterima.'
        ],
        puitis: [
          'Aku duduk di bangku kosong itu, dan ternyata *kesepian* pun bisa menjadi teman.',
          'Bulan tak pernah meminta ditemani. Ia tetap *bersinar* sendirian.',
          'Sunyi bukan musuhku. Ia hanya tamu lama yang *belajar* kukenal.',
          'Di kedai kopi ini, aku bercakap dengan *diriku* sendiri, dan akhirnya akur.'
        ]
      },
      stages: {
        luka: [
          'Aku merasa semua orang punya *tempat*, kecuali aku.',
          'Ramai di sekelilingku, tapi aku tetap merasa *sendirian*.',
          'Aku mulai terbiasa tidak ditanya *kabar*.'
        ],
        sudut: [
          'Sendiri itu bukan hukuman. Kadang itu *ruang* untuk bertumbuh.',
          'Tidak semua orang pantas diberi *akses* ke hatimu.',
          'Kamu lebih lengkap dari yang kamu *kira*.'
        ],
        harapan: [
          'Orang yang tepat akan datang saat kamu sudah *utuh*.',
          'Kamu akan menemukan *tempatmu*. Tidak harus hari ini.',
          'Sampai saat itu, kamu *cukup* untuk dirimu sendiri.'
        ]
      },
      closers: ['Kamu sudah *cukup* untuk dirimu.', 'Sendiri, tapi *utuh*.', 'Dan kamu tetap *berharga*.'],
      captions: [
        'Tidak semua yang sendirian itu kesepian. Beberapa hanya sedang mengenal dirinya lebih dalam.',
        'Kalau hari ini kamu merasa sendirian, ingat: kamu masih punya dirimu, dan itu bukan hal kecil.'
      ],
      tags: ['#sendiri', '#selflove', '#selfreminder', '#quotesindonesia', '#healing', '#katakata', '#fyp']
    }
  ];

  // V6.0: pembuka video & jeda dramatis per mood
  const MOOD_EXTRAS = {
    healing: { delay: 0.8, intro: 'fade' },
    hollow: { delay: 1.5, intro: 'fade' },
    midnight: { delay: 1.3, intro: 'fade' },
    stoic: { delay: 0.7, intro: 'wipe' },
    cinta: { delay: 1.2, intro: 'fade' },
    berani: { delay: 0.6, intro: 'wipe' },
    ikhlas: { delay: 1.2, intro: 'fade' },
    mulai: { delay: 0.5, intro: 'wipe' },
    sendiri: { delay: 1.2, intro: 'fade' }
  };

  // olah satu kalimat pengalaman pengguna menjadi kutipan (pola sudut pandang "aku")
  const STORY_FRAMES = {
    tegas: [
      'Tapi aku *memilih* untuk tidak berhenti di sini.',
      'Dan mulai hari ini aku berhenti *menyalahkan* diriku.',
      'Dan aku *tidak* akan membiarkannya menentukan segalanya.'
    ],
    puitis: [
      'Mungkin begitulah cara *hati* belajar pulang.',
      'Seperti hujan yang akhirnya *reda* tanpa diminta.',
      'Tapi pagi selalu tahu cara *kembali*.'
    ]
  };

  const ACCENT_STOPWORDS = new Set([
    'dengan', 'karena', 'supaya', 'sebuah', 'bahwa', 'tetapi', 'walaupun', 'semua', 'sedang', 'sering',
    'selalu', 'ketika', 'seperti', 'sekarang', 'dirimu', 'bukan', 'hanya', 'tidak', 'tetap', 'harus',
    'dalam', 'untuk', 'akan', 'sudah', 'masih', 'belum', 'pernah', 'orang', 'sendiri', 'sendirian',
    'sekali', 'banyak', 'semoga', 'seperti', 'padahal', 'memang'
  ]);

  const PRESETS = [
    {
      name: 'Memeluk Lutut Kertas Putih',
      desc: 'Pose duduk memeluk lutut dengan arsiran pensil hangat',
      config: {
        engine: 'kneelingSolitude',
        theme: 'paperWhite',
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'serif',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 6,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'RUANG SUNYI',
        mainQuote: 'Ada fase di mana kita hanya butuh *diam*, bukan karena marah, tapi karena terlalu lelah.',
        subQuote: '— catatan harian'
      }
    },
    {
      name: 'Menatap Langit Noir',
      desc: 'Siluet menengadah menatap langit di atas latar gelap',
      config: {
        engine: 'skywardGaze',
        theme: 'noir',
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'sans',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 16,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'HARAPAN BARU',
        mainQuote: 'Terkadang yang kamu butuhkan bukan jawaban, tapi *ruang* untuk bernapas.',
        subQuote: '— menatap ke atas'
      }
    },
    {
      name: 'Duduk di Tepi Dusk',
      desc: 'Pose duduk melamun di tepi langkan dengan nuansa senja',
      config: {
        engine: 'ledgeContemplation',
        theme: 'amber',
        animPosX: -4,
        animPosY: 3,
        animScale: 100,
        fontFamily: 'serif',
        textAnim: 'fadeLine',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 19,
        marginX: 12,
        fontSize: 33,
        lineHeight: 1.34,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 20,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'SENJA & JEDA',
        mainQuote: 'Tenangkan pikiranmu. Tidak semua hal harus *selesai* malam ini juga.',
        subQuote: '— midnight journal'
      }
    },
    {
      name: 'Kejar Layangan Kertas Putih',
      desc: 'Figur anak berlari mengejar layangan di atas kertas bersih',
      config: {
        engine: 'kiteRunner',
        theme: 'paperWhite',
        animPosX: 0,
        animPosY: 0,
        animScale: 100,
        fontFamily: 'sans',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 6,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'PROGRES PELAN',
        mainQuote: 'Tidak apa-apa berjalan *pelan*, asal kamu tidak berhenti melangkah.',
        subQuote: '— catatan harian'
      }
    },
    {
      name: 'Hollow House Noir',
      desc: 'Siluet menunduk & rumah hampa di latar hitam',
      config: {
        engine: 'hollowScribble',
        theme: 'noir',
        animPosX: 0,
        animPosY: 0,
        animScale: 100,
        fontFamily: 'sans',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 22,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 18,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'SILENT THOUGHTS',
        mainQuote: 'Di luar terlihat *utuh*, padahal di dalam sedang merapikan serpihan sendirian.',
        subQuote: '— catatan yang tak terucap'
      }
    },
    {
      name: 'Langkah di Tengah Hujan',
      desc: 'Figur payung berjalan di tengah rintik hujan tenang',
      config: {
        engine: 'rainWalk',
        theme: 'midnight',
        animPosX: 0,
        animPosY: 0,
        animScale: 100,
        fontFamily: 'sans',
        textAnim: 'fadeLine',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 21,
        marginX: 12,
        fontSize: 33,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 16,
        overlayDim: 20,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'JEDA & LELAH',
        mainQuote: 'Terkadang yang kamu butuhkan bukan jawaban, tapi *ruang* untuk bernapas.',
        subQuote: '— catatan tengah malam'
      }
    },
    {
      name: 'Lilin Tulisan Tangan',
      desc: 'Lilin meleleh, teks ditulis pensil dengan garis bawah aksen',
      config: {
        engine: 'candleMelt',
        theme: 'amber',
        weather: 'fireflies',
        weatherIntensity: 45,
        wobble: 40,
        storyMode: true,
        underlineAccent: true,
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'hand',
        textAnim: 'handwrite',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 19,
        marginX: 12,
        fontSize: 34,
        lineHeight: 1.28,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 18,
        showGlassCard: false,
        showDivider: false,
        topKicker: 'SATU CAHAYA KECIL',
        mainQuote: 'Tidak semua yang padam itu *selesai*, ada yang hanya sedang beristirahat.',
        subQuote: '— catatan malam'
      }
    },
    {
      name: 'Pintu Terbuka Senja',
      desc: 'Pintu terbuka dengan cahaya hangat dan daun berguguran',
      config: {
        engine: 'openDoor',
        theme: 'paperWhite',
        weather: 'leaves',
        weatherIntensity: 40,
        wobble: 35,
        storyMode: true,
        underlineAccent: true,
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'serif',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 19,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 8,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'JALAN BARU',
        mainQuote: 'Kadang yang kamu tunggu bukan *kesempatan*, tapi keberanian untuk melangkah masuk.',
        subQuote: '— untuk diri sendiri'
      }
    },
    {
      name: 'Berseri: Lilin 3 Kutipan',
      desc: 'Tiga kutipan beruntun, transisi kertas disobek, lilin padam di akhir',
      config: {
        engine: 'candleMelt',
        theme: 'amber',
        weather: 'fireflies',
        weatherIntensity: 40,
        wobble: 40,
        storyMode: true,
        underlineAccent: true,
        loopDuration: 20,
        multiQuote: true,
        quoteTransition: 'tear',
        extraQuotes: [
          { text: 'Kamu tidak harus *kuat* setiap hari.', sub: '', engine: 'same' },
          { text: 'Pelan-pelan saja, kamu masih *di sini*.', sub: '— catatan malam', engine: 'same' }
        ],
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'hand',
        textAnim: 'handwrite',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 19,
        marginX: 12,
        fontSize: 34,
        lineHeight: 1.28,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 18,
        showGlassCard: false,
        showDivider: false,
        topKicker: 'TIGA CAHAYA KECIL',
        mainQuote: 'Tidak semua orang harus *mengerti* jalanmu.',
        subQuote: ''
      }
    },
    {
      name: 'Berseri: Layangan Putus',
      desc: 'Kejar layangan, benang putus, lalu menatap langit. Tinta menyebar antar kutipan',
      config: {
        engine: 'kiteRunner',
        theme: 'paperWhite',
        weather: 'none',
        wobble: 40,
        storyMode: true,
        underlineAccent: true,
        loopDuration: 20,
        multiQuote: true,
        quoteTransition: 'ink',
        extraQuotes: [
          { text: 'Ada yang *pergi* supaya kamu belajar berdiri sendiri.', sub: '', engine: 'same' },
          { text: 'Dan langit tetap *luas* untuk yang mau menengok.', sub: '— setelah semuanya', engine: 'same' }
        ],
        animPosX: 0,
        animPosY: 2,
        animScale: 100,
        fontFamily: 'serif',
        textAnim: 'blurFocus',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 19,
        marginX: 12,
        fontSize: 32,
        lineHeight: 1.32,
        letterSpacing: 0.2,
        blockGap: 14,
        overlayDim: 8,
        showGlassCard: false,
        showDivider: true,
        topKicker: 'YANG TERLEPAS',
        mainQuote: 'Kamu pernah berlari sekuat tenaga mengejar *sesuatu*.',
        subQuote: ''
      }
    }
  ];

  const DEFAULT_STATE = {
    aspectRatio: '9:16',
    loopDuration: 15,
    motionSpeed: 1.0,
    engine: 'kiteRunner',
    theme: 'paperWhite',
    animPosX: 0,
    animPosY: 0,
    animScale: 100,
    overlayDim: 8,
    enableAudio: false,
    audioVolume: 45,
    scribbleDensity: 75,
    scribbleThreshold: 68,
    scribbleInvert: false,
    topicId: 'healing',
    topKicker: 'PROGRES PELAN',
    mainQuote: 'Tidak apa-apa berjalan *pelan*, asal kamu tidak berhenti melangkah.',
    subQuote: '— catatan harian',
    fontFamily: 'sans',
    textAnim: 'blurFocus',
    textAlign: 'center',
    textPosX: 0,
    textPosY: 20,
    marginX: 12,
    fontSize: 32,
    lineHeight: 1.32,
    letterSpacing: 0.2,
    blockGap: 14,
    watermarkText: '@riz.studio',
    showText: true,
    showDivider: true,
    showGlassCard: false,
    showGrain: true,
    loopFadeOut: true,
    showSafeZone: false,
    wobble: 35,
    weather: 'none',
    weatherIntensity: 60,
    underlineAccent: true,
    audioMode: 'auto',
    storyMode: true,
    multiQuote: false,
    quoteTransition: 'tear',
    exportRes: (() => {
      try {
        return window.matchMedia && window.matchMedia('(pointer: coarse)').matches ? '720' : '1080';
      } catch (e) {
        return '1080';
      }
    })(),
    introFx: 'fade',
    introDur: 1,
    textDelay: 0,
    moodTone: 'campur',
    captionCta: true,
    captionHashtags: true,
    userStory: '',
    extraQuotes: [
      { text: 'Kamu tidak harus *kuat* setiap hari.', sub: '', engine: 'same' },
      { text: 'Pelan-pelan saja, kamu masih *di sini*.', sub: '', engine: 'same' }
    ]
  };

  let state = loadState();
  let dragTargetMode = 'text'; // 'text' | 'anim'

  const canvas = document.getElementById('studioCanvas');
  const ctx = canvas.getContext('2d');
  const canvasFrame = document.getElementById('canvasFrame');
  const safeZoneOverlay = document.getElementById('safeZoneOverlay');
  const snapGuideX = document.getElementById('snapGuideX');
  const snapGuideY = document.getElementById('snapGuideY');
  const previewMeta = document.getElementById('previewMeta');
  const recordStatus = document.getElementById('recordStatus');
  const recordProgress = document.getElementById('recordProgress');
  const recordLabel = document.getElementById('recordLabel');

  function onEl(id, event, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, handler);
    return el;
  }

  function setVal(id, prop, val) {
    const el = document.getElementById(id);
    if (el) el[prop] = val;
  }

  // V5.7: efek gambar tangan (wobble) & pembangkit angka acak deterministik
  let wobbleStep = 0;
  let wobbleAmt = 0;

  function hash2(a, b, c) {
    const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
    return x - Math.floor(x);
  }

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  // V5.8: easing & penanda babak untuk Mode Cerita
  function easeIO(t) {
    const x = clamp01(t);
    return x * x * (3 - 2 * x);
  }

  function seg(n, a, b) {
    return easeIO((n - a) / (b - a));
  }

  const STORY_ENGINES = new Set([
    'kiteRunner',
    'rainWalk',
    'candleMelt',
    'emptyChair',
    'openDoor',
    'parkBench',
    'busStop',
    'paperPlane',
    'fireworksGaze'
  ]);

  function storyOn(engine) {
    return Boolean(state.storyMode) && STORY_ENGINES.has(engine);
  }

  // jarak tempuh latar: berhenti perlahan saat tokoh berhenti berlari
  function storyTravel(n) {
    if (n < 0.4) return n;
    const u = clamp01((n - 0.4) / 0.1);
    return 0.4 + 0.1 * (u - (u * u) / 2);
  }

  function normalizeExtraQuotes(list) {
    if (!Array.isArray(list)) return [];
    return list.slice(0, 3).map((q) => ({
      text: q && typeof q.text === 'string' ? q.text.slice(0, 220) : '',
      sub: q && typeof q.sub === 'string' ? q.sub.slice(0, 90) : '',
      engine: q && typeof q.engine === 'string' ? q.engine : 'same'
    }));
  }

  function ensureOwnExtraQuotes() {
    state.extraQuotes = normalizeExtraQuotes(state.extraQuotes);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // V5.8: getaran per garis. Tiap goresan bergeser sendiri (seperti digambar ulang tiap 1/8 detik)
  const HATCH_ENGINES = new Set([
    'customImageScribble',
    'hollowScribble',
    'shatteredFacade',
    'heavyBurden',
    'dissolvingEcho',
    'pencilSketch',
    'kneelingSolitude',
    'skywardGaze',
    'wearyStride',
    'ledgeContemplation'
  ]);
  const LINE_WOBBLE_NAMES = [
    'beginPath',
    'moveTo',
    'lineTo',
    'bezierCurveTo',
    'quadraticCurveTo',
    'arc',
    'ellipse',
    'strokeRect'
  ];
  let lineWobbleOn = false;

  function installLineWobble(amp, step) {
    if (lineWobbleOn || !(amp > 0)) return;
    lineWobbleOn = true;
    const o = {};
    LINE_WOBBLE_NAMES.forEach((n) => {
      o[n] = ctx[n].bind(ctx);
    });
    let id = 0;
    let vi = 0;
    let ox = 0;
    let oy = 0;
    const fresh = () => {
      id += 1;
      vi = 0;
      ox = (hash2(id, 1.3, step) - 0.5) * 2 * amp;
      oy = (hash2(id, 2.7, step + 41) - 0.5) * 2 * amp;
    };
    const jx = () => {
      vi += 1;
      return ox + (hash2(id, vi, step + 11) - 0.5) * amp * 0.7;
    };
    const jy = () => oy + (hash2(vi, id, step + 23) - 0.5) * amp * 0.7;

    ctx.beginPath = () => {
      fresh();
      o.beginPath();
    };
    ctx.moveTo = (x, y) => o.moveTo(x + jx(), y + jy());
    ctx.lineTo = (x, y) => o.lineTo(x + jx(), y + jy());
    ctx.bezierCurveTo = (a, b, c, d, e, f) =>
      o.bezierCurveTo(a + ox, b + oy, c + ox, d + oy, e + jx(), f + jy());
    ctx.quadraticCurveTo = (a, b, c, d) => o.quadraticCurveTo(a + ox, b + oy, c + jx(), d + jy());
    ctx.arc = (x, y, r, a0, a1, ccw) => o.arc(x + ox, y + oy, r, a0, a1, ccw);
    ctx.ellipse = (x, y, rx, ry, rot, a0, a1, ccw) => o.ellipse(x + ox, y + oy, rx, ry, rot, a0, a1, ccw);
    ctx.strokeRect = (x, y, rw, rh) => {
      fresh();
      o.strokeRect(
        x + ox,
        y + oy,
        rw + (hash2(id, 5, step) - 0.5) * amp,
        rh + (hash2(id, 6, step) - 0.5) * amp
      );
    };
  }

  function removeLineWobble() {
    if (!lineWobbleOn) return;
    LINE_WOBBLE_NAMES.forEach((n) => {
      delete ctx[n];
    });
    lineWobbleOn = false;
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // =========================================================================
  // MESIN KONVERSI RASTER -> ARSIRAN PENSIL BERKUALITAS TINGGI (TERSTRUKTUR)
  // =========================================================================
  function convertCanvasToPencilStrokes(sourceCanvas, options = {}) {
    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    const sctx = sourceCanvas.getContext('2d');
    const imgData = sctx.getImageData(0, 0, sw, sh).data;

    const luma = new Float32Array(sw * sh);
    for (let i = 0; i < sw * sh; i++) {
      const r = imgData[i * 4];
      const g = imgData[i * 4 + 1];
      const b = imgData[i * 4 + 2];
      const a = imgData[i * 4 + 3] / 255;
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      luma[i] = lum * a + (1 - a);
    }

    const density = options.density ?? 0.75;
    const threshold = options.threshold ?? 0.68;
    const invert = Boolean(options.invert);
    const maxStrokes = options.maxStrokes ?? 950;
    const rand = mulberry32(options.seed ?? 202611);

    const getDarkness = (x, y) => {
      const ix = Math.min(sw - 1, Math.max(0, Math.floor(x)));
      const iy = Math.min(sh - 1, Math.max(0, Math.floor(y)));
      const v = luma[iy * sw + ix];
      return invert ? v : 1 - v;
    };

    const getSobel = (x, y) => {
      const ix = Math.min(sw - 2, Math.max(1, Math.floor(x)));
      const iy = Math.min(sh - 2, Math.max(1, Math.floor(y)));
      const tl = luma[(iy - 1) * sw + (ix - 1)];
      const tc = luma[(iy - 1) * sw + ix];
      const tr = luma[(iy - 1) * sw + (ix + 1)];
      const ml = luma[iy * sw + (ix - 1)];
      const mr = luma[iy * sw + (ix + 1)];
      const bl = luma[(iy + 1) * sw + (ix - 1)];
      const bc = luma[(iy + 1) * sw + ix];
      const br = luma[(iy + 1) * sw + (ix + 1)];

      const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      return {
        mag: Math.min(1, Math.hypot(gx, gy) * 0.65),
        dir: Math.atan2(gy, gx) + Math.PI / 2
      };
    };

    const contourStrokes = [];
    const hatchStrokes = [];
    const crossStrokes = [];

    const edgeStep = Math.max(2, Math.round(3.6 - density * 1.4));
    for (let gy = 2; gy < sh - 2; gy += edgeStep) {
      for (let gx = 2; gx < sw - 2; gx += edgeStep) {
        const sob = getSobel(gx, gy);
        const dark = getDarkness(gx, gy);
        if (sob.mag < 0.16 && dark < 0.25) continue;
        if (sob.mag < 0.14) continue;

        const pts = [];
        let cx = gx;
        let cy = gy;
        let angle = sob.dir;
        const steps = 18;
        const stepLen = 1.35;

        for (let s = 0; s < steps; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nextSob = getSobel(cx, cy);
          if (nextSob.mag < 0.11) break;

          let targetAngle = nextSob.dir;
          const diff = Math.atan2(Math.sin(targetAngle - angle), Math.cos(targetAngle - angle));
          if (Math.abs(diff) > Math.PI / 2) {
            targetAngle += Math.PI;
          }
          angle = angle * 0.45 + targetAngle * 0.55 + (rand() - 0.5) * 0.15;
          cx += Math.cos(angle) * stepLen;
          cy += Math.sin(angle) * stepLen;
          if (cx < 1 || cx >= sw - 1 || cy < 1 || cy >= sh - 1) break;
        }

        if (pts.length >= 4) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          contourStrokes.push({ pts, layer: 'outline', avgY });
        }
      }
    }

    const shadeStep = Math.max(2, Math.round(4.4 - density * 2.1));
    const minDarkThreshold = Math.max(0.14, 0.72 - threshold * 0.68);

    for (let gy = 2; gy < sh - 2; gy += shadeStep) {
      for (let gx = 2; gx < sw - 2; gx += shadeStep) {
        const sx = gx + (rand() - 0.5) * shadeStep * 0.7;
        const sy = gy + (rand() - 0.5) * shadeStep * 0.7;
        const dark = getDarkness(sx, sy);
        if (dark < minDarkThreshold) continue;

        const pts = [];
        let cx = sx;
        let cy = sy;
        const baseAngle = -0.78 + (rand() - 0.5) * 0.16;
        const maxLen = Math.round(7 + dark * 13);

        for (let s = 0; s < maxLen; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nx = cx + Math.cos(baseAngle) * 1.45;
          const ny = cy + Math.sin(baseAngle) * 1.45;
          if (nx < 1 || nx >= sw - 1 || ny < 1 || ny >= sh - 1) break;
          if (getDarkness(nx, ny) < minDarkThreshold * 0.85) break;
          cx = nx;
          cy = ny;
        }

        if (pts.length >= 3) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          hatchStrokes.push({ pts, layer: 'hatch', avgY });
        }
      }
    }

    const deepThreshold = Math.max(0.45, minDarkThreshold + 0.24);
    for (let gy = 3; gy < sh - 3; gy += shadeStep + 1) {
      for (let gx = 3; gx < sw - 3; gx += shadeStep + 1) {
        const sx = gx + (rand() - 0.5) * 1.5;
        const sy = gy + (rand() - 0.5) * 1.5;
        const dark = getDarkness(sx, sy);
        if (dark < deepThreshold) continue;

        const pts = [];
        let cx = sx;
        let cy = sy;
        const crossAngle = 0.78 + (rand() - 0.5) * 0.16;
        const maxLen = Math.round(6 + dark * 10);

        for (let s = 0; s < maxLen; s++) {
          pts.push([(cx / sw - 0.5) * 2, (cy / sh - 0.5) * 2]);
          const nx = cx + Math.cos(crossAngle) * 1.45;
          const ny = cy + Math.sin(crossAngle) * 1.45;
          if (nx < 1 || nx >= sw - 1 || ny < 1 || ny >= sh - 1) break;
          if (getDarkness(nx, ny) < deepThreshold * 0.88) break;
          cx = nx;
          cy = ny;
        }

        if (pts.length >= 3) {
          const avgY = pts.reduce((acc, p) => acc + p[1], 0) / pts.length;
          crossStrokes.push({ pts, layer: 'deep', avgY });
        }
      }
    }

    contourStrokes.sort((a, b) => a.avgY - b.avgY);
    hatchStrokes.sort((a, b) => a.avgY - b.avgY);
    crossStrokes.sort((a, b) => a.avgY - b.avgY);

    const cLimit = Math.round(maxStrokes * 0.42);
    const hLimit = Math.round(maxStrokes * 0.36);
    const dLimit = Math.round(maxStrokes * 0.22);

    const selectedContours = contourStrokes.slice(0, cLimit);
    const selectedHatches = hatchStrokes.slice(0, hLimit);
    const selectedCross = crossStrokes.slice(0, dLimit);

    return {
      strokes: [...selectedContours, ...selectedHatches, ...selectedCross],
      aspect: sw / sh
    };
  }

  // =========================================================================
  // GENERATOR 9 TEMPLATE ILUSTRASI FIGUR PENSIL ARSIR
  // =========================================================================
  function buildBuiltinTemplateSketch(templateId) {
    const w = 220;
    const h = 240;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const c = off.getContext('2d');

    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, h);

    if (templateId === 'hollowScribble') {
      const bodyGrad = c.createLinearGradient(0, 105, 0, 235);
      bodyGrad.addColorStop(0, '#18181b');
      bodyGrad.addColorStop(1, '#52525b');
      c.fillStyle = bodyGrad;
      c.beginPath();
      c.moveTo(32, 236);
      c.bezierCurveTo(34, 155, 58, 128, 92, 120);
      c.lineTo(128, 120);
      c.bezierCurveTo(162, 128, 186, 155, 188, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(68, 175);
      c.quadraticCurveTo(64, 205, 66, 236);
      c.moveTo(152, 175);
      c.quadraticCurveTo(156, 205, 154, 236);
      c.stroke();

      c.fillStyle = '#09090b';
      c.beginPath();
      c.ellipse(110, 74, 34, 42, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(92, 68);
      c.lineTo(110, 50);
      c.lineTo(128, 68);
      c.lineTo(124, 68);
      c.lineTo(124, 88);
      c.lineTo(96, 88);
      c.lineTo(96, 68);
      c.closePath();
      c.fill();

      c.strokeStyle = '#09090b';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(89, 70);
      c.lineTo(110, 48);
      c.lineTo(131, 70);
      c.moveTo(104, 88);
      c.lineTo(104, 134);
      c.moveTo(114, 88);
      c.lineTo(114, 146);
      c.stroke();
    } else if (templateId === 'shatteredFacade') {
      const shade = c.createLinearGradient(60, 30, 175, 220);
      shade.addColorStop(0, '#09090b');
      shade.addColorStop(0.55, '#3f3f46');
      shade.addColorStop(1, '#71717a');
      c.fillStyle = shade;

      c.beginPath();
      c.moveTo(45, 236);
      c.bezierCurveTo(48, 170, 65, 142, 84, 126);
      c.bezierCurveTo(64, 106, 60, 62, 86, 40);
      c.bezierCurveTo(108, 22, 138, 32, 146, 56);
      c.lineTo(148, 70);
      c.lineTo(162, 86);
      c.lineTo(149, 91);
      c.lineTo(154, 99);
      c.lineTo(149, 105);
      c.lineTo(151, 114);
      c.bezierCurveTo(146, 122, 132, 124, 122, 121);
      c.bezierCurveTo(124, 142, 154, 154, 172, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(112, 30);
      c.lineTo(118, 64);
      c.lineTo(104, 88);
      c.lineTo(116, 116);
      c.lineTo(102, 152);
      c.lineTo(115, 198);
      c.moveTo(118, 64);
      c.lineTo(142, 74);
      c.moveTo(104, 88);
      c.lineTo(74, 98);
      c.stroke();
    } else if (templateId === 'heavyBurden') {
      c.fillStyle = '#18181b';
      c.beginPath();
      c.arc(86, 64, 26, 0, Math.PI * 2);
      c.arc(112, 56, 30, 0, Math.PI * 2);
      c.arc(136, 68, 24, 0, Math.PI * 2);
      c.arc(98, 76, 24, 0, Math.PI * 2);
      c.fill();

      const bodyGrad = c.createLinearGradient(50, 95, 170, 220);
      bodyGrad.addColorStop(0, '#27272a');
      bodyGrad.addColorStop(1, '#52525b');
      c.fillStyle = bodyGrad;
      c.beginPath();
      c.moveTo(52, 215);
      c.bezierCurveTo(44, 165, 64, 118, 102, 114);
      c.arc(124, 122, 20, -Math.PI * 0.8, Math.PI * 0.4);
      c.bezierCurveTo(156, 128, 174, 164, 164, 215);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(92, 146);
      c.quadraticCurveTo(118, 172, 152, 168);
      c.stroke();

      c.strokeStyle = '#18181b';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(36, 216);
      c.lineTo(184, 216);
      c.stroke();
    } else if (templateId === 'dissolvingEcho') {
      c.fillStyle = '#a1a1aa';
      c.beginPath();
      c.ellipse(92, 68, 22, 26, -0.1, 0, Math.PI * 2);
      c.moveTo(64, 236);
      c.bezierCurveTo(68, 152, 76, 108, 96, 104);
      c.lineTo(114, 104);
      c.lineTo(106, 236);
      c.fill();

      const mainGrad = c.createLinearGradient(85, 45, 145, 235);
      mainGrad.addColorStop(0, '#09090b');
      mainGrad.addColorStop(1, '#3f3f46');
      c.fillStyle = mainGrad;
      c.beginPath();
      c.ellipse(122, 66, 23, 27, 0.12, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(86, 236);
      c.bezierCurveTo(92, 150, 102, 104, 122, 100);
      c.bezierCurveTo(142, 102, 152, 148, 148, 236);
      c.closePath();
      c.fill();

      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      for (let y = 55; y <= 210; y += 16) {
        c.beginPath();
        c.moveTo(42, y);
        c.lineTo(96 + (y % 20), y - 4);
        c.stroke();
      }
    } else if (templateId === 'kneelingSolitude') {
      // Pose 1 Baru: Duduk Memeluk Lutut (Arsir Pensil)
      const grad = c.createLinearGradient(55, 80, 165, 220);
      grad.addColorStop(0, '#09090b');
      grad.addColorStop(0.55, '#27272a');
      grad.addColorStop(1, '#52525b');
      c.fillStyle = grad;

      // Punggung melengkung & kaki tertekuk
      c.beginPath();
      c.moveTo(56, 212);
      c.bezierCurveTo(44, 158, 66, 108, 102, 106);
      c.bezierCurveTo(132, 106, 154, 134, 162, 182);
      c.quadraticCurveTo(166, 206, 146, 212);
      c.closePath();
      c.fill();

      // Kepala menunduk bertumpu di lutut
      c.fillStyle = '#09090b';
      c.beginPath();
      c.ellipse(126, 98, 23, 25, 0.35, 0, Math.PI * 2);
      c.fill();

      // Garis lipatan lutut & lengan memeluk
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(116, 126);
      c.quadraticCurveTo(128, 162, 114, 208);
      c.moveTo(92, 148);
      c.quadraticCurveTo(124, 158, 146, 146);
      c.stroke();

      // Garis lantai tipis
      c.strokeStyle = '#18181b';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(32, 214);
      c.lineTo(188, 214);
      c.stroke();
    } else if (templateId === 'skywardGaze') {
      // Pose 2 Baru: Menengadah Menatap Langit (Arsir Pensil)
      const bodyGrad = c.createLinearGradient(55, 95, 165, 236);
      bodyGrad.addColorStop(0, '#18181b');
      bodyGrad.addColorStop(1, '#52525b');
      c.fillStyle = bodyGrad;

      // Bahu & dada sedikit membusung
      c.beginPath();
      c.moveTo(42, 236);
      c.bezierCurveTo(46, 164, 70, 128, 104, 122);
      c.lineTo(132, 124);
      c.bezierCurveTo(162, 136, 178, 170, 182, 236);
      c.closePath();
      c.fill();

      // Leher & wajah profil mendongak ke atas kanan
      c.fillStyle = '#09090b';
      c.beginPath();
      c.moveTo(98, 126);
      c.lineTo(106, 92);
      c.lineTo(126, 96);
      c.lineTo(122, 128);
      c.closePath();
      c.fill();

      c.beginPath();
      c.ellipse(116, 72, 26, 32, -0.45, 0, Math.PI * 2);
      c.fill();

      // Sorot garis cahaya halus dari sudut kanan atas
      c.strokeStyle = '#3f3f46';
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(192, 24);
      c.lineTo(138, 62);
      c.moveTo(202, 48);
      c.lineTo(146, 80);
      c.stroke();
    } else if (templateId === 'wearyStride') {
      // Pose 3 Baru: Berjalan Membungkuk Pelan (Arsir Pensil)
      const coatGrad = c.createLinearGradient(50, 75, 165, 226);
      coatGrad.addColorStop(0, '#09090b');
      coatGrad.addColorStop(0.6, '#3f3f46');
      coatGrad.addColorStop(1, '#71717a');
      c.fillStyle = coatGrad;

      // Mantel panjang tertiup angin ke belakang
      c.beginPath();
      c.moveTo(94, 86);
      c.bezierCurveTo(128, 86, 144, 122, 148, 184);
      c.lineTo(126, 188);
      c.lineTo(134, 224);
      c.lineTo(120, 224);
      c.lineTo(108, 186);
      c.lineTo(88, 224);
      c.lineTo(74, 224);
      c.lineTo(86, 184);
      c.bezierCurveTo(64, 176, 52, 152, 58, 114);
      c.closePath();
      c.fill();

      // Kepala menunduk melangkah ke kanan
      c.fillStyle = '#09090b';
      c.beginPath();
      c.ellipse(126, 66, 21, 24, 0.32, 0, Math.PI * 2);
      c.fill();

      // Garis lipatan mantel
      c.strokeStyle = '#ffffff';
      c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(104, 108);
      c.quadraticCurveTo(96, 144, 82, 174);
      c.stroke();

      c.strokeStyle = '#18181b';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(34, 225);
      c.lineTo(186, 225);
      c.stroke();
    } else if (templateId === 'ledgeContemplation') {
      // Pose 4 Baru: Duduk di Tepi Langkan / Tebing (Arsir Pensil)
      // Balok langkan di kiri bawah
      const ledgeGrad = c.createLinearGradient(25, 145, 125, 236);
      ledgeGrad.addColorStop(0, '#27272a');
      ledgeGrad.addColorStop(1, '#52525b');
      c.fillStyle = ledgeGrad;
      c.fillRect(24, 148, 96, 88);

      // Figur duduk di tepi menghadap kanan
      c.fillStyle = '#09090b';
      c.beginPath();
      c.ellipse(98, 72, 20, 23, 0.18, 0, Math.PI * 2);
      c.fill();

      // Tubuh & kaki menjuntai ke bawah
      c.beginPath();
      c.moveTo(76, 148);
      c.bezierCurveTo(74, 114, 84, 96, 102, 96);
      c.bezierCurveTo(116, 98, 118, 124, 116, 148);
      c.lineTo(148, 148);
      c.quadraticCurveTo(156, 150, 154, 166);
      c.lineTo(146, 214);
      c.lineTo(132, 214);
      c.lineTo(136, 166);
      c.lineTo(76, 166);
      c.closePath();
      c.fill();

      // Garis tepi langkan terang
      c.strokeStyle = '#ffffff';
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(24, 148);
      c.lineTo(116, 148);
      c.stroke();
    } else {
      // Broken Silhouette (Default Sketsa)
      const grad = c.createLinearGradient(0, 35, 0, 235);
      grad.addColorStop(0, '#18181b');
      grad.addColorStop(1, '#52525b');
      c.fillStyle = grad;

      c.beginPath();
      c.ellipse(112, 68, 30, 38, -0.08, 0, Math.PI * 2);
      c.fill();

      c.beginPath();
      c.moveTo(36, 236);
      c.bezierCurveTo(40, 152, 66, 124, 110, 122);
      c.bezierCurveTo(154, 124, 180, 152, 184, 236);
      c.closePath();
      c.fill();

      c.fillStyle = '#ffffff';
      c.beginPath();
      c.moveTo(110, 198);
      c.bezierCurveTo(84, 178, 84, 150, 100, 150);
      c.bezierCurveTo(106, 150, 110, 156, 110, 160);
      c.bezierCurveTo(110, 156, 114, 150, 120, 150);
      c.bezierCurveTo(136, 150, 136, 178, 110, 198);
      c.fill();

      c.strokeStyle = '#09090b';
      c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(110, 158);
      c.lineTo(106, 170);
      c.lineTo(114, 182);
      c.lineTo(109, 198);
      c.stroke();
    }

    return convertCanvasToPencilStrokes(off, {
      density: 0.82,
      threshold: 0.72,
      invert: false,
      maxStrokes: 880,
      seed: templateId.length * 911
    });
  }

  const BUILTIN_SKETCH_CACHE = {
    hollowScribble: buildBuiltinTemplateSketch('hollowScribble'),
    shatteredFacade: buildBuiltinTemplateSketch('shatteredFacade'),
    heavyBurden: buildBuiltinTemplateSketch('heavyBurden'),
    dissolvingEcho: buildBuiltinTemplateSketch('dissolvingEcho'),
    pencilSketch: buildBuiltinTemplateSketch('pencilSketch'),
    kneelingSolitude: buildBuiltinTemplateSketch('kneelingSolitude'),
    skywardGaze: buildBuiltinTemplateSketch('skywardGaze'),
    wearyStride: buildBuiltinTemplateSketch('wearyStride'),
    ledgeContemplation: buildBuiltinTemplateSketch('ledgeContemplation')
  };

  // =========================================================================
  // KONVERSI GAMBAR UNGGAHAN PENGGUNA
  // =========================================================================
  let uploadedImageEl = null;
  let customScribbleData = null;

  function processImageToScribble(img) {
    if (!img) return;
    const sampleSize = 210;
    const off = document.createElement('canvas');
    const aspect = img.width / img.height;
    let sw = sampleSize;
    let sh = sampleSize;
    if (aspect > 1) {
      sh = Math.max(60, Math.round(sampleSize / aspect));
    } else {
      sw = Math.max(60, Math.round(sampleSize * aspect));
    }
    off.width = sw;
    off.height = sh;
    const octx = off.getContext('2d');
    octx.drawImage(img, 0, 0, sw, sh);

    const density = Number(state.scribbleDensity) / 100;
    const threshold = Number(state.scribbleThreshold) / 100;

    customScribbleData = convertCanvasToPencilStrokes(off, {
      density,
      threshold,
      invert: Boolean(state.scribbleInvert),
      maxStrokes: Math.round(520 + density * 580),
      seed: 202611
    });
  }

  // =========================================================================
  // HELPER POSISI & SKALA ANIMASI (BERLAKU DI SEMUA TEMPLATE)
  // =========================================================================
  function getAnimTransform(w, h, baseCenterXRatio = 0.5, baseCenterYRatio = 0.60) {
    const scaleFactor = Number(state.animScale || 100) / 100;
    const offsetX = w * (Number(state.animPosX || 0) / 100);
    const offsetY = h * (Number(state.animPosY || 0) / 100);
    return {
      cx: w * baseCenterXRatio + offsetX,
      cy: h * baseCenterYRatio + offsetY,
      scale: scaleFactor,
      offsetX,
      offsetY
    };
  }

  // =========================================================================
  // DESAIN PENSIL SATU GARIS (SINGLE-STROKE LINE PENCIL)
  // =========================================================================
  function drawSketchLinePencil(tipX, tipY, theme, alpha, lwScale) {
    if (tipX === null || tipY === null) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(tipX, tipY);
    ctx.rotate(-0.68);

    const s = lwScale * 0.56;
    const lineColor = theme.isLight ? '#18181b' : '#f8fafc';

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.6 * lwScale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(34 * s, -7.2 * s);
    ctx.lineTo(154 * s, -7.2 * s);
    ctx.arc(154 * s, 0, 7.2 * s, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(34 * s, 7.2 * s);
    ctx.closePath();

    ctx.moveTo(13 * s, -2.7 * s);
    ctx.lineTo(13 * s, 2.7 * s);

    ctx.moveTo(34 * s, 0);
    ctx.lineTo(142 * s, 0);

    ctx.moveTo(142 * s, -7.2 * s);
    ctx.lineTo(142 * s, 7.2 * s);

    ctx.moveTo(148 * s, -7.2 * s);
    ctx.lineTo(148 * s, 7.2 * s);

    ctx.stroke();
    ctx.restore();
  }

  // RENDERER SKETSA PENSIL TERPADU
  function renderPencilSketchData(sketchData, cx, cy, drawW, drawH, theme, phase, normT, lwScale, isCustomImage = false) {
    const strokes = sketchData.strokes;
    const total = strokes.length;
    if (total === 0) return;

    const revealP = Math.min(1, normT / 0.92);
    const loopFade = state.loopFadeOut && normT > 0.93 ? Math.max(0.2, 1 - (normT - 0.93) / 0.07) : 1;

    const exactStrokeIdx = revealP * total;
    const visibleStrokes = Math.min(total, Math.ceil(exactStrokeIdx));

    let activeTipX = null;
    let activeTipY = null;

    const colOutline = theme.isLight ? 'rgba(12, 12, 15, 0.88)' : 'rgba(248, 250, 252, 0.86)';
    const colHatch = theme.isLight ? 'rgba(24, 24, 28, 0.56)' : 'rgba(226, 232, 240, 0.50)';
    const colDeep = theme.isLight ? 'rgba(10, 10, 12, 0.78)' : 'rgba(248, 250, 252, 0.74)';

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const breathY = Math.sin(phase) * 0.008 * drawH;

    for (let s = 0; s < visibleStrokes; s++) {
      const st = strokes[s];
      const pts = st.pts;
      const isLastDrawing = s === visibleStrokes - 1 && revealP < 0.998;
      const subProgress = isLastDrawing ? exactStrokeIdx - Math.floor(exactStrokeIdx) : 1;
      const ptCount = Math.max(2, Math.ceil(pts.length * subProgress));

      if (st.layer === 'outline') {
        ctx.strokeStyle = colOutline;
        ctx.lineWidth = (isCustomImage ? 1.85 : 1.95) * lwScale;
        ctx.globalAlpha = loopFade;
      } else if (st.layer === 'deep') {
        ctx.strokeStyle = colDeep;
        ctx.lineWidth = (isCustomImage ? 1.65 : 1.75) * lwScale;
        ctx.globalAlpha = loopFade;
      } else {
        ctx.strokeStyle = colHatch;
        ctx.lineWidth = (isCustomImage ? 1.35 : 1.45) * lwScale;
        ctx.globalAlpha = loopFade;
      }

      ctx.beginPath();
      for (let i = 0; i < ptCount; i++) {
        const jAmt = wobbleAmt * drawW * 0.006;
        const jx = jAmt
          ? (hash2(s, 0.5, wobbleStep) - 0.5) * jAmt * 2 + (hash2(s, i + 1, wobbleStep) - 0.5) * jAmt * 0.6
          : 0;
        const jy = jAmt
          ? (hash2(s, 1.5, wobbleStep + 91) - 0.5) * jAmt * 2 + (hash2(i + 1, s, wobbleStep + 7) - 0.5) * jAmt * 0.6
          : 0;
        const px = cx + pts[i][0] * (drawW * 0.5) + jx;
        const py = cy + pts[i][1] * (drawH * 0.5) + breathY + jy;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);

        if (isLastDrawing && i === ptCount - 1) {
          activeTipX = px;
          activeTipY = py;
        }
      }
      ctx.stroke();
    }

    if (revealP < 0.998) {
      drawSketchLinePencil(activeTipX, activeTipY, theme, 0.95 * loopFade, lwScale);
    }

    ctx.restore();
  }

  function renderCustomImageScribble(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const tf = getAnimTransform(w, h, 0.5, 0.60);
    const lwScale = (w / 1080) * Math.max(0.65, Math.sqrt(tf.scale));

    if (!customScribbleData || customScribbleData.strokes.length === 0) {
      ctx.save();
      ctx.fillStyle = theme.inkSecondary;
      ctx.font = getFontString(500, Math.round(28 * (w / 1080)));
      ctx.textAlign = 'center';
      ctx.fillText('Unggah gambar di panel kiri untuk memulai sketsa pensil', tf.cx, tf.cy);
      ctx.restore();
      return;
    }

    const boxSize = Math.min(w * 0.86, h * 0.58) * tf.scale;
    const drawW = customScribbleData.aspect >= 1 ? boxSize : boxSize * customScribbleData.aspect;
    const drawH = customScribbleData.aspect >= 1 ? boxSize / customScribbleData.aspect : boxSize;

    renderPencilSketchData(customScribbleData, tf.cx, tf.cy, drawW, drawH, theme, phase, normT, lwScale, true);
  }

  // PARTICLE POOLS
  const pencilDustSeeds = Array.from({ length: 24 }, (_, i) => ({
    x: (((i * 47) % 100) / 100 - 0.5) * 0.60,
    y: (((i * 83) % 100) / 100 - 0.5) * 0.60,
    size: 1.2 + (i % 3) * 0.7,
    driftX: 0.03 + (i % 5) * 0.015,
    driftY: -0.04 - (i % 4) * 0.018,
    phase: (i * 1.13) % (Math.PI * 2)
  }));

  const shatterShardSeeds = Array.from({ length: 10 }, (_, i) => {
    const rand = mulberry32(550 + i);
    return {
      x: (rand() - 0.5) * 0.28,
      y: -0.18 + rand() * 0.28,
      vx: (rand() - 0.5) * 0.14,
      vy: 0.10 + rand() * 0.20,
      rot: (rand() - 0.5) * 1.2,
      size: 0.022 + rand() * 0.024,
      phase: rand() * Math.PI * 2
    };
  });

  // =========================================================================
  // HELPER MENGGAMBAR FIGUR GARIS MINIMALIS ESTETIK (ORGANIC LINE ART)
  // =========================================================================
  function drawGroundLine(cx, y, s, width = 165) {
    ctx.beginPath();
    ctx.moveTo(cx - width * s, y);
    ctx.quadraticCurveTo(cx, y - 2.5 * s, cx + width * s, y);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha *= 0.32;
    ctx.beginPath();
    ctx.moveTo(cx - width * 0.65 * s, y + 7 * s);
    ctx.lineTo(cx + width * 0.65 * s, y + 7 * s);
    ctx.stroke();
    ctx.restore();
  }

  function drawAtmosphericMotes(cx, cy, s, phase, normT, theme) {
    ctx.save();
    ctx.fillStyle = theme.accent;
    for (let i = 0; i < 8; i++) {
      const p = (normT + i * 0.13) % 1;
      const mx = cx + Math.sin(phase * 1.5 + i * 1.9) * (95 + i * 8) * s;
      const my = cy + (0.45 - p) * 190 * s;
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.35;
      ctx.beginPath();
      ctx.arc(mx, my, (1.1 + (i % 2) * 0.6) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLineHuman(x, y, s, opts = {}) {
    const {
      headR = 11.5,
      torsoLen = 36,
      lean = 0,
      headTilt = 0,
      leftLeg = 0.2,
      rightLeg = -0.2,
      leftKnee = 0.1,
      rightKnee = 0.1,
      leftArm = 0.3,
      rightArm = -0.3,
      leftElbow = 0.2,
      rightElbow = 0.2,
      scarfWave = null,
      hairWave = null,
      bag = false,
      shadowY = null
    } = opts;

    if (shadowY !== null) {
      ctx.save();
      ctx.globalAlpha *= 0.22;
      ctx.beginPath();
      ctx.ellipse(x, shadowY, 16 * s, 2.6 * s, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    const neckX = x + Math.sin(lean) * torsoLen * s;
    const neckY = y - Math.cos(lean) * torsoLen * s;
    const headX = neckX + Math.sin(lean + headTilt) * (headR + 3.5) * s;
    const headY = neckY - Math.cos(lean + headTilt) * (headR + 3.5) * s;

    ctx.beginPath();
    ctx.arc(headX, headY, headR * s, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha *= 0.32;
    ctx.beginPath();
    ctx.arc(headX + 0.8 * s, headY - 0.6 * s, headR * 1.04 * s, 0.2, Math.PI * 1.65);
    ctx.stroke();
    ctx.restore();

    if (hairWave !== null) {
      ctx.beginPath();
      ctx.moveTo(headX - headR * 0.7 * s, headY - headR * 0.4 * s);
      ctx.quadraticCurveTo(
        headX - (headR + 10) * s,
        headY + Math.sin(hairWave) * 4 * s,
        headX - (headR + 16) * s,
        headY + (4 + Math.cos(hairWave) * 5) * s
      );
      ctx.stroke();
    }

    const midSpineX = (x + neckX) * 0.5 - Math.sin(lean) * 2.5 * s;
    const midSpineY = (y + neckY) * 0.5;
    ctx.beginPath();
    ctx.moveTo(neckX, neckY);
    ctx.quadraticCurveTo(midSpineX, midSpineY, x, y);
    ctx.stroke();

    const thighL = 21 * s;
    const shinL = 21 * s;
    const drawOrganicLimb = (startX, startY, ang1, ang2, len1, len2) => {
      const jx = startX + Math.sin(ang1) * len1;
      const jy = startY + Math.cos(ang1) * len1;
      const ex = jx + Math.sin(ang1 + ang2) * len2;
      const ey = jy + Math.cos(ang1 + ang2) * len2;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(jx, jy, ex, ey);
      ctx.stroke();
      return { jx, jy, ex, ey };
    };

    drawOrganicLimb(x, y, leftLeg, leftKnee, thighL, shinL);
    drawOrganicLimb(x, y, rightLeg, rightKnee, thighL, shinL);

    const shoulderX = neckX + Math.sin(lean) * 4.5 * s;
    const shoulderY = neckY + Math.cos(lean) * 4.5 * s;
    const upperArm = 17 * s;
    const foreArm = 17 * s;

    const leftHand = drawOrganicLimb(shoulderX, shoulderY, leftArm, leftElbow, upperArm, foreArm);
    const rightHand = drawOrganicLimb(shoulderX, shoulderY, rightArm, rightElbow, upperArm, foreArm);

    if (scarfWave !== null) {
      ctx.beginPath();
      ctx.moveTo(neckX, neckY + 2 * s);
      ctx.bezierCurveTo(
        neckX - 12 * s,
        neckY + (3 + Math.sin(scarfWave) * 5) * s,
        neckX - 24 * s,
        neckY + (1 - Math.cos(scarfWave) * 6) * s,
        neckX - 36 * s,
        neckY + (4 + Math.sin(scarfWave + 1) * 7) * s
      );
      ctx.stroke();
    }

    if (bag) {
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo(x - 9 * s, y - 3 * s);
      ctx.stroke();
      ctx.strokeRect(x - 15 * s, y - 3 * s, 11 * s, 13 * s);
    }

    return { headX, headY, neckX, neckY, hipX: x, hipY: y, leftHand, rightHand };
  }

  function setupLineScene(w, h, theme, normT, baseYRatio = 0.72) {
    const adjustedRatio = h > w ? baseYRatio : 0.62;
    const tf = getAnimTransform(w, h, 0.5, adjustedRatio);
    const s = (Math.min(w, h) / 450) * tf.scale;
    const lw = Math.max(1.35, 2.05 * (w / 1080) * Math.max(0.72, Math.sqrt(tf.scale)));
    const loopFade = state.loopFadeOut && normT > 0.93 ? Math.max(0.15, 1 - (normT - 0.93) / 0.07) : 1;

    ctx.save();
    ctx.strokeStyle = theme.inkPrimary;
    ctx.fillStyle = theme.inkPrimary;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = 0.9 * loopFade;

    drawAtmosphericMotes(tf.cx, tf.cy - 20 * s, s, normT * Math.PI * 2, normT, theme);

    return { tf, s, lw, loopFade };
  }

  // =========================================================================
  // 20 RENDERER ADEGAN GARIS BERGERAK
  // =========================================================================

  // 1. KEJAR LAYANGAN
  function renderKiteRunner(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V5.8 Mode Cerita: berlari -> benang putus -> berhenti menatap layangan pergi
    const story = storyOn('kiteRunner');
    const snapT = 0.42;
    const runAmp = story ? 1 - seg(normT, 0.38, 0.5) : 1;
    const travel = story ? storyTravel(normT) : normT;
    const tension = story && normT < snapT ? seg(normT, 0.28, snapT) : 0;

    const groundY = tf.cy + 56 * s;
    const runCycle = phase * 3.5;
    const bobY = Math.abs(Math.sin(runCycle)) * 6.5 * s * runAmp;
    const strideShift = Math.sin(phase * 1.5) * 10 * s * runAmp;

    ctx.save();
    ctx.globalAlpha *= 0.25;
    for (let c = 0; c < 2; c++) {
      const cloudX = tf.cx - 120 * s + (((c * 165 - normT * 90) % 280 + 280) % 280) * s;
      const cloudY = tf.cy - 125 * s + c * 22 * s;
      ctx.beginPath();
      ctx.moveTo(cloudX - 24 * s, cloudY);
      ctx.quadraticCurveTo(cloudX - 10 * s, cloudY - 11 * s, cloudX + 4 * s, cloudY - 3 * s);
      ctx.quadraticCurveTo(cloudX + 16 * s, cloudY - 10 * s, cloudX + 28 * s, cloudY);
      ctx.stroke();
    }
    ctx.restore();

    drawGroundLine(tf.cx, groundY, s, 165);

    for (let i = 0; i < 7; i++) {
      const gx = tf.cx - 145 * s + (((i * 48 - travel * 260) % 290 + 290) % 290) * s;
      const sway = Math.sin(phase * 4 + i) * 4.5 * s;
      ctx.beginPath();
      ctx.moveTo(gx, groundY);
      ctx.quadraticCurveTo(gx - 2 * s, groundY - 5 * s, gx - 4 * s + sway, groundY - 9 * s);
      ctx.moveTo(gx, groundY);
      ctx.quadraticCurveTo(gx + 2 * s, groundY - 4 * s, gx + 5 * s + sway, groundY - 7 * s);
      ctx.stroke();
    }

    const runnerX = tf.cx - 38 * s + strideShift;
    const rs = Math.sin(runCycle) * runAmp;
    const person = drawLineHuman(runnerX, groundY - 39 * s - bobY, s * 0.9, {
      lean: 0.26 * runAmp + 0.03 * (1 - runAmp),
      headTilt: -0.18 - 0.42 * (1 - runAmp),
      hairWave: phase * 6,
      shadowY: groundY,
      leftLeg: rs * 0.68,
      rightLeg: -rs * 0.68,
      leftKnee: Math.max(0.05, -rs) * 0.85,
      rightKnee: Math.max(0.05, rs) * 0.85,
      leftArm: -0.9 * runAmp - 0.2 * (1 - runAmp) + rs * 0.22,
      rightArm: 0.55 * runAmp + 0.1 * (1 - runAmp) - rs * 0.38,
      leftElbow: -0.45,
      rightElbow: -0.65
    });

    const baseKX = tf.cx + 82 * s + Math.sin(phase * 2) * 15 * s;
    const baseKY = tf.cy - 118 * s + Math.cos(phase * 2.5) * 11 * s;
    let kiteX = baseKX;
    let kiteY = baseKY;
    let kiteTilt = 0.36 + Math.sin(phase * 2) * 0.16;
    let kiteScale = 1;
    let kiteAlpha = 1;
    const snapped = story && normT >= snapT;
    if (tension > 0) kiteX += Math.sin(normT * 520) * 2.4 * s * tension;
    if (snapped) {
      const u = (normT - snapT) / (1 - snapT);
      const ue = easeIO(u);
      kiteX = baseKX + ue * 88 * s + Math.sin(u * 9) * 8 * s * (1 - u);
      kiteY = baseKY - ue * 70 * s + Math.cos(u * 7) * 6 * s;
      kiteScale = 1 - ue * 0.58;
      kiteTilt = 0.36 + u * 1.9 + Math.sin(u * 11) * 0.25;
      kiteAlpha = 1 - ue * 0.35;
    }

    if (!snapped) {
      const sag = (20 + Math.sin(phase * 3.5) * 5) * (1 - 0.85 * tension);
      ctx.beginPath();
      ctx.moveTo(person.leftHand.ex, person.leftHand.ey);
      ctx.quadraticCurveTo(
        (person.leftHand.ex + kiteX) * 0.5,
        (person.leftHand.ey + kiteY) * 0.5 + sag * s,
        kiteX,
        kiteY
      );
      ctx.stroke();
    } else {
      // benang putus: ujung di tangan jatuh lemas, ekor benang ikut terbang
      const dropU = easeIO((normT - snapT) / 0.25);
      const hx = person.leftHand.ex;
      const hy = person.leftHand.ey;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.quadraticCurveTo(
        hx + 22 * s,
        hy + (-14 + dropU * 22) * s,
        hx + (34 - dropU * 10) * s + Math.sin(phase * 5) * 3 * s * (1 - dropU),
        hy + (-40 + dropU * 70) * s
      );
      ctx.stroke();

      ctx.save();
      ctx.globalAlpha *= 0.8 * kiteAlpha;
      ctx.beginPath();
      ctx.moveTo(kiteX, kiteY);
      ctx.quadraticCurveTo(
        kiteX - 22 * s * kiteScale,
        kiteY + 46 * s * kiteScale,
        kiteX - 70 * s * kiteScale + Math.sin(phase * 4) * 6 * s,
        kiteY + 86 * s * kiteScale
      );
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha *= kiteAlpha;
    ctx.translate(kiteX, kiteY);
    ctx.rotate(kiteTilt);
    ctx.scale(kiteScale, kiteScale);
    ctx.lineWidth /= kiteScale;
    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(0, -23 * s);
    ctx.lineTo(17 * s, 0);
    ctx.lineTo(0, 27 * s);
    ctx.lineTo(-17 * s, 0);
    ctx.closePath();
    ctx.moveTo(0, -23 * s);
    ctx.lineTo(0, 27 * s);
    ctx.moveTo(-17 * s, 0);
    ctx.lineTo(17 * s, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 27 * s);
    ctx.bezierCurveTo(
      Math.sin(phase * 5) * 13 * s,
      43 * s,
      -Math.sin(phase * 5) * 15 * s,
      58 * s,
      Math.cos(phase * 5) * 11 * s,
      74 * s
    );
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // 2. LANGKAH DI TENGAH HUJAN
  function renderRainWalk(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V5.8 Mode Cerita: hujan deras -> mereda & tokoh berhenti -> payung menutup, cahaya muncul
    const story = storyOn('rainWalk');
    const rainK = story ? 1 - seg(normT, 0.34, 0.66) : 1;
    const walkAmp = story ? 1 - seg(normT, 0.52, 0.64) : 1;
    const umb = story ? 1 - seg(normT, 0.62, 0.74) : 1;
    const rayK = story ? seg(normT, 0.7, 0.86) : 0;

    const groundY = tf.cy + 58 * s;
    const walkCycle = phase * 2;
    const ws = Math.sin(walkCycle) * walkAmp;
    const bobY = Math.abs(Math.sin(walkCycle)) * 3.2 * s * walkAmp;
    const swayX = Math.sin(phase) * 6 * s * walkAmp;

    drawGroundLine(tf.cx, groundY, s, 165);

    const person = drawLineHuman(tf.cx - 8 * s + swayX, groundY - 40 * s - bobY, s * 0.96, {
      lean: 0.08 * walkAmp + 0.01 * (1 - walkAmp),
      headTilt: 0.1 - 0.52 * (1 - walkAmp),
      scarfWave: phase * 3.5,
      shadowY: groundY,
      leftLeg: ws * 0.36,
      rightLeg: -ws * 0.36,
      leftKnee: Math.max(0, -ws) * 0.38,
      rightKnee: Math.max(0, ws) * 0.38,
      leftArm: -0.65 + (1 - umb) * 0.5,
      rightArm: 0.18 + ws * 0.16,
      leftElbow: -0.78,
      rightElbow: -0.2
    });

    const poleK = 0.38 + 0.62 * umb;
    const ux = person.leftHand.ex + 4 * s;
    const uy = person.leftHand.ey - 52 * s * poleK;
    ctx.beginPath();
    ctx.moveTo(person.leftHand.ex, person.leftHand.ey + 6 * s);
    ctx.lineTo(ux, uy);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(
      ux,
      uy + 24 * s * umb,
      (12 + 33 * umb) * s,
      Math.PI * (1.5 - 0.06 - 0.32 * umb),
      Math.PI * (1.5 + 0.06 + 0.32 * umb)
    );
    ctx.stroke();

    ctx.strokeStyle = theme.inkPrimary;
    ctx.globalAlpha *= 0.42;
    const nDrops = Math.round(26 * rainK);
    for (let i = 0; i < nDrops; i++) {
      const p = (normT * 2.4 + i * 0.17) % 1;
      const rx = tf.cx - 145 * s + ((i * 37) % 290) * s - p * 24 * s;
      const ry = tf.cy - 135 * s + p * 193 * s;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 3.5 * s, ry + 11 * s);
      ctx.stroke();
    }

    for (let r = 0; r < 4; r++) {
      const rp = (normT * 1.6 + r * 0.25) % 1;
      const rpx = tf.cx + (r - 1.5) * 65 * s;
      ctx.globalAlpha = (1 - rp) * 0.45 * rainK;
      ctx.beginPath();
      ctx.ellipse(rpx, groundY + 3 * s, (5 + rp * 20) * s, (1.5 + rp * 5) * s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (rayK > 0) {
      const ox = tf.cx + 105 * s;
      const oy = tf.cy - 150 * s;
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha = 0.8 * rayK;
      ctx.beginPath();
      ctx.arc(ox, oy, 18 * s, 0, Math.PI * 2);
      ctx.stroke();
      for (let r = 0; r < 6; r++) {
        const a = 1.95 + r * 0.17;
        ctx.globalAlpha = (0.6 - r * 0.06) * rayK;
        ctx.beginPath();
        ctx.moveTo(ox + Math.cos(a) * 30 * s, oy + Math.sin(a) * 30 * s);
        ctx.lineTo(ox + Math.cos(a) * (150 + r * 12) * s, oy + Math.sin(a) * (150 + r * 12) * s);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // 3. BANGKU TAMAN BERDUA
  function renderParkBench(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V6.0 Mode Cerita: berdua -> satu berdiri lalu pergi -> tinggal sendiri menatap lampu
    const story = storyOn('parkBench');
    const rise = story ? seg(normT, 0.34, 0.44) : 0;
    const walkU = story ? seg(normT, 0.44, 0.88) : 0;
    const lonely = story ? seg(normT, 0.7, 0.86) : 0;

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 170);

    const lampX = tf.cx + 112 * s;
    ctx.beginPath();
    ctx.moveTo(lampX, groundY);
    ctx.lineTo(lampX, groundY - 165 * s);
    ctx.quadraticCurveTo(lampX, groundY - 176 * s, lampX - 24 * s, groundY - 172 * s);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    ctx.strokeRect(lampX - 31 * s, groundY - 172 * s, 14 * s, 17 * s);
    ctx.save();
    ctx.globalAlpha *= 0.25 + 0.15 * lonely;
    ctx.beginPath();
    ctx.arc(lampX - 24 * s, groundY - 163 * s, (22 + Math.sin(phase * 2) * 3 + lonely * 6) * s, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = theme.inkPrimary;

    const bx = tf.cx - 18 * s;
    const seatY = groundY - 23 * s;
    ctx.beginPath();
    ctx.moveTo(bx - 54 * s, seatY);
    ctx.lineTo(bx + 54 * s, seatY);
    ctx.moveTo(bx - 54 * s, seatY - 22 * s);
    ctx.lineTo(bx + 54 * s, seatY - 22 * s);
    ctx.moveTo(bx - 44 * s, seatY - 22 * s);
    ctx.lineTo(bx - 44 * s, groundY);
    ctx.moveTo(bx + 44 * s, seatY - 22 * s);
    ctx.lineTo(bx + 44 * s, groundY);
    ctx.stroke();

    const nod = Math.sin(phase * 2) * 0.14;
    drawLineHuman(bx - 21 * s, seatY, s * 0.9, {
      lean: 0.06,
      headTilt: nod * (1 - lonely * 0.7) - 0.3 * lonely,
      leftLeg: -0.05,
      rightLeg: 0.05,
      leftKnee: 1.45,
      rightKnee: 1.45,
      leftArm: 0.25,
      rightArm: 0.35 + Math.sin(phase * 2) * 0.12,
      leftElbow: 0.8,
      rightElbow: 0.72
    });

    // orang kedua: duduk -> berdiri -> berjalan pergi
    const alpha2 = story ? 1 - seg(walkU, 0.62, 1) : 1;
    if (alpha2 > 0.02) {
      const walking = story && walkU > 0.001 && walkU < 0.999;
      const ws = walking ? Math.sin(normT * 60) : 0;
      ctx.save();
      ctx.globalAlpha *= alpha2;
      drawLineHuman(bx + 20 * s + walkU * 230 * s, seatY - rise * 13.5 * s, s * 0.88, {
        lean: -0.06 + 0.16 * rise,
        headTilt: -nod * 0.85 * (1 - rise),
        hairWave: phase * 2,
        leftLeg: -0.05 * (1 - rise) + ws * 0.34,
        rightLeg: 0.05 * (1 - rise) - ws * 0.34,
        leftKnee: 1.45 * (1 - rise) + 0.08 * rise + Math.max(0, -ws) * 0.35,
        rightKnee: 1.45 * (1 - rise) + 0.08 * rise + Math.max(0, ws) * 0.35,
        leftArm: -0.25 + rise * 0.4 + ws * 0.2,
        rightArm: -0.15 - rise * 0.1 - ws * 0.2,
        leftElbow: -0.8 * (1 - rise) - 0.2 * rise,
        rightElbow: -0.8 * (1 - rise) - 0.2 * rise
      });
      ctx.restore();
    }

    ctx.strokeStyle = theme.accent;
    for (let i = 0; i < 6; i++) {
      const lp = (normT + i * 0.18) % 1;
      const lx = tf.cx - 110 * s + i * 42 * s + Math.sin(phase * 2.5 + i) * 20 * s;
      const ly = tf.cy - 115 * s + lp * 170 * s;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 4 * s, 1.8 * s, Math.sin(phase * 3 + i), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. MENUNGGU KERETA
  function renderTrainWait(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const platformY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, platformY, s, 170);

    const trainCycle = (normT * 1.35) % 1;
    const trainX = tf.cx - 340 * s + trainCycle * 680 * s;
    const trainY = platformY - 56 * s;
    ctx.save();
    ctx.globalAlpha *= 0.42;
    for (let c = 0; c < 3; c++) {
      const cxCar = trainX + c * 96 * s;
      ctx.strokeRect(cxCar, trainY, 88 * s, 45 * s);
      ctx.strokeRect(cxCar + 12 * s, trainY + 10 * s, 24 * s, 15 * s);
      ctx.strokeRect(cxCar + 52 * s, trainY + 10 * s, 24 * s, 15 * s);
    }
    ctx.restore();

    drawLineHuman(tf.cx - 45 * s, platformY - 40 * s, s * 0.96, {
      lean: 0.04,
      headTilt: Math.sin(phase) * 0.1,
      scarfWave: phase * 5,
      hairWave: phase * 5,
      shadowY: platformY,
      leftLeg: -0.07,
      rightLeg: 0.07,
      leftKnee: 0.04,
      rightKnee: 0.04,
      leftArm: 0.12,
      rightArm: -0.1,
      bag: true
    });
    ctx.restore();
  }

  // 5. MEJA KERJA TENGAH MALAM
  function renderMidnightDesk(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const floorY = tf.cy + 58 * s;
    const deskY = floorY - 40 * s;

    drawGroundLine(tf.cx, floorY, s, 155);

    ctx.beginPath();
    ctx.moveTo(tf.cx - 92 * s, deskY);
    ctx.lineTo(tf.cx + 92 * s, deskY);
    ctx.moveTo(tf.cx - 78 * s, deskY);
    ctx.lineTo(tf.cx - 78 * s, floorY);
    ctx.moveTo(tf.cx + 78 * s, deskY);
    ctx.lineTo(tf.cx + 78 * s, floorY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(tf.cx - 10 * s, deskY);
    ctx.lineTo(tf.cx + 22 * s, deskY);
    ctx.lineTo(tf.cx + 30 * s, deskY - 23 * s);
    ctx.stroke();

    const lampTopX = tf.cx + 56 * s;
    const lampTopY = deskY - 50 * s;
    ctx.beginPath();
    ctx.moveTo(tf.cx + 66 * s, deskY);
    ctx.lineTo(tf.cx + 72 * s, deskY - 26 * s);
    ctx.lineTo(lampTopX, lampTopY);
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha *= 0.28;
    ctx.beginPath();
    ctx.moveTo(lampTopX, lampTopY);
    ctx.lineTo(tf.cx - 15 * s, deskY);
    ctx.lineTo(tf.cx + 52 * s, deskY);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    ctx.strokeRect(tf.cx - 45 * s, deskY - 12 * s, 10 * s, 12 * s);
    for (let i = 0; i < 2; i++) {
      const sp = (normT * 1.5 + i * 0.5) % 1;
      const sy = deskY - 15 * s - sp * 24 * s;
      const sx = tf.cx - 40 * s + Math.sin(phase * 3 + i) * 3.5 * s;
      ctx.save();
      ctx.globalAlpha *= 1 - sp;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2 * s, 0, Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    const typeMotion = Math.sin(phase * 6) * 0.08;
    drawLineHuman(tf.cx - 56 * s, deskY + 8 * s, s * 0.9, {
      lean: 0.24,
      headTilt: 0.2,
      leftLeg: 0.05,
      rightLeg: 0.15,
      leftKnee: 1.4,
      rightKnee: 1.4,
      leftArm: 0.85 + typeMotion,
      rightArm: 0.95 - typeMotion,
      leftElbow: -0.75,
      rightElbow: -0.75
    });
    ctx.restore();
  }

  // 6. MENATAP JENDELA MALAM
  function renderNightWindow(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.70);

    const winX = tf.cx - 72 * s;
    const winY = tf.cy - 98 * s;
    const winW = 144 * s;
    const winH = 132 * s;

    ctx.strokeRect(winX, winY, winW, winH);
    ctx.beginPath();
    ctx.moveTo(tf.cx, winY);
    ctx.lineTo(tf.cx, winY + winH);
    ctx.moveTo(winX, winY + winH * 0.5);
    ctx.lineTo(winX + winW, winY + winH * 0.5);
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(winX + 108 * s, winY + 32 * s, 11 * s, 0.4, Math.PI * 1.6);
    ctx.stroke();
    ctx.restore();

    const sway = Math.sin(phase * 2) * 9 * s;
    ctx.beginPath();
    ctx.moveTo(winX, winY);
    ctx.quadraticCurveTo(winX + 18 * s + sway, winY + winH * 0.5, winX + 8 * s + sway * 1.4, winY + winH);
    ctx.stroke();

    const floorY = winY + winH + 62 * s;
    drawGroundLine(tf.cx, floorY, s, 145);

    drawLineHuman(tf.cx - 22 * s, floorY - 40 * s, s * 0.94, {
      lean: -0.05,
      headTilt: -0.16 + Math.sin(phase) * 0.06,
      shadowY: floorY,
      leftLeg: -0.06,
      rightLeg: 0.06,
      leftArm: 0.1,
      rightArm: -0.1
    });
    ctx.restore();
  }

  // 7. MENYUSURI SEPEDA SORE
  function renderEveningBike(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const roadY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, roadY, s, 170);

    const wheelR = 21 * s;
    const rwX = tf.cx - 35 * s;
    const fwX = tf.cx + 37 * s;
    const wheelY = roadY - wheelR;
    const spin = phase * 4;

    [rwX, fwX].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, wheelY, wheelR, 0, Math.PI * 2);
      ctx.stroke();
      for (let sp = 0; sp < 4; sp++) {
        const a = spin + (sp * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(wx - Math.cos(a) * wheelR, wheelY - Math.sin(a) * wheelR);
        ctx.lineTo(wx + Math.cos(a) * wheelR, wheelY + Math.sin(a) * wheelR);
        ctx.stroke();
      }
    });

    const crankX = tf.cx - 4 * s;
    const crankY = wheelY;
    const seatX = tf.cx - 17 * s;
    const seatY = wheelY - 31 * s;
    const handleX = tf.cx + 23 * s;
    const handleY = wheelY - 35 * s;

    ctx.beginPath();
    ctx.moveTo(rwX, wheelY);
    ctx.lineTo(crankX, crankY);
    ctx.lineTo(seatX, seatY);
    ctx.closePath();
    ctx.moveTo(seatX, seatY);
    ctx.lineTo(handleX, handleY);
    ctx.lineTo(fwX, wheelY);
    ctx.moveTo(crankX, crankY);
    ctx.lineTo(handleX, handleY);
    ctx.stroke();

    const pedalAngle = spin;
    drawLineHuman(seatX, seatY, s * 0.86, {
      lean: 0.34,
      headTilt: -0.24,
      scarfWave: phase * 5,
      leftLeg: 0.3 + Math.sin(pedalAngle) * 0.4,
      rightLeg: 0.3 - Math.sin(pedalAngle) * 0.4,
      leftKnee: 0.8 - Math.cos(pedalAngle) * 0.4,
      rightKnee: 0.8 + Math.cos(pedalAngle) * 0.4,
      leftArm: 0.85,
      rightArm: 0.9,
      leftElbow: -0.25,
      rightElbow: -0.25
    });

    ctx.strokeStyle = theme.accent;
    for (let b = 0; b < 3; b++) {
      const bx = tf.cx - 85 * s + b * 44 * s + Math.sin(phase + b) * 12 * s;
      const by = tf.cy - 92 * s - b * 13 * s;
      const flap = Math.sin(phase * 6 + b) * 4 * s;
      ctx.beginPath();
      ctx.moveTo(bx - 7 * s, by - flap);
      ctx.quadraticCurveTo(bx - 3 * s, by - 4 * s, bx, by);
      ctx.quadraticCurveTo(bx + 3 * s, by - 4 * s, bx + 7 * s, by - flap);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 8. MENDAKI TANGGA PELAN
  function renderClimbStairs(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.70);

    const stepW = 33 * s;
    const stepH = 21 * s;
    const stepCycle = (normT * 3.5) % 1;
    const shiftX = -stepCycle * stepW;
    const shiftY = stepCycle * stepH;

    ctx.beginPath();
    for (let i = -4; i <= 5; i++) {
      const sx = tf.cx + i * stepW + shiftX;
      const sy = tf.cy + 36 * s - i * stepH + shiftY;
      if (i === -4) ctx.moveTo(sx, sy);
      ctx.lineTo(sx + stepW, sy);
      ctx.lineTo(sx + stepW, sy - stepH);
    }
    ctx.stroke();

    const climbPhase = stepCycle * Math.PI * 2;
    drawLineHuman(tf.cx - 6 * s, tf.cy - 20 * s - Math.sin(stepCycle * Math.PI) * 5 * s, s * 0.9, {
      lean: 0.18,
      headTilt: -0.1,
      leftLeg: Math.sin(climbPhase) * 0.45,
      rightLeg: -Math.sin(climbPhase) * 0.45,
      leftKnee: Math.max(0.2, Math.cos(climbPhase) * 0.65),
      rightKnee: Math.max(0.2, -Math.cos(climbPhase) * 0.65),
      leftArm: -Math.sin(climbPhase) * 0.35,
      rightArm: Math.sin(climbPhase) * 0.35,
      leftElbow: -0.35,
      rightElbow: -0.35
    });
    ctx.restore();
  }

  // 9. AYUNAN DI BAWAH POHON
  function renderTreeSwing(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const groundY = tf.cy + 62 * s;
    const trunkX = tf.cx - 86 * s;

    drawGroundLine(tf.cx, groundY, s, 165);

    ctx.beginPath();
    ctx.moveTo(trunkX, groundY);
    ctx.lineTo(trunkX, tf.cy - 115 * s);
    ctx.moveTo(trunkX, tf.cy - 102 * s);
    ctx.lineTo(tf.cx + 75 * s, tf.cy - 112 * s);
    ctx.stroke();

    const pivotX = tf.cx + 15 * s;
    const pivotY = tf.cy - 109 * s;
    const ropeLen = 110 * s;
    const swingAng = Math.sin(phase * 2) * 0.34;
    const seatX = pivotX + Math.sin(swingAng) * ropeLen;
    const seatY = pivotY + Math.cos(swingAng) * ropeLen;

    ctx.beginPath();
    ctx.moveTo(pivotX - 10 * s, pivotY);
    ctx.lineTo(seatX - 10 * s, seatY);
    ctx.moveTo(pivotX + 10 * s, pivotY);
    ctx.lineTo(seatX + 10 * s, seatY);
    ctx.moveTo(seatX - 14 * s, seatY);
    ctx.lineTo(seatX + 14 * s, seatY);
    ctx.stroke();

    ctx.save();
    ctx.translate(seatX, seatY);
    ctx.rotate(-swingAng * 0.75);
    drawLineHuman(0, 0, s * 0.86, {
      lean: -0.15,
      hairWave: phase * 3,
      leftLeg: 0.4 + swingAng * 0.5,
      rightLeg: 0.45 + swingAng * 0.5,
      leftKnee: 0.8,
      rightKnee: 0.8,
      leftArm: -0.8,
      rightArm: -0.8,
      leftElbow: -0.6,
      rightElbow: -0.6
    });
    ctx.restore();
    ctx.restore();
  }

  // 10. MEMANCING DI DERMAGA
  function renderPierFishing(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const waterY = tf.cy + 58 * s;
    const pierY = waterY - 25 * s;

    ctx.beginPath();
    ctx.moveTo(tf.cx - 160 * s, pierY);
    ctx.lineTo(tf.cx + 5 * s, pierY);
    ctx.moveTo(tf.cx - 108 * s, pierY);
    ctx.lineTo(tf.cx - 108 * s, waterY);
    ctx.moveTo(tf.cx - 14 * s, pierY);
    ctx.lineTo(tf.cx - 14 * s, waterY);
    ctx.stroke();

    for (let i = 0; i < 3; i++) {
      const wy = waterY + i * 11 * s;
      ctx.beginPath();
      for (let x = -160; x <= 160; x += 20) {
        const px = tf.cx + x * s;
        const py = wy + Math.sin(x * 0.05 + phase * 2 + i) * 2.5 * s;
        if (x === -160) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    const person = drawLineHuman(tf.cx - 6 * s, pierY, s * 0.88, {
      lean: 0.12,
      leftLeg: 0.1,
      rightLeg: 0.2,
      leftKnee: 1.35,
      rightKnee: 1.35,
      leftArm: 0.65,
      rightArm: 0.55,
      leftElbow: -0.35,
      rightElbow: -0.35
    });

    const rodTipX = tf.cx + 85 * s;
    const rodTipY = pierY - 62 * s + Math.sin(phase * 2) * 3 * s;
    ctx.beginPath();
    ctx.moveTo(person.rightHand.ex, person.rightHand.ey);
    ctx.lineTo(rodTipX, rodTipY);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(rodTipX, rodTipY);
    ctx.lineTo(rodTipX, waterY);
    ctx.stroke();
    ctx.restore();
  }

  // 11. MEMBACA DI KAFE SUDUT
  function renderCafeReader(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const floorY = tf.cy + 58 * s;
    const tableY = floorY - 36 * s;
    drawGroundLine(tf.cx, floorY, s, 155);

    ctx.beginPath();
    ctx.moveTo(tf.cx - 10 * s, tableY);
    ctx.lineTo(tf.cx + 72 * s, tableY);
    ctx.moveTo(tf.cx + 31 * s, tableY);
    ctx.lineTo(tf.cx + 31 * s, floorY);
    ctx.moveTo(tf.cx + 12 * s, floorY);
    ctx.lineTo(tf.cx + 50 * s, floorY);
    ctx.stroke();

    ctx.strokeRect(tf.cx + 42 * s, tableY - 12 * s, 11 * s, 12 * s);
    const sp = (normT * 1.6) % 1;
    ctx.beginPath();
    ctx.arc(tf.cx + 47 * s + Math.sin(phase * 3) * 3 * s, tableY - 16 * s - sp * 20 * s, 2.5 * s, 0, Math.PI);
    ctx.stroke();

    const person = drawLineHuman(tf.cx - 42 * s, floorY - 25 * s, s * 0.9, {
      lean: 0.18,
      headTilt: 0.25 + Math.sin(phase) * 0.05,
      leftLeg: 0.05,
      rightLeg: 0.15,
      leftKnee: 1.45,
      rightKnee: 1.45,
      leftArm: 0.65,
      rightArm: 0.72,
      leftElbow: -0.7,
      rightElbow: -0.7
    });

    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(person.rightHand.ex, person.rightHand.ey);
    ctx.lineTo(person.rightHand.ex + 16 * s, person.rightHand.ey - 10 * s);
    ctx.lineTo(person.rightHand.ex + 4 * s, person.rightHand.ey - 18 * s);
    ctx.stroke();
    ctx.restore();
  }

  // 12. MENYIRAM TANAMAN PAGI
  function renderMorningPlants(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const floorY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, floorY, s, 160);

    const potX = tf.cx + 52 * s;
    ctx.beginPath();
    ctx.moveTo(potX - 15 * s, floorY - 23 * s);
    ctx.lineTo(potX + 15 * s, floorY - 23 * s);
    ctx.lineTo(potX + 11 * s, floorY);
    ctx.lineTo(potX - 11 * s, floorY);
    ctx.closePath();
    ctx.stroke();

    const plantSway = Math.sin(phase * 3) * 4 * s;
    ctx.beginPath();
    ctx.moveTo(potX, floorY - 23 * s);
    ctx.quadraticCurveTo(potX + plantSway, floorY - 50 * s, potX - 14 * s + plantSway, floorY - 62 * s);
    ctx.moveTo(potX, floorY - 36 * s);
    ctx.quadraticCurveTo(potX + 12 * s + plantSway, floorY - 52 * s, potX + 17 * s + plantSway, floorY - 58 * s);
    ctx.stroke();

    const person = drawLineHuman(tf.cx - 42 * s, floorY - 40 * s, s * 0.94, {
      lean: 0.14,
      headTilt: 0.18,
      shadowY: floorY,
      leftLeg: -0.08,
      rightLeg: 0.1,
      leftArm: 0.68,
      rightArm: 0.45,
      leftElbow: -0.45,
      rightElbow: -0.35
    });

    const canX = person.leftHand.ex + 12 * s;
    const canY = person.leftHand.ey + 4 * s;
    ctx.strokeRect(canX - 8 * s, canY - 8 * s, 16 * s, 14 * s);
    ctx.beginPath();
    ctx.moveTo(canX + 8 * s, canY);
    ctx.lineTo(canX + 21 * s, canY - 10 * s);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    for (let d = 0; d < 5; d++) {
      const dp = (normT * 3 + d * 0.2) % 1;
      const dx = canX + 23 * s + dp * 15 * s;
      const dy = canY - 8 * s + dp * 44 * s;
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(dx + 2 * s, dy + 5 * s);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 13. BERJALAN DENGAN ANJING
  function renderDogWalk(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const groundY = tf.cy + 58 * s;
    const walk = phase * 3;
    drawGroundLine(tf.cx, groundY, s, 165);

    const person = drawLineHuman(tf.cx - 42 * s, groundY - 40 * s - Math.abs(Math.sin(walk)) * 3 * s, s * 0.94, {
      lean: 0.08,
      shadowY: groundY,
      leftLeg: Math.sin(walk) * 0.38,
      rightLeg: -Math.sin(walk) * 0.38,
      leftArm: 0.45,
      rightArm: -0.2 + Math.sin(walk) * 0.2,
      leftElbow: -0.35
    });

    const dogX = tf.cx + 46 * s;
    const dogY = groundY - 17 * s - Math.abs(Math.cos(walk * 1.4)) * 4 * s;
    const tailWag = Math.sin(phase * 10) * 6 * s;

    ctx.beginPath();
    ctx.moveTo(dogX - 15 * s, dogY);
    ctx.lineTo(dogX + 13 * s, dogY);
    ctx.lineTo(dogX + 19 * s, dogY - 11 * s);
    ctx.lineTo(dogX + 27 * s, dogY - 9 * s);
    ctx.moveTo(dogX - 15 * s, dogY);
    ctx.lineTo(dogX - 23 * s, dogY - 10 * s + tailWag);
    ctx.moveTo(dogX - 11 * s, dogY);
    ctx.lineTo(dogX - 11 * s + Math.sin(walk * 1.4) * 6 * s, groundY);
    ctx.moveTo(dogX + 9 * s, dogY);
    ctx.lineTo(dogX + 9 * s - Math.sin(walk * 1.4) * 6 * s, groundY);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(person.leftHand.ex, person.leftHand.ey);
    ctx.quadraticCurveTo(tf.cx + 4 * s, groundY - 18 * s, dogX + 15 * s, dogY - 6 * s);
    ctx.stroke();
    ctx.restore();
  }

  // 14. MENERBANGKAN PESAWAT KERTAS
  function renderPaperPlane(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V6.0 Mode Cerita: ragu menggenggam -> dilempar -> terbang jauh, tokoh menatap sampai hilang
    const story = storyOn('paperPlane');
    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 165);

    const throwT = 0.3;
    const afterK = story ? seg(normT, 0.3, 0.5) : 0;
    const bump = story ? seg(normT, 0.24, 0.3) * (1 - seg(normT, 0.3, 0.34)) : 0;

    drawLineHuman(tf.cx - 70 * s, groundY - 40 * s, s * 0.94, {
      lean: 0.14 - 0.07 * afterK,
      headTilt: -0.22 - 0.16 * afterK,
      shadowY: groundY,
      leftLeg: -0.15,
      rightLeg: 0.2,
      leftArm: story ? 0.95 + 0.55 * bump - 0.85 * afterK : 0.95,
      rightArm: -0.35,
      leftElbow: -0.25
    });

    const startX = tf.cx - 34 * s;
    const startY = tf.cy - 28 * s;
    const planeAt = (p) => ({
      x: startX + p * 200 * s,
      y: startY - p * 95 * s + Math.sin(p * Math.PI * 2.2) * 10 * s
    });

    let px;
    let py;
    let angle;
    let planeScale = 1;
    let planeAlpha = 1;

    if (story) {
      const p = normT < throwT ? 0 : seg(normT, throwT, 0.97);
      if (normT < throwT) {
        px = startX + Math.sin(normT * 160) * 1.2 * s;
        py = startY + Math.cos(normT * 130) * 1.2 * s;
        angle = -0.35;
      } else {
        const pos = planeAt(p);
        px = pos.x;
        py = pos.y;
        angle = -0.5 + 0.4 * p + Math.sin(p * 7) * 0.1;
        planeScale = 1 - 0.55 * p;
        planeAlpha = 1 - 0.5 * seg(p, 0.8, 1);
        // jejak putus-putus sepanjang lintasan
        ctx.save();
        ctx.setLineDash([4 * s, 6 * s]);
        ctx.globalAlpha *= 0.4;
        ctx.beginPath();
        for (let k = 0; k <= 16; k++) {
          const q = planeAt((p * k) / 16);
          if (k === 0) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
        ctx.restore();
      }
    } else {
      const p = normT;
      px = tf.cx - 34 * s + p * 180 * s;
      py = tf.cy - 28 * s - Math.sin(p * Math.PI) * 72 * s + Math.sin(phase * 4) * 8 * s;
      angle = -0.35 + p * 0.55;

      ctx.save();
      ctx.setLineDash([4 * s, 6 * s]);
      ctx.globalAlpha *= 0.42;
      ctx.beginPath();
      ctx.moveTo(tf.cx - 40 * s, tf.cy - 22 * s);
      ctx.quadraticCurveTo(tf.cx + 38 * s, tf.cy - 110 * s, px, py);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalAlpha *= planeAlpha;
    ctx.translate(px, py);
    ctx.rotate(angle);
    ctx.scale(planeScale, planeScale);
    ctx.lineWidth /= planeScale;
    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(15 * s, 0);
    ctx.lineTo(-13 * s, -8.5 * s);
    ctx.lineTo(-7.5 * s, 0);
    ctx.lineTo(-13 * s, 8.5 * s);
    ctx.closePath();
    ctx.moveTo(15 * s, 0);
    ctx.lineTo(-7.5 * s, 0);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  // 15. MELUKIS DI KANVAS
  function renderCanvasPainter(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const floorY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, floorY, s, 160);

    const ex = tf.cx + 44 * s;
    ctx.beginPath();
    ctx.moveTo(ex - 23 * s, floorY);
    ctx.lineTo(ex, floorY - 102 * s);
    ctx.lineTo(ex + 23 * s, floorY);
    ctx.stroke();
    ctx.strokeStyle = theme.accent;
    ctx.strokeRect(ex - 25 * s, floorY - 90 * s, 50 * s, 42 * s);
    ctx.strokeStyle = theme.inkPrimary;

    const brushWave = Math.sin(phase * 4) * 0.22;
    drawLineHuman(tf.cx - 32 * s, floorY - 40 * s, s * 0.94, {
      lean: 0.1,
      headTilt: -0.05,
      shadowY: floorY,
      leftLeg: -0.08,
      rightLeg: 0.1,
      leftArm: 0.85 + brushWave,
      rightArm: 0.2,
      leftElbow: -0.45 + brushWave,
      rightElbow: -0.6
    });
    ctx.restore();
  }

  // 16. GITAR DI TERAS SORE
  function renderPorchGuitar(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const floorY = tf.cy + 58 * s;
    const stepY = floorY - 21 * s;
    drawGroundLine(tf.cx, floorY, s, 160);

    ctx.beginPath();
    ctx.moveTo(tf.cx - 82 * s, stepY);
    ctx.lineTo(tf.cx + 44 * s, stepY);
    ctx.stroke();

    const strum = Math.sin(phase * 6) * 0.15;
    drawLineHuman(tf.cx - 22 * s, stepY, s * 0.9, {
      lean: 0.12,
      headTilt: 0.18,
      leftLeg: 0.1,
      rightLeg: 0.25,
      leftKnee: 1.35,
      rightKnee: 1.35,
      leftArm: 0.75,
      rightArm: 0.55 + strum,
      leftElbow: -0.5,
      rightElbow: -0.8 + strum
    });

    ctx.beginPath();
    ctx.ellipse(tf.cx - 12 * s, stepY - 14 * s, 13 * s, 8.5 * s, -0.25, 0, Math.PI * 2);
    ctx.moveTo(tf.cx + 2 * s, stepY - 18 * s);
    ctx.lineTo(tf.cx + 27 * s, stepY - 25 * s);
    ctx.stroke();

    ctx.strokeStyle = theme.accent;
    for (let n = 0; n < 2; n++) {
      const np = (normT * 1.4 + n * 0.5) % 1;
      const nx = tf.cx + 15 * s + n * 24 * s + Math.sin(phase * 3 + n) * 6 * s;
      const ny = stepY - 40 * s - np * 42 * s;
      ctx.save();
      ctx.globalAlpha *= 1 - np;
      ctx.beginPath();
      ctx.arc(nx, ny, 3 * s, 0, Math.PI * 2);
      ctx.moveTo(nx + 3 * s, ny);
      ctx.lineTo(nx + 3 * s, ny - 12 * s);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // 17. BERLARI PAGI DI TAMAN
  function renderMorningJog(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const groundY = tf.cy + 58 * s;
    const jog = phase * 3.8;
    const bob = Math.abs(Math.sin(jog)) * 6 * s;

    drawGroundLine(tf.cx, groundY, s, 165);

    ctx.save();
    ctx.globalAlpha *= 0.36;
    for (let t = 0; t < 2; t++) {
      const tx = tf.cx - 145 * s + (((t * 165 - normT * 330) % 330 + 330) % 330) * s;
      ctx.beginPath();
      ctx.moveTo(tx, groundY);
      ctx.lineTo(tx, groundY - 72 * s);
      ctx.arc(tx, groundY - 90 * s, 24 * s, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    drawLineHuman(tf.cx - 10 * s, groundY - 40 * s - bob, s * 0.94, {
      lean: 0.22,
      hairWave: phase * 6,
      shadowY: groundY,
      leftLeg: Math.sin(jog) * 0.6,
      rightLeg: -Math.sin(jog) * 0.6,
      leftKnee: Math.max(0.1, -Math.sin(jog)) * 0.85,
      rightKnee: Math.max(0.1, Math.sin(jog)) * 0.85,
      leftArm: -Math.sin(jog) * 0.55,
      rightArm: Math.sin(jog) * 0.55,
      leftElbow: -0.95,
      rightElbow: -0.95
    });
    ctx.restore();
  }

  // 18. PERAHU DAYUNG DI DANAU
  function renderLakeRowing(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    const waterY = tf.cy + 52 * s;
    const rock = Math.sin(phase * 2) * 3 * s;

    drawGroundLine(tf.cx, waterY, s, 165);

    const boatY = waterY + rock;
    ctx.beginPath();
    ctx.moveTo(tf.cx - 62 * s, boatY - 11 * s);
    ctx.lineTo(tf.cx + 62 * s, boatY - 11 * s);
    ctx.lineTo(tf.cx + 44 * s, boatY + 4 * s);
    ctx.lineTo(tf.cx - 44 * s, boatY + 4 * s);
    ctx.closePath();
    ctx.stroke();

    const rowAngle = Math.sin(phase * 2) * 0.35;
    const person = drawLineHuman(tf.cx - 8 * s, boatY - 10 * s, s * 0.84, {
      lean: -0.15 + rowAngle * 0.4,
      leftLeg: 0.6,
      rightLeg: 0.65,
      leftKnee: 0.6,
      rightKnee: 0.6,
      leftArm: 0.7 + rowAngle,
      rightArm: 0.7 + rowAngle,
      leftElbow: -0.4,
      rightElbow: -0.4
    });

    ctx.strokeStyle = theme.accent;
    ctx.beginPath();
    ctx.moveTo(person.rightHand.ex, person.rightHand.ey);
    ctx.lineTo(tf.cx - 26 * s - Math.cos(phase * 2) * 16 * s, waterY + 8 * s);
    ctx.stroke();
    ctx.restore();
  }

  // 19. MENUNGGU DI HALTE BUS
  function renderBusStop(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V6.0 Mode Cerita: menunggu -> bus datang dan pergi tanpa dia -> tetap menunggu
    const story = storyOn('busStop');

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 170);

    ctx.beginPath();
    ctx.moveTo(tf.cx - 72 * s, groundY);
    ctx.lineTo(tf.cx - 72 * s, groundY - 110 * s);
    ctx.lineTo(tf.cx + 44 * s, groundY - 110 * s);
    ctx.moveTo(tf.cx + 82 * s, groundY);
    ctx.lineTo(tf.cx + 82 * s, groundY - 92 * s);
    ctx.stroke();
    ctx.strokeRect(tf.cx + 73 * s, groundY - 110 * s, 18 * s, 18 * s);

    const seatY = groundY - 23 * s;
    ctx.beginPath();
    ctx.moveTo(tf.cx - 52 * s, seatY);
    ctx.lineTo(tf.cx + 24 * s, seatY);
    ctx.stroke();

    const nod = Math.sin(phase) * 0.12;
    const down = story ? seg(normT, 0.6, 0.7) * (1 - seg(normT, 0.82, 0.95)) : 0;
    const up = story ? seg(normT, 0.85, 1) : 0;
    drawLineHuman(tf.cx - 15 * s, seatY, s * 0.9, {
      lean: 0.08 + 0.1 * down,
      headTilt: nod + 0.32 * down - 0.14 * up,
      leftLeg: -0.05,
      rightLeg: 0.05,
      leftKnee: 1.45,
      rightKnee: 1.45,
      leftArm: 0.2,
      rightArm: 0.25,
      leftElbow: 0.85,
      rightElbow: 0.85,
      bag: true
    });

    if (story && normT > 0.22 && normT < 0.82) {
      // bus lewat di depan halte: menutupi tokoh sebentar, lalu pergi
      const a = Math.min(1, Math.max(0, (normT - 0.24) / 0.2));
      const d = Math.min(1, Math.max(0, (normT - 0.56) / 0.24));
      const off = normT < 0.5 ? -Math.pow(1 - a, 3) * 300 * s : Math.pow(d, 3) * 340 * s;
      const bcx = tf.cx - 15 * s + off;
      const baseY = groundY + 10 * s;
      const bw = 138 * s;
      const bh = 58 * s;
      ctx.save();
      ctx.fillStyle = theme.bgMid;
      ctx.strokeStyle = theme.inkPrimary;
      ctx.beginPath();
      ctx.moveTo(bcx - bw / 2, baseY - 14 * s);
      ctx.lineTo(bcx - bw / 2, baseY - bh + 8 * s);
      ctx.quadraticCurveTo(bcx - bw / 2, baseY - bh, bcx - bw / 2 + 10 * s, baseY - bh);
      ctx.lineTo(bcx + bw / 2 - 10 * s, baseY - bh);
      ctx.quadraticCurveTo(bcx + bw / 2, baseY - bh, bcx + bw / 2, baseY - bh + 8 * s);
      ctx.lineTo(bcx + bw / 2, baseY - 14 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        ctx.strokeRect(bcx - bw / 2 + (10 + i * 24) * s, baseY - bh + 10 * s, 18 * s, 15 * s);
      }
      ctx.strokeStyle = theme.accent;
      ctx.beginPath();
      ctx.moveTo(bcx - bw / 2, baseY - 28 * s);
      ctx.lineTo(bcx + bw / 2, baseY - 28 * s);
      ctx.stroke();
      ctx.strokeStyle = theme.inkPrimary;
      const rot = off / (8 * s);
      [-0.3, 0.3].forEach((fx) => {
        const wx = bcx + fx * bw;
        const wy = baseY - 7 * s;
        ctx.beginPath();
        ctx.arc(wx, wy, 8 * s, 0, Math.PI * 2);
        ctx.moveTo(wx + Math.cos(rot) * 8 * s, wy + Math.sin(rot) * 8 * s);
        ctx.lineTo(wx - Math.cos(rot) * 8 * s, wy - Math.sin(rot) * 8 * s);
        ctx.moveTo(wx + Math.cos(rot + Math.PI / 2) * 8 * s, wy + Math.sin(rot + Math.PI / 2) * 8 * s);
        ctx.lineTo(wx - Math.cos(rot + Math.PI / 2) * 8 * s, wy - Math.sin(rot + Math.PI / 2) * 8 * s);
        ctx.stroke();
      });
      ctx.restore();
    }
    ctx.restore();
  }

  // 20. MELIHAT KEMBANG API
  function renderFireworksGaze(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V6.0 Mode Cerita: langit sunyi -> rentetan kembang api -> asap memudar, tokoh tertunduk tersenyum
    const story = storyOn('fireworksGaze');

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 165);

    drawLineHuman(tf.cx - 44 * s, groundY - 40 * s, s * 0.94, {
      lean: -0.08,
      headTilt: story ? -0.35 + 0.3 * seg(normT, 0.78, 0.95) : -0.35,
      shadowY: groundY,
      leftLeg: -0.08,
      rightLeg: 0.08,
      leftArm: 0.1,
      rightArm: -0.15
    });

    ctx.strokeStyle = theme.accent;
    if (!story) {
      const bursts = [
        { x: tf.cx + 35 * s, y: tf.cy - 92 * s, offset: 0, maxR: 42 * s },
        { x: tf.cx + 92 * s, y: tf.cy - 62 * s, offset: 0.5, maxR: 32 * s }
      ];
      for (const b of bursts) {
        const bp = (normT * 1.5 + b.offset) % 1;
        const rIn = bp * b.maxR * 0.45;
        const rOut = bp * b.maxR;
        ctx.save();
        ctx.globalAlpha *= Math.sin(bp * Math.PI);
        for (let ray = 0; ray < 12; ray++) {
          const ang = (ray / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(b.x + Math.cos(ang) * rIn, b.y + Math.sin(ang) * rIn);
          ctx.lineTo(b.x + Math.cos(ang) * rOut, b.y + Math.sin(ang) * rOut);
          ctx.stroke();
        }
        ctx.restore();
      }
    } else {
      const shows = [
        { t: 0.34, x: 35, y: -92, r: 44 },
        { t: 0.41, x: -30, y: -112, r: 34 },
        { t: 0.48, x: 92, y: -70, r: 38 },
        { t: 0.54, x: 60, y: -122, r: 46 },
        { t: 0.62, x: 8, y: -86, r: 38 },
        { t: 0.645, x: 98, y: -100, r: 30 },
        { t: 0.67, x: -22, y: -64, r: 28 }
      ];
      const burstSpan = 0.16;
      shows.forEach((b, bi) => {
        const bx = tf.cx + b.x * s;
        const by = tf.cy + b.y * s;
        const maxR = b.r * s;
        // roket meluncur sebelum meledak
        const rp = (normT - (b.t - 0.06)) / 0.06;
        if (rp > 0 && rp < 1) {
          const sx = bx - (1 - rp) * 12 * s;
          const sy = groundY - rp * (groundY - by);
          ctx.save();
          ctx.globalAlpha *= 0.7;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 3 * s, sy + 16 * s);
          ctx.stroke();
          ctx.restore();
        }
        const bp = (normT - b.t) / burstSpan;
        if (bp > 0 && bp < 1) {
          const rIn = bp * maxR * 0.45;
          const rOut = bp * maxR;
          ctx.save();
          ctx.globalAlpha *= Math.sin(bp * Math.PI);
          for (let ray = 0; ray < 12; ray++) {
            const ang = (ray / 12) * Math.PI * 2 + bi * 0.2;
            ctx.beginPath();
            ctx.moveTo(bx + Math.cos(ang) * rIn, by + Math.sin(ang) * rIn);
            ctx.lineTo(bx + Math.cos(ang) * rOut, by + Math.sin(ang) * rOut);
            ctx.stroke();
          }
          ctx.restore();
        }
        // asap tipis yang tersisa setelah ledakan
        const sm = (normT - (b.t + burstSpan)) / 0.22;
        if (sm > 0 && sm < 1) {
          ctx.save();
          ctx.strokeStyle = theme.inkPrimary;
          ctx.globalAlpha *= 0.22 * (1 - sm);
          ctx.beginPath();
          for (let j = 0; j <= 10; j++) {
            const t = j / 10;
            const qx = bx + Math.sin(t * 5 + bi + sm * 3) * 7 * s * (0.4 + t);
            const qy = by + t * 26 * s - sm * 14 * s;
            if (j === 0) ctx.moveTo(qx, qy);
            else ctx.lineTo(qx, qy);
          }
          ctx.stroke();
          ctx.restore();
        }
      });
    }
    ctx.restore();
  }

  // =========================================================================
  // V5.7: 3 ADEGAN BARU
  // =========================================================================

  // 21. LILIN YANG MELELEH
  function renderCandleMelt(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);
    const dur = normalizeDuration(state.loopDuration);

    // V5.8 Mode Cerita: nyala tenang -> angin datang -> api padam, asap naik
    const story = storyOn('candleMelt');
    const windK = story ? seg(normT, 0.3, 0.38) * (1 - seg(normT, 0.58, 0.64)) : 0;
    const outK = story ? seg(normT, 0.62, 0.68) : 0;
    const flameK = 1 - outK;

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 150);

    const burn = Math.min(1, normT);
    const candleH = (96 - burn * 40) * s;
    const cx = tf.cx;
    const topY = groundY - candleH;
    const bw = 17 * s;

    ctx.beginPath();
    ctx.ellipse(cx, groundY - 3 * s, 36 * s, 5.5 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - bw, groundY - 4 * s);
    ctx.lineTo(cx - bw, topY);
    ctx.moveTo(cx + bw, groundY - 4 * s);
    ctx.lineTo(cx + bw, topY);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, topY, bw, 4.2 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    [
      [-bw + 3 * s, 14],
      [bw - 5 * s, 22],
      [-4 * s, 9]
    ].forEach(([dx, base], i) => {
      const endY = Math.min(groundY - 8 * s, topY + 2 * s + (base + burn * 26 + Math.sin(phase * 2 + i) * 1.5 + windK * 10) * s);
      ctx.beginPath();
      ctx.moveTo(cx + dx, topY + 2 * s);
      ctx.lineTo(cx + dx, endY);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + dx, endY, 1.8 * s, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(cx + 1.5 * s, topY - 9 * s);
    ctx.stroke();

    const baseX = cx + 1.5 * s;
    const baseY = topY - 9 * s;

    if (flameK > 0.03) {
      const fs = s * flameK;
      const fl =
        (Math.sin(phase * dur * 4) * 2.2 * fs + Math.sin(phase * dur * 7) * 1.3 * fs) * (1 + windK * 2.4) +
        windK * 13 * fs;
      const tall = 1 - windK * 0.2;
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.bezierCurveTo(
        baseX - 10 * fs,
        baseY - 13 * fs * tall,
        baseX + fl - 2 * fs,
        baseY - 25 * fs * tall,
        baseX + fl * 1.4,
        baseY - 42 * fs * tall
      );
      ctx.bezierCurveTo(
        baseX + fl + 5 * fs,
        baseY - 25 * fs * tall,
        baseX + 12 * fs,
        baseY - 13 * fs * tall,
        baseX,
        baseY
      );
      ctx.stroke();
      ctx.globalAlpha *= 0.3;
      ctx.beginPath();
      ctx.arc(baseX + fl * 0.3, baseY - 18 * fs, (28 + Math.sin(phase * dur * 3) * 2.5) * fs, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < 3; i++) {
        const p = (normT * (2 + windK * 3) + i * 0.33) % 1;
        const sx = baseX + fl + Math.sin(p * Math.PI * 3 + i) * 9 * fs * p + windK * p * 30 * fs;
        const sy = baseY - 46 * fs - p * 70 * fs;
        ctx.save();
        ctx.globalAlpha *= Math.sin(p * Math.PI) * 0.4;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + 6 * fs, sy - 8 * fs, sx - 2 * fs, sy - 16 * fs);
        ctx.stroke();
        ctx.restore();
      }
    }

    if (story && normT > 0.62) {
      // bara kecil di ujung sumbu & asap tipis yang naik
      const emberK = 1 - seg(normT, 0.64, 0.8);
      if (emberK > 0.02) {
        ctx.save();
        ctx.strokeStyle = theme.accent;
        ctx.globalAlpha *= emberK;
        ctx.beginPath();
        ctx.arc(baseX, baseY, 2 * s, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      const u = clamp01((normT - 0.63) / 0.37);
      const rise = (40 + u * 140) * s;
      for (let k = 0; k < 2; k++) {
        ctx.save();
        ctx.globalAlpha *= 0.5 * (1 - u * 0.8) * Math.min(1, u * 14);
        ctx.beginPath();
        for (let j = 0; j <= 16; j++) {
          const t = j / 16;
          const sx = baseX + k * 6 * s + Math.sin(t * 7 - u * 6 + k * 2) * (4 + t * 11) * s + t * t * 10 * s;
          const sy = baseY - t * rise;
          if (j === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // 22. KURSI KOSONG
  function renderEmptyChair(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V5.8 Mode Cerita: syal tersampir -> angin menerbangkannya -> daun mendarat di kursi
    const story = storyOn('emptyChair');
    const windK = story ? seg(normT, 0.3, 0.42) : 0;
    const detach = story ? seg(normT, 0.4, 0.72) : 0;

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 165);

    const cx = tf.cx - 18 * s;
    const seatY = groundY - 40 * s;

    ctx.beginPath();
    ctx.moveTo(cx - 24 * s, seatY);
    ctx.lineTo(cx + 24 * s, seatY);
    ctx.moveTo(cx - 24 * s, seatY);
    ctx.lineTo(cx - 28 * s, seatY - 66 * s);
    ctx.moveTo(cx - 16 * s, seatY);
    ctx.lineTo(cx - 20 * s, seatY - 66 * s);
    for (let k = 0; k < 3; k++) {
      const yy = seatY - (66 - k * 16) * s;
      ctx.moveTo(cx - (28 - k * 1.2) * s, yy);
      ctx.lineTo(cx - (20 - k * 1.2) * s, yy);
    }
    ctx.moveTo(cx - 24 * s, seatY);
    ctx.lineTo(cx - 27 * s, groundY);
    ctx.moveTo(cx + 24 * s, seatY);
    ctx.lineTo(cx + 27 * s, groundY);
    ctx.moveTo(cx - 8 * s, seatY);
    ctx.lineTo(cx - 9 * s, groundY);
    ctx.stroke();

    // syal
    const scarfFade = story ? 1 - seg(normT, 0.66, 0.78) : 1;
    if (scarfFade > 0.02) {
      const sway = Math.sin(phase * 3) * 5 * s * (story ? 0.3 + windK * 2.2 : 1);
      const ax = cx - 29 * s;
      const ay = seatY - 60 * s;
      const px = ax + detach * (cx + 160 * s - ax);
      const py = ay + detach * (seatY - 190 * s - ay);
      const trailX = 25 * (1 - detach) - 30 * detach;
      const trailY = 48 * (1 - detach) + 18 * detach;
      ctx.save();
      ctx.strokeStyle = theme.accent;
      ctx.globalAlpha *= scarfFade;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.bezierCurveTo(
        px + 11 * s + sway,
        py + 8 * s,
        px + 17 * s * (1 - detach) - 10 * s * detach + sway * 1.5,
        py + 30 * s * (1 - detach) + 4 * s * detach,
        px + trailX * s + sway * 2,
        py + trailY * s + Math.sin(phase * 8) * 6 * s * detach
      );
      ctx.stroke();
      ctx.restore();
    }

    // bayangan yang memanjang seiring waktu
    const shadowLen = (36 + normT * 110) * s;
    ctx.save();
    ctx.globalAlpha *= 0.3;
    for (let i = 0; i <= 12; i++) {
      const x = cx - 20 * s + (i / 12) * (shadowLen + 44 * s);
      ctx.beginPath();
      ctx.moveTo(x, groundY + 2 * s);
      ctx.lineTo(x + 9 * s, groundY + 10 * s);
      ctx.stroke();
    }
    ctx.restore();

    // daun jatuh. Di Mode Cerita ia mendarat pelan di dudukan kursi.
    let lx;
    let ly;
    let lrot;
    let showLeaf = true;
    if (story) {
      const lp = seg(normT, 0.5, 0.95);
      showLeaf = normT > 0.5;
      const sx0 = tf.cx - 110 * s;
      const sy0 = tf.cy - 120 * s;
      lx = sx0 + (cx - sx0) * lp + Math.sin(lp * Math.PI * 3) * 18 * s * (1 - lp);
      ly = sy0 + (seatY - 5 * s - sy0) * lp;
      lrot = Math.sin(lp * Math.PI * 3) * 0.8 * (1 - lp) + 0.1 * lp;
    } else {
      const lp = normT;
      lx = tf.cx - 110 * s + lp * 220 * s + Math.sin(phase * 4) * 12 * s;
      ly = tf.cy - 120 * s + lp * 150 * s;
      lrot = Math.sin(phase * 3) * 0.8 + lp * 3;
    }
    if (showLeaf) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(lrot);
      ctx.strokeStyle = theme.accent;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8 * s, 3.8 * s, 0, 0, Math.PI * 2);
      ctx.moveTo(-8 * s, 0);
      ctx.lineTo(8 * s, 0);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // 23. PINTU YANG TERBUKA
  function renderOpenDoor(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const { tf, s } = setupLineScene(w, h, theme, normT, 0.72);

    // V5.8 Mode Cerita: pintu tertutup -> terbuka perlahan -> sosok melangkah masuk ke cahaya
    const story = storyOn('openDoor');

    const groundY = tf.cy + 58 * s;
    drawGroundLine(tf.cx, groundY, s, 165);

    const dcx = tf.cx + 30 * s;
    const dw = 92 * s;
    const dh = 150 * s;
    let open;
    if (story) {
      open = seg(normT, 0.12, 0.44);
    } else {
      const e = Math.min(1, normT * 2);
      open = clamp01(e * e * (3 - 2 * e) + Math.sin(phase * 2) * 0.015 * e);
    }
    const left = dcx - dw / 2;
    const right = dcx + dw / 2;
    const top = groundY - dh;

    ctx.strokeRect(left - 5 * s, top - 5 * s, dw + 10 * s, dh + 5 * s);

    const pw = dw * (1 - 0.8 * open);
    const fl = left + pw;

    // cahaya di dalam ambang pintu & tumpah ke lantai
    ctx.save();
    ctx.strokeStyle = theme.accent;
    if (open > 0.05) {
      ctx.save();
      ctx.globalAlpha *= 0.35 * open;
      for (let k = 1; k < 6; k++) {
        const x = fl + ((right - fl) * k) / 6;
        ctx.beginPath();
        ctx.moveTo(x, top + 4 * s);
        ctx.lineTo(x, groundY - 2 * s);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha *= 0.6 * open;
    ctx.beginPath();
    ctx.moveTo(fl, groundY);
    ctx.lineTo(right, groundY);
    ctx.lineTo(right + 44 * s, groundY + 28 * s);
    ctx.lineTo(left - 66 * s, groundY + 28 * s);
    ctx.closePath();
    ctx.stroke();
    for (let r = 1; r < 7; r++) {
      const t = r / 7;
      ctx.beginPath();
      ctx.moveTo(fl + (right - fl) * t, groundY);
      ctx.lineTo(left - 66 * s + (right + 44 * s - (left - 66 * s)) * t, groundY + 28 * s);
      ctx.stroke();
    }
    ctx.restore();

    // daun pintu
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left + pw, top - open * 8 * s);
    ctx.lineTo(left + pw, groundY + open * 6 * s);
    ctx.lineTo(left, groundY);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(left + pw - 8 * s * (1 - open * 0.6), groundY - 72 * s, 2.4 * s, 0, Math.PI * 2);
    ctx.stroke();

    // sosok yang menunggu, lalu melangkah masuk
    const walkU = story ? seg(normT, 0.5, 0.9) : 0;
    const walking = story && walkU > 0.001 && walkU < 0.999;
    const startX = tf.cx - 98 * s;
    const targetX = dcx + 4 * s;
    const fx = startX + (targetX - startX) * walkU;
    const wc = normT * 70;
    const wAmp = walking ? 0.36 : 0;
    const figAlpha = story ? 1 - seg(walkU, 0.62, 0.96) : 1;
    if (figAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha *= figAlpha;
      drawLineHuman(fx, groundY - 40 * s, s * (0.94 - walkU * 0.1), {
        lean: 0.05 + open * 0.07 + (walking ? 0.06 : 0),
        headTilt: -0.08,
        shadowY: groundY,
        leftLeg: walking ? Math.sin(wc) * wAmp : -0.06,
        rightLeg: walking ? -Math.sin(wc) * wAmp : 0.06,
        leftKnee: walking ? Math.max(0, -Math.sin(wc)) * 0.4 : 0.1,
        rightKnee: walking ? Math.max(0, Math.sin(wc)) * 0.4 : 0.1,
        leftArm: 0.12,
        rightArm: -0.1,
        hairWave: phase * 2
      });
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // V5.7: LAPISAN CUACA (BISA DIPASANG DI ADEGAN MANA PUN)
  // =========================================================================
  function drawWeather(w, h, theme, normT) {
    const kind = state.weather;
    if (!kind || kind === 'none') return;

    const k = Math.max(0.1, Number(state.weatherIntensity) / 100);
    const res = w / 1080;
    const fade = state.loopFadeOut && normT > 0.93 ? Math.max(0.15, 1 - (normT - 0.93) / 0.07) : 1;
    const TAU = Math.PI * 2;
    const ink = theme.isLight ? '#18181b' : '#e2e8f0';

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (kind === 'rain') {
      const n = Math.round(80 * k);
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(1.2, 1.7 * res);
      for (let i = 0; i < n; i++) {
        const cycles = 3 + (i % 3);
        const p = (hash2(i, 3, 7) + normT * cycles) % 1;
        const x = ((hash2(i, 1, 7) - p * 0.05 + 1) % 1) * w;
        const y = p * h * 1.1 - h * 0.05;
        const len = (18 + hash2(i, 4, 7) * 24) * res;
        ctx.globalAlpha = (0.14 + hash2(i, 5, 7) * 0.24) * fade;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - len * 0.22, y + len);
        ctx.stroke();
      }
    } else if (kind === 'snow') {
      const n = Math.round(70 * k);
      for (let i = 0; i < n; i++) {
        const cycles = 1 + (i % 2);
        const p = (hash2(i, 3, 9) + normT * cycles) % 1;
        const x = ((hash2(i, 1, 9) + Math.sin((p + hash2(i, 2, 9)) * TAU * 2) * 0.03 + 1) % 1) * w;
        const y = p * h;
        const r = (2 + hash2(i, 4, 9) * 3.2) * res;
        ctx.globalAlpha = (0.4 + hash2(i, 5, 9) * 0.4) * fade;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, TAU);
        if (theme.isLight) {
          ctx.strokeStyle = '#52525b';
          ctx.lineWidth = Math.max(1, 1.4 * res);
          ctx.stroke();
        } else {
          ctx.fillStyle = '#f8fafc';
          ctx.fill();
        }
      }
    } else if (kind === 'leaves') {
      const n = Math.round(16 * k);
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = Math.max(1.2, 1.8 * res);
      for (let i = 0; i < n; i++) {
        const cycles = 1 + (i % 2);
        const p = (hash2(i, 3, 11) + normT * cycles) % 1;
        const x = ((hash2(i, 1, 11) + p * 0.22 + Math.sin(p * TAU * 3 + i) * 0.04 + 1) % 1) * w;
        const y = p * h * 1.08 - h * 0.04;
        const rot = p * TAU * 2 + hash2(i, 2, 11) * TAU;
        const size = (9 + hash2(i, 4, 11) * 7) * res;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = (0.5 + hash2(i, 5, 11) * 0.35) * fade;
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.46, 0, 0, TAU);
        ctx.moveTo(-size, 0);
        ctx.lineTo(size, 0);
        ctx.stroke();
        ctx.restore();
      }
    } else if (kind === 'fireflies') {
      const n = Math.round(24 * k);
      ctx.fillStyle = theme.accent;
      for (let i = 0; i < n; i++) {
        const ph = hash2(i, 2, 13) * TAU;
        const x = ((hash2(i, 1, 13) + Math.sin(normT * TAU + ph) * 0.05 + 1) % 1) * w;
        const y = (0.3 + hash2(i, 3, 13) * 0.6) * h + Math.cos(normT * TAU * 2 + ph) * 0.025 * h;
        const pulse = 0.5 + 0.5 * Math.sin(normT * TAU * (2 + (i % 3)) + ph);
        ctx.globalAlpha = 0.18 * pulse * fade;
        ctx.beginPath();
        ctx.arc(x, y, 11 * res, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = (0.35 + 0.6 * pulse) * fade;
        ctx.beginPath();
        ctx.arc(x, y, 2.4 * res, 0, TAU);
        ctx.fill();
      }
    } else if (kind === 'stars') {
      const n = Math.round(46 * k);
      ctx.strokeStyle = theme.isLight ? '#27272a' : '#f8fafc';
      ctx.lineWidth = Math.max(1, 1.5 * res);
      for (let i = 0; i < n; i++) {
        const x = hash2(i, 1, 17) * w;
        const y = hash2(i, 2, 17) * h * 0.55;
        const tw = Math.abs(Math.sin(normT * Math.PI * (2 + (i % 4)) + hash2(i, 3, 17) * 6));
        const r = (2 + hash2(i, 4, 17) * 4) * res;
        ctx.globalAlpha = (0.15 + 0.7 * tw) * fade;
        ctx.beginPath();
        ctx.moveTo(x - r, y);
        ctx.lineTo(x + r, y);
        ctx.moveTo(x, y - r);
        ctx.lineTo(x, y + r);
        ctx.stroke();
      }
      const sp = normT % 1;
      if (sp > 0.3 && sp < 0.5) {
        const q = (sp - 0.3) / 0.2;
        const x0 = w * (0.88 - 0.4 * q);
        const y0 = h * (0.06 + 0.2 * q);
        ctx.globalAlpha = (1 - q) * 0.85 * fade;
        ctx.lineWidth = Math.max(1.5, 2.2 * res);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x0 + 90 * res, y0 - 52 * res);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256;
  grainCanvas.height = 256;
  const grainCtx = grainCanvas.getContext('2d');
  (function buildGrainPattern() {
    const img = grainCtx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 14;
    }
    grainCtx.putImageData(img, 0, 0);
  })();
  const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

  // WEB AUDIO ENGINE
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let freqData = null;
  let mediaDest = null;
  let audioInitialized = false;
  let liveBed = null;
  let liveBedMode = null;

  function initWebAudio() {
    if (audioInitialized) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    mediaDest = audioCtx.createMediaStreamDestination();

    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
    masterGain.connect(mediaDest);

    liveBedMode = resolveAudioMode();
    liveBed = buildAmbientBed(audioCtx, masterGain, liveBedMode);
    audioInitialized = true;
  }

  // V5.7: audio ambient yang menyesuaikan adegan
  const AUDIO_AUTO_MAP = {
    rainWalk: 'rain',
    nightWindow: 'night',
    midnightDesk: 'night',
    hollowScribble: 'night',
    candleMelt: 'night',
    parkBench: 'night',
    fireworksGaze: 'night',
    kiteRunner: 'wind',
    skywardGaze: 'wind',
    wearyStride: 'wind',
    morningJog: 'wind',
    eveningBike: 'wind',
    treeSwing: 'wind',
    paperPlane: 'wind',
    emptyChair: 'wind',
    openDoor: 'wind',
    pierFishing: 'water',
    lakeRowing: 'water'
  };

  function resolveAudioMode() {
    if (state.audioMode && state.audioMode !== 'auto') return state.audioMode;
    if (state.weather === 'rain') return 'rain';
    return AUDIO_AUTO_MAP[state.engine] || 'drone';
  }

  function makeNoiseSource(actx, brown) {
    const sr = actx.sampleRate;
    const len = sr * 3;
    const buf = actx.createBuffer(1, len, sr);
    const out = buf.getChannelData(0);
    if (brown) {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        out[i] = (last + 0.03 * white) / 1.03;
        last = out[i];
        out[i] *= 2.8;
      }
    } else {
      for (let i = 0; i < len; i++) out[i] = (Math.random() * 2 - 1) * 0.5;
    }
    const src = actx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    return src;
  }

  function buildAmbientBed(actx, dest, mode) {
    const bus = actx.createGain();
    bus.connect(dest);
    const sources = [];
    const add = (node) => {
      sources.push(node);
      return node;
    };
    const osc = (type, freq) => {
      const o = actx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      return add(o);
    };
    const gain = (v) => {
      const g = actx.createGain();
      g.gain.value = v;
      return g;
    };
    const filt = (type, f, q) => {
      const b = actx.createBiquadFilter();
      b.type = type;
      b.frequency.value = f;
      if (q) b.Q.value = q;
      return b;
    };
    const lfo = (freq, depth, param, type = 'sine') => {
      const o = osc(type, freq);
      const g = gain(depth);
      o.connect(g);
      g.connect(param);
    };
    const drone = (level) => {
      const g = gain(level);
      osc('sine', 110).connect(g);
      osc('sine', 164.81).connect(g);
      g.connect(bus);
    };

    if (mode === 'rain') {
      const hiSrc = add(makeNoiseSource(actx, false));
      const hp = filt('highpass', 1400);
      const lp = filt('lowpass', 8000);
      const g = gain(0.2);
      hiSrc.connect(hp);
      hp.connect(lp);
      lp.connect(g);
      g.connect(bus);
      lfo(0.13, 0.04, g.gain);

      const loSrc = add(makeNoiseSource(actx, true));
      const lpl = filt('lowpass', 320);
      const gl = gain(0.45);
      loSrc.connect(lpl);
      lpl.connect(gl);
      gl.connect(bus);
      drone(0.02);
    } else if (mode === 'wind') {
      const src = add(makeNoiseSource(actx, true));
      const bp = filt('bandpass', 420, 0.8);
      const g = gain(1.8);
      src.connect(bp);
      bp.connect(g);
      g.connect(bus);
      lfo(0.17, 0.9, g.gain);
      lfo(0.09, 180, bp.frequency);

      const hiss = add(makeNoiseSource(actx, false));
      const hhp = filt('highpass', 3000);
      const hg = gain(0.025);
      hiss.connect(hhp);
      hhp.connect(hg);
      hg.connect(bus);
      lfo(0.21, 0.02, hg.gain);
      drone(0.02);
    } else if (mode === 'night') {
      const src = add(makeNoiseSource(actx, true));
      const lp = filt('lowpass', 500);
      const g = gain(0.5);
      src.connect(lp);
      lp.connect(g);
      g.connect(bus);

      [
        [4300, 6.8],
        [4650, 7.4]
      ].forEach(([freq, rate]) => {
        const o = osc('sine', freq);
        const cg = gain(0.006);
        o.connect(cg);
        cg.connect(bus);
        lfo(rate, 0.006, cg.gain, 'square');
        lfo(0.35, 0.004, cg.gain);
      });
      drone(0.03);
    } else if (mode === 'water') {
      const src = add(makeNoiseSource(actx, true));
      const lp = filt('lowpass', 700);
      const g = gain(0.9);
      src.connect(lp);
      lp.connect(g);
      g.connect(bus);
      lfo(0.33, 0.35, g.gain);

      const rip = add(makeNoiseSource(actx, false));
      const bp = filt('bandpass', 2200, 1);
      const rg = gain(0.04);
      rip.connect(bp);
      bp.connect(rg);
      rg.connect(bus);
      lfo(1.1, 0.03, rg.gain);
      drone(0.02);
    } else {
      // 'drone' = suara asli V5.6
      const src = add(makeNoiseSource(actx, true));
      const lp = filt('lowpass', 950);
      src.connect(lp);
      lp.connect(bus);
      drone(0.045);
    }

    sources.forEach((n) => n.start(0));
    return {
      stop() {
        sources.forEach((n) => {
          try {
            n.stop();
          } catch (e) {
            /* sudah berhenti */
          }
        });
        try {
          bus.disconnect();
        } catch (e) {
          /* abaikan */
        }
      }
    };
  }

  function refreshLiveAudioMode() {
    if (!audioInitialized || !audioCtx) return;
    const mode = resolveAudioMode();
    if (mode === liveBedMode) return;
    try {
      if (liveBed) liveBed.stop();
    } catch (e) {
      /* abaikan */
    }
    liveBedMode = mode;
    liveBed = buildAmbientBed(audioCtx, masterGain, mode);
  }

  function syncAudioGain() {
    if (!audioInitialized || !masterGain || !audioCtx) return;
    if (audioCtx.state === 'suspended' && state.enableAudio) {
      audioCtx.resume();
    }
    const target = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;
    masterGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.08);
  }

  function normalizeDuration(val) {
    const num = Number(val);
    const allowed = DURATION_OPTIONS.map((o) => o.value);
    if (allowed.includes(num)) return num;
    return 15;
  }

  function loadState() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem(LEGACY_STORAGE_KEY_V60) ||
        localStorage.getItem(LEGACY_STORAGE_KEY) ||
        localStorage.getItem(LEGACY_STORAGE_KEY_V58) ||
        localStorage.getItem(LEGACY_STORAGE_KEY_V57) ||
        localStorage.getItem(LEGACY_STORAGE_KEY_OLD);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      parsed.loopDuration = normalizeDuration(parsed.loopDuration);
      parsed.extraQuotes = normalizeExtraQuotes(parsed.extraQuotes);
      if (!['tear', 'erase', 'ink', 'fade'].includes(parsed.quoteTransition)) parsed.quoteTransition = 'tear';
      if (!ENGINES.some((e) => e.id === parsed.engine)) {
        parsed.engine = DEFAULT_STATE.engine;
      }
      return parsed;
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function initDurationDropdown() {
    const select = document.getElementById('loopDuration');
    if (!select) return;
    select.innerHTML = DURATION_OPTIONS.map(
      (opt) =>
        `<option value="${opt.value}" ${Number(state.loopDuration) === opt.value ? 'selected' : ''}>${opt.label}</option>`
    ).join('');
  }

  function renderEngineCards() {
    const grid = document.getElementById('engineGrid');
    if (!grid) return;
    grid.innerHTML = ENGINES.map(
      (eng) => `
      <button type="button" class="engine-card ${state.engine === eng.id ? 'active' : ''}" data-engine="${eng.id}">
        <strong>${eng.name}${STORY_ENGINES.has(eng.id) ? ' <em class="story-tag">🎬 Cerita</em>' : ''}</strong>
        <span>${eng.desc}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.engine-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.engine = btn.dataset.engine;
        saveState();
        renderEngineCards();
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  function syncBgModePills() {
    const activeTheme = getActiveTheme();
    const darkBtn = document.getElementById('btnModeDark');
    const lightBtn = document.getElementById('btnModeLight');
    if (darkBtn) darkBtn.classList.toggle('active', !activeTheme.isLight);
    if (lightBtn) lightBtn.classList.toggle('active', Boolean(activeTheme.isLight));
  }

  function renderThemeChips() {
    const grid = document.getElementById('themeGrid');
    if (!grid) return;
    grid.innerHTML = THEMES.map(
      (th) => `
      <button type="button" class="theme-chip ${state.theme === th.id ? 'active' : ''}" data-theme="${th.id}">
        <span class="theme-swatch" style="background: linear-gradient(135deg, ${th.bgBottom}, ${th.accent});"></span>
        <span>${th.name}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.theme-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.theme;
        saveState();
        renderThemeChips();
        syncBgModePills();
        updateMetaBadge();
      });
    });
    syncBgModePills();
  }

  function renderPresets() {
    const grid = document.getElementById('presetGrid');
    if (!grid) return;
    grid.innerHTML = PRESETS.map(
      (p, idx) => `
      <button type="button" class="preset-card" data-preset="${idx}">
        <strong>${p.name}</strong>
        <small>${p.desc}</small>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.preset-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[Number(btn.dataset.preset)];
        if (!preset) return;
        state = { ...state, weather: 'none', multiQuote: false, ...preset.config };
        state.extraQuotes = normalizeExtraQuotes(state.extraQuotes);
        state.loopDuration = normalizeDuration(state.loopDuration);
        saveState();
        syncInputsFromState();
        renderEngineCards();
        renderThemeChips();
        updateCanvasDimensions(false);
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  // =========================================================================
  // V5.9: LOGIKA GENERATOR MOOD
  // =========================================================================
  const MOOD_TONES = ['lembut', 'tegas', 'puitis'];
  const moodState = { variants: [], selected: 0, series: [] };

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getMood() {
    return CONTENT_TOPICS.find((t) => t.id === state.topicId) || CONTENT_TOPICS[0];
  }

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function plainText(t) {
    return String(t || '').replace(/\*/g, '');
  }

  function accentHtml(t) {
    return escapeHtml(t).replace(/\*([^*]+)\*/g, '<b>$1</b>');
  }

  // pilih satu kata kunci dan bungkus dengan *...* bila belum ada aksen
  function autoAccent(text, mood, reroll) {
    let t = String(text || '');
    if (reroll) t = plainText(t);
    else if (/\*[^*]+\*/.test(t)) return t;
    const kws = shuffled(mood && mood.keywords ? mood.keywords : []);
    for (const k of kws) {
      const re = new RegExp('(^|[^A-Za-z])(' + escapeRegex(k) + ')(?![A-Za-z])', 'i');
      if (re.test(t)) return t.replace(re, (m, pre, w) => `${pre}*${w}*`);
    }
    const words = (t.match(/[A-Za-z][A-Za-z-]{5,}/g) || []).filter((w) => !ACCENT_STOPWORDS.has(w.toLowerCase()));
    if (!words.length) return t;
    const tail = words.slice(Math.floor(words.length / 2));
    const pick = reroll ? pickOne(words) : tail.reduce((a, b) => (b.length >= a.length ? b : a), tail[0]);
    return t.replace(new RegExp('(^|[^A-Za-z])(' + escapeRegex(pick) + ')(?![A-Za-z-])'), (m, pre, w) => `${pre}*${w}*`);
  }

  function generateVariants(mood, tone) {
    const prev = new Set(moodState.variants.map((v) => v.text));
    const fresh = (arr) => {
      const notSeen = arr.filter((t) => !prev.has(autoAccent(t, mood)));
      return pickOne(notSeen.length ? notSeen : arr);
    };
    if (tone === 'campur' || !mood.hooks[tone]) {
      return MOOD_TONES.map((tn) => ({ tone: tn, text: autoAccent(fresh(mood.hooks[tn]), mood) }));
    }
    const pool = shuffled(mood.hooks[tone]);
    pool.sort((a, b) => Number(prev.has(autoAccent(a, mood))) - Number(prev.has(autoAccent(b, mood))));
    return pool.slice(0, 3).map((t) => ({ tone, text: autoAccent(t, mood) }));
  }

  function lowerFirst(s) {
    return s.charAt(0).toLowerCase() + s.slice(1);
  }

  function cleanStory(raw) {
    let s = String(raw || '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[.!?,;:\s]+$/g, '');
    if (!s) return '';
    if (s.length > 95) s = s.slice(0, 95).replace(/\s+\S*$/, '');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  // olah satu kalimat pengalaman pengguna menjadi 3 kutipan dengan nada berbeda
  function storyVariants(mood, raw) {
    const s = cleanStory(raw);
    if (!s) return [];
    return [
      { tone: 'lembut', text: `${s}. ${pickOne(mood.closers)}` },
      { tone: 'tegas', text: `${s}. ${pickOne(STORY_FRAMES.tegas)}` },
      { tone: 'puitis', text: `${s}, ${lowerFirst(pickOne(STORY_FRAMES.puitis))}` }
    ].map((v) => ({ tone: v.tone, text: autoAccent(v.text, mood) }));
  }

  function buildSeries(mood) {
    return [pickOne(mood.stages.luka), pickOne(mood.stages.sudut), pickOne(mood.stages.harapan)].map((t) =>
      autoAccent(t, mood)
    );
  }

  function buildCaption(mood) {
    const parts = [pickOne(mood.captions)];
    if (state.captionCta) parts.push(pickOne(CTA_POOL));
    if (state.captionHashtags) {
      const tags = shuffled(mood.tags.filter((t) => t !== '#fyp')).slice(0, 5);
      tags.push('#fyp');
      parts.push(tags.join(' '));
    }
    return parts.join('\n\n');
  }

  // perkiraan: ±13 karakter per detik untuk teks di layar
  function lengthAdvice(text, budgetSec) {
    const chars = plainText(text).trim().length;
    if (!chars) return '';
    const sec = Math.max(2, chars / 13);
    let msg = `${chars} karakter · ±${sec.toFixed(1)} dtk baca`;
    if (chars > 110) msg += ' · agak panjang, pertimbangkan dipersingkat';
    else if (budgetSec && sec > budgetSec * 0.7) msg += ` · terlalu padat untuk ${Math.round(budgetSec)} dtk, pilih durasi lebih panjang`;
    return msg;
  }

  function currentQuoteBudget() {
    return normalizeDuration(state.loopDuration) / buildSlides().length;
  }

  function updateQuoteLenHint() {
    const el = document.getElementById('quoteLenHint');
    if (!el) return;
    const ta = document.getElementById('mainQuote');
    el.textContent = lengthAdvice(ta ? ta.value : state.mainQuote, currentQuoteBudget());
  }

  function renderMoodUI() {
    const box = document.getElementById('hookVariants');
    if (box) {
      box.innerHTML = moodState.variants
        .map(
          (v, i) =>
            `<button type="button" class="variant-card ${i === moodState.selected ? 'active' : ''}" data-idx="${i}">` +
            `<span class="variant-tone">${TONE_LABEL[v.tone] || ''}</span>` +
            `<span class="variant-text">${accentHtml(v.text)}</span></button>`
        )
        .join('');
      box.querySelectorAll('.variant-card').forEach((btn) => {
        btn.addEventListener('click', () => {
          moodState.selected = Number(btn.dataset.idx);
          renderMoodUI();
        });
      });
    }
    const sel = moodState.variants[moodState.selected];
    setVal('generatedHook', 'textContent', sel ? sel.text : '');
    const hint = document.getElementById('hookLenHint');
    if (hint) hint.textContent = sel ? lengthAdvice(sel.text, currentQuoteBudget()) : '';
    const sp = document.getElementById('seriesPreview');
    if (sp) {
      sp.innerHTML = moodState.series
        .map((t, i) => `<div class="series-line"><span class="series-no">${i + 1}</span><span>${accentHtml(t)}</span></div>`)
        .join('');
    }
  }

  function generateMoodPackage() {
    const mood = getMood();
    moodState.variants = generateVariants(mood, state.moodTone);
    moodState.selected = 0;
    moodState.series = buildSeries(mood);
    setVal('generatedCaption', 'value', buildCaption(mood));
    renderMoodUI();
  }

  // pasang resep tampilan mood: adegan, tema, cuaca, huruf, kicker
  function applyMoodLook(mood, wantStory) {
    const valid = mood.scenes.filter((id) => ENGINES.some((e) => e.id === id));
    const storyPool = valid.filter((id) => STORY_ENGINES.has(id));
    let pool = valid;
    if (storyPool.length && (wantStory || (state.storyMode && Math.random() < 0.6))) pool = storyPool;
    state.engine = pickOne(pool.length ? pool : valid);
    state.theme = pickOne(mood.themes);
    state.weather = pickOne(mood.weather);
    state.audioMode = 'auto';
    state.fontFamily = mood.font;
    state.textAnim = mood.textAnim;
    state.textAlign = 'center';
    state.topKicker = mood.kicker;
    state.underlineAccent = true;
    const extra = MOOD_EXTRAS[mood.id];
    if (extra) {
      state.textDelay = extra.delay;
      state.introFx = extra.intro;
      if (!(Number(state.introDur) > 0)) state.introDur = 1;
    }
    if (wantStory) state.storyMode = true;
  }

  function refreshAllUI() {
    state.loopDuration = normalizeDuration(state.loopDuration);
    state.extraQuotes = normalizeExtraQuotes(state.extraQuotes);
    saveState();
    syncInputsFromState();
    renderEngineCards();
    renderThemeChips();
    updateCanvasDimensions(false);
    updateMetaBadge();
    replayAnimation();
    updateQuoteLenHint();
    renderMoodUI();
  }

  function initTopicGenerator() {
    const select = document.getElementById('topicSelect');
    if (!select) return;
    select.innerHTML = CONTENT_TOPICS.map((t) => `<option value="${t.id}">${t.label}</option>`).join('');
    if (!CONTENT_TOPICS.some((t) => t.id === state.topicId)) state.topicId = CONTENT_TOPICS[0].id;
    select.value = state.topicId;
    setVal('moodTone', 'value', state.moodTone);
    setVal('captionCta', 'checked', state.captionCta);
    setVal('captionHashtags', 'checked', state.captionHashtags);
    setVal('userStory', 'value', state.userStory);

    select.addEventListener('change', () => {
      state.topicId = select.value;
      saveState();
      generateMoodPackage();
    });
    onEl('moodTone', 'change', (e) => {
      state.moodTone = e.target.value;
      saveState();
      generateMoodPackage();
    });
    onEl('btnNewCaption', 'click', generateMoodPackage);
    onEl('btnNewSeries', 'click', () => {
      moodState.series = buildSeries(getMood());
      renderMoodUI();
    });
    onEl('captionCta', 'change', (e) => {
      state.captionCta = e.target.checked;
      saveState();
      setVal('generatedCaption', 'value', buildCaption(getMood()));
    });
    onEl('captionHashtags', 'change', (e) => {
      state.captionHashtags = e.target.checked;
      saveState();
      setVal('generatedCaption', 'value', buildCaption(getMood()));
    });
    onEl('userStory', 'input', (e) => {
      state.userStory = e.target.value;
      saveState();
    });
    onEl('btnStoryQuote', 'click', () => {
      const hint = document.getElementById('storyHint');
      const vs = storyVariants(getMood(), state.userStory);
      if (!vs.length) {
        if (hint) hint.textContent = 'Tulis dulu satu kalimat pengalamanmu, sebaiknya dari sudut pandang "aku".';
        return;
      }
      if (hint) hint.textContent = 'Tiga nada dari ceritamu sudah dibuat. Klik lagi untuk variasi penutup.';
      moodState.variants = vs;
      moodState.selected = 0;
      renderMoodUI();
    });

    onEl('btnApplyHook', 'click', () => {
      const sel = moodState.variants[moodState.selected];
      if (!sel) return;
      state.mainQuote = sel.text;
      setVal('mainQuote', 'value', sel.text);
      saveState();
      updateQuoteLenHint();
      replayAnimation();
    });

    onEl('btnApplyMood', 'click', () => {
      const mood = getMood();
      applyMoodLook(mood, false);
      const sel = moodState.variants[moodState.selected];
      if (sel) state.mainQuote = sel.text;
      state.subQuote = mood.sub;
      state.multiQuote = false;
      refreshAllUI();
    });

    onEl('btnApplySeries', 'click', () => {
      const mood = getMood();
      applyMoodLook(mood, true);
      const [a, b, c] = moodState.series;
      state.mainQuote = a;
      state.subQuote = '';
      state.extraQuotes = [
        { text: b, sub: '', engine: 'same' },
        { text: c, sub: mood.sub, engine: 'same' }
      ];
      state.multiQuote = true;
      state.quoteTransition = TRANSITION_KINDS.includes(mood.transition) ? mood.transition : 'tear';
      if (state.loopDuration < 20) state.loopDuration = 20;
      refreshAllUI();
    });

    onEl('btnCopyCaption', 'click', async () => {
      const captionEl = document.getElementById('generatedCaption');
      if (!captionEl) return;
      try {
        await navigator.clipboard.writeText(captionEl.value);
        const btn = document.getElementById('btnCopyCaption');
        if (btn) {
          const old = btn.textContent;
          btn.textContent = 'Tersalin!';
          setTimeout(() => (btn.textContent = old), 1500);
        }
      } catch {
        captionEl.select();
        document.execCommand('copy');
      }
    });

    generateMoodPackage();
  }

  function handleImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        uploadedImageEl = img;
        processImageToScribble(img);
        setVal('uploadFileName', 'textContent', `✅ ${file.name}`);
        const ctrl = document.getElementById('customImageControls');
        if (ctrl) ctrl.classList.remove('hidden');

        state.engine = 'customImageScribble';
        saveState();
        renderEngineCards();
        updateMetaBadge();
        replayAnimation();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function updateCanvasDimensions(isExportMode = false) {
    if (canvasFrame) {
      canvasFrame.classList.remove('ratio-9-16', 'ratio-4-5', 'ratio-1-1');
    }
    const baseW = isExportMode ? (state.exportRes === '720' ? 720 : 1080) : 720;

    if (state.aspectRatio === '4:5') {
      canvas.width = baseW;
      canvas.height = Math.round(baseW * 1.25);
      if (canvasFrame) canvasFrame.classList.add('ratio-4-5');
    } else if (state.aspectRatio === '1:1') {
      canvas.width = baseW;
      canvas.height = baseW;
      if (canvasFrame) canvasFrame.classList.add('ratio-1-1');
    } else {
      canvas.width = baseW;
      canvas.height = Math.round((baseW * 16) / 9);
      if (canvasFrame) canvasFrame.classList.add('ratio-9-16');
    }
  }

  function updateMetaBadge() {
    if (!previewMeta) return;
    const eng = ENGINES.find((e) => e.id === state.engine)?.name || '';
    const th = THEMES.find((t) => t.id === state.theme)?.name || '';
    const nSlides = buildSlides().length;
    previewMeta.textContent = `${state.aspectRatio} · ${state.loopDuration}s · ${eng} · ${th}${nSlides > 1 ? ` · ${nSlides} kutipan` : ''}`;
  }

  function syncMultiQuotePanel() {
    const panel = document.getElementById('multiQuotePanel');
    if (panel) panel.classList.toggle('hidden', !state.multiQuote);
  }

  function updateMultiQuoteHint() {
    const el = document.getElementById('multiQuoteHint');
    if (!el) return;
    const n = buildSlides().length;
    const dur = normalizeDuration(state.loopDuration);
    const per = dur / n;
    el.textContent =
      n > 1
        ? `${n} kutipan · sekitar ${per.toFixed(1)} detik per kutipan${per < 4 ? ' (terlalu singkat, pilih durasi lebih panjang)' : ''}.`
        : 'Isi kutipan tambahan di bawah untuk membuat video berseri. Kutipan 1 memakai Teks Utama.';
  }

  function renderExtraQuoteList() {
    const box = document.getElementById('extraQuoteList');
    if (!box) return;
    const list = normalizeExtraQuotes(state.extraQuotes);
    const engineOptions = (sel) =>
      '<option value="same">Sama dengan adegan utama</option>' +
      ENGINES.filter((e) => e.id !== 'customImageScribble' || customScribbleData)
        .map((e) => `<option value="${e.id}" ${sel === e.id ? 'selected' : ''}>${e.name}</option>`)
        .join('');
    box.innerHTML = list
      .map(
        (q, i) => `
      <div class="extra-quote-card" data-idx="${i}">
        <div class="group-header">
          <label>Kutipan ${i + 2}</label>
          <button type="button" class="btn btn-xs btn-ghost" data-remove="${i}">Hapus</button>
        </div>
        <textarea rows="2" data-field="text" placeholder="Tulis kutipan (*kata* untuk aksen)">${escapeHtml(q.text)}</textarea>
        <input type="text" data-field="sub" maxlength="90" placeholder="Catatan bawah (opsional)" value="${escapeHtml(q.sub)}" />
        <select data-field="engine">${engineOptions(q.engine)}</select>
      </div>`
      )
      .join('');

    box.querySelectorAll('[data-field]').forEach((el) => {
      el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
        ensureOwnExtraQuotes();
        const idx = Number(el.closest('.extra-quote-card').dataset.idx);
        if (state.extraQuotes[idx]) state.extraQuotes[idx][el.dataset.field] = el.value;
        saveState();
        updateMultiQuoteHint();
        updateMetaBadge();
      });
    });
    box.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ensureOwnExtraQuotes();
        state.extraQuotes.splice(Number(btn.dataset.remove), 1);
        saveState();
        renderExtraQuoteList();
        updateMultiQuoteHint();
        updateMetaBadge();
      });
    });
    const addBtn = document.getElementById('btnAddQuote');
    if (addBtn) addBtn.disabled = list.length >= 3;
  }

  function syncAlignButtons() {
    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.align === state.textAlign);
    });
  }

  function syncInputsFromState() {
    setVal('aspectRatio', 'value', state.aspectRatio);
    setVal('loopDuration', 'value', String(normalizeDuration(state.loopDuration)));
    setVal('motionSpeed', 'value', state.motionSpeed);
    setVal('motionSpeedVal', 'textContent', `${Number(state.motionSpeed).toFixed(1)}x`);
    setVal('overlayDim', 'value', state.overlayDim);
    setVal('overlayDimVal', 'textContent', `${state.overlayDim}%`);
    setVal('enableAudio', 'checked', state.enableAudio);
    setVal('audioVolume', 'value', state.audioVolume);
    setVal('audioVolumeVal', 'textContent', `${state.audioVolume}%`);

    setVal('animPosX', 'value', state.animPosX);
    setVal('animPosXVal', 'textContent', `${state.animPosX > 0 ? '+' : ''}${state.animPosX}%`);
    setVal('animPosY', 'value', state.animPosY);
    setVal('animPosYVal', 'textContent', `${state.animPosY > 0 ? '+' : ''}${state.animPosY}%`);
    setVal('animScale', 'value', state.animScale);
    setVal('animScaleVal', 'textContent', `${state.animScale}%`);

    setVal('scribbleDensity', 'value', state.scribbleDensity);
    setVal('scribbleDensityVal', 'textContent', `${state.scribbleDensity}%`);
    setVal('scribbleThreshold', 'value', state.scribbleThreshold);
    setVal('scribbleThresholdVal', 'textContent', `${state.scribbleThreshold}%`);
    setVal('scribbleInvert', 'checked', state.scribbleInvert);

    setVal('topKicker', 'value', state.topKicker);
    setVal('mainQuote', 'value', state.mainQuote);
    setVal('subQuote', 'value', state.subQuote);
    setVal('fontFamily', 'value', state.fontFamily);
    setVal('textAnim', 'value', state.textAnim);
    syncAlignButtons();

    setVal('textPosX', 'value', state.textPosX);
    setVal('textPosXVal', 'textContent', `${state.textPosX > 0 ? '+' : ''}${state.textPosX}%`);
    setVal('textPosY', 'value', state.textPosY);
    setVal('textPosYVal', 'textContent', `${state.textPosY}%`);
    setVal('marginX', 'value', state.marginX);
    setVal('marginXVal', 'textContent', `${state.marginX}%`);

    setVal('fontSize', 'value', state.fontSize);
    setVal('fontSizeVal', 'textContent', `${state.fontSize}px`);
    setVal('lineHeight', 'value', state.lineHeight);
    setVal('lineHeightVal', 'textContent', `${Number(state.lineHeight).toFixed(2)}x`);
    setVal('letterSpacing', 'value', state.letterSpacing);
    setVal('letterSpacingVal', 'textContent', `${state.letterSpacing}px`);
    setVal('blockGap', 'value', state.blockGap);
    setVal('blockGapVal', 'textContent', `${state.blockGap}px`);

    setVal('watermarkText', 'value', state.watermarkText);
    setVal('showText', 'checked', state.showText);
    setVal('showDivider', 'checked', state.showDivider);
    setVal('showGlassCard', 'checked', state.showGlassCard);
    setVal('showGrain', 'checked', state.showGrain);
    setVal('loopFadeOut', 'checked', state.loopFadeOut);
    setVal('showSafeZone', 'checked', state.showSafeZone);
    setVal('wobble', 'value', state.wobble);
    setVal('wobbleVal', 'textContent', `${state.wobble}%`);
    setVal('weather', 'value', state.weather);
    setVal('weatherIntensity', 'value', state.weatherIntensity);
    setVal('weatherIntensityVal', 'textContent', `${state.weatherIntensity}%`);
    setVal('underlineAccent', 'checked', state.underlineAccent);
    setVal('audioMode', 'value', state.audioMode);
    setVal('storyMode', 'checked', state.storyMode);
    setVal('multiQuote', 'checked', state.multiQuote);
    setVal('quoteTransition', 'value', state.quoteTransition);
    setVal('moodTone', 'value', state.moodTone);
    setVal('captionCta', 'checked', state.captionCta);
    setVal('captionHashtags', 'checked', state.captionHashtags);
    setVal('userStory', 'value', state.userStory);
    setVal('exportRes', 'value', state.exportRes);
    setVal('introFx', 'value', state.introFx);
    setVal('introDur', 'value', state.introDur);
    setVal('introDurVal', 'textContent', `${Number(state.introDur).toFixed(1)}s`);
    setVal('textDelay', 'value', state.textDelay);
    setVal('textDelayVal', 'textContent', `${Number(state.textDelay).toFixed(1)}s`);
    updateQuoteLenHint();
    renderExtraQuoteList();
    syncMultiQuotePanel();
    updateMultiQuoteHint();
    if (safeZoneOverlay) {
      safeZoneOverlay.classList.toggle('hidden', !state.showSafeZone);
    }
  }

  function bindEvents() {
    onEl('btnModeDark', 'click', () => {
      state.theme = 'noir';
      saveState();
      renderThemeChips();
      updateMetaBadge();
    });

    onEl('btnModeLight', 'click', () => {
      state.theme = 'paperWhite';
      saveState();
      renderThemeChips();
      updateMetaBadge();
    });

    const btnDragText = onEl('btnDragText', 'click', () => {
      dragTargetMode = 'text';
      btnDragText.classList.add('active');
      const btnAnim = document.getElementById('btnDragAnim');
      if (btnAnim) btnAnim.classList.remove('active');
    });

    const btnDragAnim = onEl('btnDragAnim', 'click', () => {
      dragTargetMode = 'anim';
      btnDragAnim.classList.add('active');
      const btnText = document.getElementById('btnDragText');
      if (btnText) btnText.classList.remove('active');
    });

    onEl('btnCenterAnimPos', 'click', () => {
      state.animPosX = 0;
      state.animPosY = 0;
      state.animScale = 100;
      syncInputsFromState();
      saveState();
    });

    const fileInput = onEl('imageUploadInput', 'change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleImageFile(e.target.files[0]);
      }
    });

    const dropzone = document.querySelector('.file-dropzone');
    if (dropzone) {
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleImageFile(e.dataTransfer.files[0]);
        }
      });
    }

    onEl('btnClearImage', 'click', () => {
      uploadedImageEl = null;
      customScribbleData = null;
      if (fileInput) fileInput.value = '';
      setVal('uploadFileName', 'textContent', '📁 Pilih atau seret gambar (JPG / PNG / WebP)');
      const ctrl = document.getElementById('customImageControls');
      if (ctrl) ctrl.classList.add('hidden');
      state.engine = 'kiteRunner';
      saveState();
      renderEngineCards();
      updateMetaBadge();
      replayAnimation();
    });

    onEl('scribbleInvert', 'change', (e) => {
      state.scribbleInvert = e.target.checked;
      saveState();
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const targetPane = document.getElementById(btn.dataset.tab);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.textAlign = btn.dataset.align;
        syncAlignButtons();
        saveState();
      });
    });

    onEl('btnCenterPos', 'click', () => {
      state.textPosX = 0;
      state.textPosY = 20;
      syncInputsFromState();
      saveState();
    });

    onEl('aspectRatio', 'change', (e) => {
      state.aspectRatio = e.target.value;
      saveState();
      updateCanvasDimensions(false);
      updateMetaBadge();
    });

    onEl('exportRes', 'change', (e) => {
      state.exportRes = e.target.value === '720' ? '720' : '1080';
      saveState();
    });
    onEl('btnShareVideo', 'click', shareLastExport);
    onEl('btnSaveVideoAgain', 'click', () => {
      if (lastExport) triggerDownload(lastExport.blob, lastExport.name);
    });
    onEl('btnCloseExportDone', 'click', hideExportDone);

    onEl('loopDuration', 'change', (e) => {
      state.loopDuration = normalizeDuration(e.target.value);
      saveState();
      updateMetaBadge();
      replayAnimation();
    });

    const bindRange = (id, key, suffix, decimals = 0, showPlus = false, onChangeExtra = null) => {
      const el = document.getElementById(id);
      if (!el) return;
      const valEl = document.getElementById(`${id}Val`);
      const formatVal = (v) => `${showPlus && v > 0 ? '+' : ''}${v.toFixed(decimals)}${suffix}`;

      el.addEventListener('input', () => {
        const num = Number(el.value);
        state[key] = num;
        if (valEl) valEl.textContent = formatVal(num);
        if (key === 'audioVolume') syncAudioGain();
        if (onChangeExtra) onChangeExtra();
        saveState();
      });
      el.addEventListener('dblclick', () => {
        const def = Number(el.dataset.default);
        el.value = def;
        state[key] = def;
        if (valEl) valEl.textContent = formatVal(def);
        if (key === 'audioVolume') syncAudioGain();
        if (onChangeExtra) onChangeExtra();
        saveState();
      });
    };

    bindRange('animPosX', 'animPosX', '%', 0, true);
    bindRange('animPosY', 'animPosY', '%', 0, true);
    bindRange('animScale', 'animScale', '%', 0);

    bindRange('scribbleDensity', 'scribbleDensity', '%', 0, false, () => {
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });
    bindRange('scribbleThreshold', 'scribbleThreshold', '%', 0, false, () => {
      if (uploadedImageEl) processImageToScribble(uploadedImageEl);
    });
    bindRange('motionSpeed', 'motionSpeed', 'x', 1);
    bindRange('overlayDim', 'overlayDim', '%', 0);
    bindRange('audioVolume', 'audioVolume', '%', 0);
    bindRange('textPosX', 'textPosX', '%', 0, true);
    bindRange('textPosY', 'textPosY', '%', 0);
    bindRange('marginX', 'marginX', '%', 0);
    bindRange('fontSize', 'fontSize', 'px', 0);
    bindRange('lineHeight', 'lineHeight', 'x', 2);
    bindRange('letterSpacing', 'letterSpacing', 'px', 1);
    bindRange('blockGap', 'blockGap', 'px', 0);
    bindRange('wobble', 'wobble', '%', 0);
    bindRange('introDur', 'introDur', 's', 1);
    bindRange('textDelay', 'textDelay', 's', 1);
    onEl('introFx', 'change', (e) => {
      state.introFx = e.target.value;
      saveState();
      replayAnimation();
    });
    bindRange('weatherIntensity', 'weatherIntensity', '%', 0);

    onEl('weather', 'change', (e) => {
      state.weather = e.target.value;
      saveState();
    });

    onEl('audioMode', 'change', (e) => {
      state.audioMode = e.target.value;
      saveState();
    });

    const applyWholeStateToUI = () => {
      state.loopDuration = normalizeDuration(state.loopDuration);
      state.extraQuotes = normalizeExtraQuotes(state.extraQuotes);
      if (!TRANSITION_KINDS.includes(state.quoteTransition)) state.quoteTransition = 'tear';
      saveState();
      syncInputsFromState();
      renderEngineCards();
      renderThemeChips();
      updateCanvasDimensions(false);
      updateMetaBadge();
      replayAnimation();
    };

    onEl('btnRandomStyle', 'click', () => {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const pool = ENGINES.filter((e) => e.id !== 'customImageScribble' || customScribbleData);
      state.engine = pick(pool).id;
      state.theme = pick(THEMES).id;
      state.weather = pick(['none', 'rain', 'snow', 'leaves', 'fireflies', 'stars']);
      state.fontFamily = pick(['sans', 'serif', 'mono', 'hand']);
      state.textAnim = pick(['blurFocus', 'fadeLine', 'spotlight', 'typewriter', 'handwrite']);
      state.textAlign = pick(['left', 'center', 'right']);
      state.wobble = pick([20, 35, 50]);
      applyWholeStateToUI();
    });

    onEl('btnExportPreset', 'click', () => {
      const payload = { app: 'RizStudio', version: APP_VERSION, state: { ...state } };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `riz-studio-preset-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
    });

    onEl('btnImportPreset', 'click', () => {
      const input = document.getElementById('presetImportInput');
      if (input) input.click();
    });

    onEl('presetImportInput', 'change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const incoming = parsed && parsed.state ? parsed.state : parsed;
          if (!incoming || typeof incoming !== 'object') throw new Error('Format preset tidak dikenali.');
          const picked = {};
          Object.keys(DEFAULT_STATE).forEach((key) => {
            if (key in incoming && typeof incoming[key] === typeof DEFAULT_STATE[key]) {
              picked[key] = incoming[key];
            }
          });
          if (picked.engine && !ENGINES.some((en) => en.id === picked.engine)) delete picked.engine;
          if (picked.engine === 'customImageScribble' && !customScribbleData) delete picked.engine;
          if (picked.theme && !THEMES.some((th) => th.id === picked.theme)) delete picked.theme;
          state = { ...state, ...picked };
          applyWholeStateToUI();
        } catch (err) {
          alert(`Gagal mengimpor preset: ${err.message}`);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    onEl('enableAudio', 'change', (e) => {
      state.enableAudio = e.target.checked;
      if (state.enableAudio) initWebAudio();
      syncAudioGain();
      saveState();
    });

    const bindText = (id, key) => {
      onEl(id, 'input', (e) => {
        state[key] = e.target.value;
        saveState();
      });
    };

    bindText('topKicker', 'topKicker');
    bindText('mainQuote', 'mainQuote');
    bindText('subQuote', 'subQuote');
    bindText('watermarkText', 'watermarkText');

    onEl('fontFamily', 'change', (e) => {
      state.fontFamily = e.target.value;
      saveState();
    });

    onEl('textAnim', 'change', (e) => {
      state.textAnim = e.target.value;
      saveState();
      replayAnimation();
    });

    const bindCheck = (id, key, extra) => {
      onEl(id, 'change', (e) => {
        state[key] = e.target.checked;
        if (extra) extra(e.target.checked);
        saveState();
      });
    };

    bindCheck('showText', 'showText');
    bindCheck('showDivider', 'showDivider');
    bindCheck('showGlassCard', 'showGlassCard');
    bindCheck('showGrain', 'showGrain');
    bindCheck('loopFadeOut', 'loopFadeOut');
    bindCheck('underlineAccent', 'underlineAccent');
    bindCheck('storyMode', 'storyMode', () => replayAnimation());
    bindCheck('multiQuote', 'multiQuote', () => {
      syncMultiQuotePanel();
      updateMultiQuoteHint();
      updateMetaBadge();
      replayAnimation();
    });

    onEl('quoteTransition', 'change', (e) => {
      state.quoteTransition = e.target.value;
      saveState();
    });

    onEl('loopDuration', 'change', () => {
      updateMultiQuoteHint();
      updateQuoteLenHint();
      renderMoodUI();
    });

    onEl('btnAddQuote', 'click', () => {
      ensureOwnExtraQuotes();
      if (state.extraQuotes.length >= 3) return;
      state.extraQuotes.push({ text: '', sub: '', engine: 'same' });
      saveState();
      renderExtraQuoteList();
      updateMultiQuoteHint();
      updateMetaBadge();
    });
    bindCheck('showSafeZone', 'showSafeZone', (checked) => {
      if (safeZoneOverlay) safeZoneOverlay.classList.toggle('hidden', !checked);
    });

    onEl('btnRandomQuote', 'click', () => {
      const allHooks = CONTENT_TOPICS.flatMap((t) => [...t.hooks.lembut, ...t.hooks.tegas, ...t.hooks.puitis]);
      const next = allHooks[Math.floor(Math.random() * allHooks.length)];
      state.mainQuote = next;
      setVal('mainQuote', 'value', next);
      saveState();
      updateQuoteLenHint();
      replayAnimation();
    });

    onEl('btnAutoAccent', 'click', () => {
      const ta = document.getElementById('mainQuote');
      const next = autoAccent(ta ? ta.value : state.mainQuote, getMood(), true);
      state.mainQuote = next;
      setVal('mainQuote', 'value', next);
      saveState();
      updateQuoteLenHint();
      replayAnimation();
    });

    onEl('mainQuote', 'input', () => updateQuoteLenHint());

    onEl('btnReplay', 'click', replayAnimation);

    onEl('btnResetAll', 'click', () => {
      state = { ...DEFAULT_STATE };
      saveState();
      syncInputsFromState();
      renderEngineCards();
      renderThemeChips();
      updateCanvasDimensions(false);
      updateMetaBadge();
      replayAnimation();
    });

    onEl('btnExportPng', 'click', exportCoverPng);
    onEl('btnRecordVideo', 'click', recordAndDownloadVideo);

    // DRAG DI KANVAS (MENDUKUNG MODE TEKS MAUPUN ANIMASI)
    let isDragging = false;
    let dragStartClientX = 0;
    let dragStartClientY = 0;
    let startX = 0;
    let startY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      if (isRecording) return;
      if (dragTargetMode === 'text' && !state.showText) return;

      isDragging = true;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      if (dragTargetMode === 'anim') {
        startX = Number(state.animPosX || 0);
        startY = Number(state.animPosY || 0);
      } else {
        startX = Number(state.textPosX || 0);
        startY = Number(state.textPosY || 20);
      }
      canvas.classList.add('dragging');
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const rect = canvas.getBoundingClientRect();
      const deltaXPct = ((e.clientX - dragStartClientX) / rect.width) * 100;
      const deltaYPct = ((e.clientY - dragStartClientY) / rect.height) * 100;

      if (dragTargetMode === 'anim') {
        let nextX = Math.round(Math.min(40, Math.max(-40, startX + deltaXPct)));
        let nextY = Math.round(Math.min(40, Math.max(-40, startY + deltaYPct)));

        if (Math.abs(nextX) <= 1) {
          nextX = 0;
          if (snapGuideX) snapGuideX.classList.remove('hidden');
        } else if (snapGuideX) {
          snapGuideX.classList.add('hidden');
        }

        if (Math.abs(nextY) <= 1) {
          nextY = 0;
          if (snapGuideY) snapGuideY.classList.remove('hidden');
        } else if (snapGuideY) {
          snapGuideY.classList.add('hidden');
        }

        state.animPosX = nextX;
        state.animPosY = nextY;
      } else {
        let nextX = Math.round(Math.min(25, Math.max(-25, startX + deltaXPct)));
        const nextY = Math.round(Math.min(78, Math.max(15, startY + deltaYPct)));

        if (Math.abs(nextX) <= 1) {
          nextX = 0;
          if (snapGuideX) snapGuideX.classList.remove('hidden');
        } else if (snapGuideX) {
          snapGuideX.classList.add('hidden');
        }

        state.textPosX = nextX;
        state.textPosY = nextY;
      }

      syncInputsFromState();
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      canvas.classList.remove('dragging');
      if (snapGuideX) snapGuideX.classList.add('hidden');
      if (snapGuideY) snapGuideY.classList.add('hidden');
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      saveState();
    };

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  // =========================================================================
  // MESIN RENDER CANVAS
  // =========================================================================
  let loopStartTime = performance.now();
  let isRecording = false;

  function replayAnimation() {
    loopStartTime = performance.now();
  }

  function getActiveTheme() {
    return THEMES.find((t) => t.id === state.theme) || THEMES[0];
  }

  function drawBaseGradient(w, h, theme, phase) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.25 * Math.sin(phase), h);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(0.52, theme.bgMid);
    grad.addColorStop(1, theme.bgBottom);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawFloatingDust(cx, cy, scale, theme, normT, lwScale) {
    ctx.save();
    for (const d of pencilDustSeeds) {
      const floatT = (normT + d.phase / (Math.PI * 2)) % 1;
      const px = cx + (d.x + d.driftX * floatT) * scale;
      const py = cy + (d.y + d.driftY * floatT) * scale;
      ctx.globalAlpha = Math.sin(floatT * Math.PI) * 0.35;
      ctx.fillStyle = theme.isLight ? '#27272a' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px, py, d.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderBuiltinTemplate(templateId, w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);
    const data = BUILTIN_SKETCH_CACHE[templateId];
    if (!data) return;

    const tf = getAnimTransform(w, h, 0.5, 0.62);
    const boxH = h * 0.56 * tf.scale;
    const boxW = boxH * data.aspect;
    const lwScale = (w / 1080) * Math.max(0.65, Math.sqrt(tf.scale));

    renderPencilSketchData(data, tf.cx, tf.cy, boxW, boxH, theme, phase, normT, lwScale, false);
    drawFloatingDust(tf.cx, tf.cy, boxH, theme, normT, lwScale);
  }

  function renderHollowScribble(w, h, theme, phase, normT) {
    renderBuiltinTemplate('hollowScribble', w, h, theme, phase, normT);
  }

  function renderShatteredFacade(w, h, theme, phase, normT) {
    renderBuiltinTemplate('shatteredFacade', w, h, theme, phase, normT);

    const tf = getAnimTransform(w, h, 0.5, 0.62);
    const scale = h * 0.56 * tf.scale;
    const lwScale = (w / 1080) * Math.max(0.65, Math.sqrt(tf.scale));

    ctx.save();
    for (const sh of shatterShardSeeds) {
      const t = (normT + sh.phase / (Math.PI * 2)) % 1;
      const sx = tf.cx + (sh.x + sh.vx * t) * scale;
      const sy = tf.cy + (sh.y + sh.vy * t) * scale;
      const alpha = Math.sin(t * Math.PI) * 0.55;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sh.rot * t);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = theme.inkPrimary;
      ctx.lineWidth = 1.5 * lwScale;
      const r = sh.size * scale;
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, -r * 0.4);
      ctx.lineTo(r * 0.55, -r * 0.15);
      ctx.lineTo(r * 0.1, r * 0.55);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function renderHeavyBurden(w, h, theme, phase, normT) {
    renderBuiltinTemplate('heavyBurden', w, h, theme, phase, normT);
  }

  function renderDissolvingEcho(w, h, theme, phase, normT) {
    renderBuiltinTemplate('dissolvingEcho', w, h, theme, phase, normT);
  }

  function renderPencilSketch(w, h, theme, phase, normT) {
    renderBuiltinTemplate('pencilSketch', w, h, theme, phase, normT);
  }

  // =========================================================================
  // TIPOGRAFI KINETIK
  // =========================================================================
  function getFontString(weight, sizePx) {
    if (state.fontFamily === 'hand') {
      return `normal ${weight} ${Math.round(sizePx * 1.2)}px "Caveat", "Segoe Script", "Bradley Hand", cursive`;
    }
    if (state.fontFamily === 'serif') {
      return `normal ${weight} ${sizePx}px Georgia, "Times New Roman", serif`;
    }
    if (state.fontFamily === 'mono') {
      return `normal ${weight} ${Math.round(sizePx * 0.88)}px "JetBrains Mono", monospace`;
    }
    return `normal ${weight} ${sizePx}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
  }

  function applyLetterSpacing(px) {
    if ('letterSpacing' in ctx) {
      ctx.letterSpacing = `${px}px`;
    }
  }

  function tokenizeQuote(rawText) {
    const words = rawText.trim().split(/\s+/).filter(Boolean);
    return words.map((word) => {
      const match = word.match(/^([("'“‘]*)\*([^*]+)\*([)"'”’.,!?;:]*)$/);
      if (match) {
        return {
          prefix: match[1],
          core: match[2],
          suffix: match[3],
          isAccent: true
        };
      }
      return {
        prefix: '',
        core: word,
        suffix: '',
        isAccent: false
      };
    });
  }

  function wrapTokenLines(tokens, maxWidth, fontStr) {
    ctx.font = fontStr;
    const spaceW = ctx.measureText(' ').width;
    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    for (const tok of tokens) {
      const fullStr = tok.prefix + tok.core + tok.suffix;
      const wordW = ctx.measureText(fullStr).width;
      if (currentLine.length > 0 && currentWidth + spaceW + wordW > maxWidth) {
        lines.push(currentLine);
        currentLine = [tok];
        currentWidth = wordW;
      } else {
        if (currentLine.length > 0) currentWidth += spaceW;
        currentLine.push(tok);
        currentWidth += wordW;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);
    return lines;
  }

  function renderTypography(w, h, theme, tSec, dur, opts = {}) {
    if (!state.showText) return;

    const resScale = w / 1080;
    const quoteText = opts.quote !== undefined ? opts.quote : state.mainQuote;
    const subText = String(opts.sub !== undefined ? opts.sub : state.subQuote);
    const storyP = opts.storyP;
    // dalam Mode Cerita, kata aksen & catatan bawah muncul tepat saat adegan berubah
    const tCue = storyP !== undefined ? storyP * dur : tSec;
    const padX = w * (Number(state.marginX) / 100);
    const shiftX = w * (Number(state.textPosX) / 100);
    const maxTextWidth = Math.max(240, w - padX * 2);

    const leftEdgeX = padX + shiftX;
    const centerEdgeX = w / 2 + shiftX;
    const rightEdgeX = w - padX + shiftX;
    const anchorX =
      state.textAlign === 'left'
        ? leftEdgeX
        : state.textAlign === 'right'
        ? rightEdgeX
        : centerEdgeX;

    const scaledFontSize = Math.round(Number(state.fontSize) * 1.48 * resScale);
    const mainFont = getFontString(700, scaledFontSize);
    const lineStep = scaledFontSize * Number(state.lineHeight);
    const scaledTracking = Number(state.letterSpacing) * 1.4 * resScale;
    const scaledBlockGap = Number(state.blockGap) * 1.35 * resScale;

    ctx.save();
    applyLetterSpacing(scaledTracking);

    const tokens = tokenizeQuote(quoteText);
    const lines = wrapTokenLines(tokens, maxTextWidth, mainFont);

    const anchorY = h * (Number(state.textPosY) / 100);
    const totalQuoteH = lines.length * lineStep;

    let globalTextAlpha = 1;
    const remainSec = opts.remain !== undefined ? opts.remain : dur - tSec;
    if (state.loopFadeOut && (opts.remain !== undefined || dur >= 4) && remainSec < 1.0) {
      globalTextAlpha = Math.max(0, remainSec / 1.0);
    }
    if (opts.alphaMul !== undefined) globalTextAlpha *= opts.alphaMul;

    ctx.globalAlpha = globalTextAlpha;

    if (state.showGlassCard && lines.length > 0) {
      const boxPadX = 60 * resScale;
      const boxPadY = 52 * resScale;
      const topExtra = state.topKicker.trim() ? scaledBlockGap + 44 * resScale : 0;
      const botExtra = subText.trim() ? scaledBlockGap + 44 * resScale : 0;
      const boxX = leftEdgeX - boxPadX * 0.45;
      const boxY = anchorY - topExtra - boxPadY;
      const boxW = maxTextWidth + boxPadX * 0.9;
      const boxH = totalQuoteH + topExtra + botExtra + boxPadY * 1.55;

      ctx.fillStyle = theme.isLight ? 'rgba(255, 255, 255, 0.72)' : 'rgba(8, 12, 22, 0.48)';
      ctx.strokeStyle = theme.isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.13)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 34 * resScale);
      ctx.fill();
      ctx.stroke();
    }

    const cursorY = anchorY;
    if (state.topKicker.trim()) {
      ctx.font = getFontString(700, Math.round(24 * resScale));
      ctx.fillStyle = theme.accent;
      ctx.textAlign = state.textAlign;
      ctx.fillText(state.topKicker.trim().toUpperCase(), anchorX, cursorY - scaledBlockGap - 10 * resScale);
    }

    if (state.showDivider) {
      ctx.strokeStyle = theme.isLight ? 'rgba(0, 0, 0, 0.24)' : 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      const divY = cursorY - Math.max(12 * resScale, scaledBlockGap * 0.42);
      const divLen = 115 * resScale;
      if (state.textAlign === 'left') {
        ctx.moveTo(leftEdgeX, divY);
        ctx.lineTo(leftEdgeX + divLen, divY);
      } else if (state.textAlign === 'right') {
        ctx.moveTo(rightEdgeX - divLen, divY);
        ctx.lineTo(rightEdgeX, divY);
      } else {
        ctx.moveTo(centerEdgeX - divLen * 0.5, divY);
        ctx.lineTo(centerEdgeX + divLen * 0.5, divY);
      }
      ctx.stroke();
    }

    ctx.font = mainFont;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const spaceW = ctx.measureText(' ').width;
    const totalWords = tokens.length;
    let wordCounter = 0;

    lines.forEach((lineTokens, lineIdx) => {
      const lineY = cursorY + lineIdx * lineStep;

      let lineTotalW = 0;
      lineTokens.forEach((tok, idx) => {
        lineTotalW += ctx.measureText(tok.prefix + tok.core + tok.suffix).width;
        if (idx < lineTokens.length - 1) lineTotalW += spaceW;
      });

      let drawX = leftEdgeX;
      if (state.textAlign === 'center') {
        drawX = centerEdgeX - lineTotalW / 2;
      } else if (state.textAlign === 'right') {
        drawX = rightEdgeX - lineTotalW;
      }

      let lineAlpha = 1;
      let lineOffsetY = 0;
      let lineOffsetX = 0;
      let clipP = 1;

      if (state.textAnim === 'fadeLine') {
        const delay = lineIdx * 0.35;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.65));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetY = (1 - ease) * 20 * resScale;
      } else if (state.textAnim === 'blurFocus') {
        const delay = lineIdx * 0.32;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.75));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetX = (1 - ease) * 14 * resScale;
        lineOffsetY = (1 - ease) * 8 * resScale;
      } else if (state.textAnim === 'handwrite') {
        clipP = clamp01((tSec - lineIdx * 0.9) / 0.95);
      }

      const lineStartX = drawX;
      const clipPad = 12 * resScale;
      const clipW = (lineTotalW + clipPad * 2) * clipP;

      ctx.save();
      applyLetterSpacing(scaledTracking);

      if (state.textAnim === 'handwrite') {
        ctx.beginPath();
        ctx.rect(lineStartX - clipPad, lineY - 10 * resScale, clipW, lineStep + scaledFontSize * 0.4);
        ctx.clip();
      }

      lineTokens.forEach((tok, tokIdx) => {
        const currentWordIndex = wordCounter++;
        const fullWord = tok.prefix + tok.core + tok.suffix;
        const wordW = ctx.measureText(fullWord).width;

        let wordAlpha = 1;
        if (state.textAnim === 'spotlight') {
          const revealSpan = Math.min(dur * 0.62, totalWords * 0.24);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0.28;
        } else if (state.textAnim === 'typewriter') {
          const revealSpan = Math.min(dur * 0.65, totalWords * 0.22);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0;
        }

        ctx.globalAlpha = globalTextAlpha * lineAlpha * wordAlpha;

        let cursorX = drawX + lineOffsetX;
        if (tok.prefix) {
          ctx.fillStyle = theme.inkPrimary;
          ctx.fillText(tok.prefix, cursorX, lineY + lineOffsetY);
          cursorX += ctx.measureText(tok.prefix).width;
        }

        ctx.fillStyle = tok.isAccent ? theme.accent : theme.inkPrimary;
        const coreStartX = cursorX;
        ctx.fillText(tok.core, cursorX, lineY + lineOffsetY);
        const coreW = ctx.measureText(tok.core).width;
        cursorX += coreW;

        // V5.7: garis bawah bergelombang yang "digambar" di bawah kata aksen
        if (tok.isAccent && state.underlineAccent) {
          const ulDelay =
            state.textAnim === 'static'
              ? -1
              : storyP !== undefined
              ? dur * 0.345 + lineIdx * 0.3
              : state.textAnim === 'handwrite'
              ? lineIdx * 0.9 + 0.95
              : 0.9 + lineIdx * 0.3;
          const ulP = ulDelay < 0 ? 1 : clamp01((tCue - ulDelay) / 0.8);
          if (ulP > 0) {
            const uy = lineY + lineOffsetY + scaledFontSize * 1.06;
            const segs = 16;
            ctx.save();
            ctx.strokeStyle = theme.accent;
            ctx.lineWidth = Math.max(2, 3.2 * resScale);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            for (let k = 0; k <= segs; k++) {
              const tt = Math.min(k / segs, ulP);
              const ux = coreStartX + coreW * tt;
              const uyy = uy + Math.sin(tt * Math.PI * 3 + currentWordIndex) * 2.2 * resScale + (tt - 0.5) * 3 * resScale;
              if (k === 0) ctx.moveTo(ux, uyy);
              else ctx.lineTo(ux, uyy);
              if (tt >= ulP) break;
            }
            ctx.stroke();
            ctx.restore();
          }
        }

        if (tok.suffix) {
          ctx.fillStyle = theme.inkPrimary;
          ctx.fillText(tok.suffix, cursorX, lineY + lineOffsetY);
        }

        drawX += wordW + (tokIdx < lineTokens.length - 1 ? spaceW : 0);
      });

      ctx.restore();

      // ujung pensil yang menulis baris saat animasi "Ditulis Pensil"
      if (state.textAnim === 'handwrite' && clipP > 0 && clipP < 1) {
        ctx.save();
        ctx.globalAlpha = globalTextAlpha;
        drawSketchLinePencil(
          lineStartX - clipPad + clipW,
          lineY + scaledFontSize * 0.92,
          theme,
          0.95,
          resScale * 1.2
        );
        ctx.restore();
      }
    });

    if (subText.trim()) {
      const subY = cursorY + totalQuoteH + scaledBlockGap * 0.75;
      const subDelay = storyP !== undefined && state.textAnim !== 'static' ? dur * 0.66 : 0.55;
      const subAlpha =
        state.textAnim === 'static'
          ? 0.85
          : 0.85 * Math.min(1, Math.max(0, (tCue - subDelay) / 0.7));

      ctx.globalAlpha = globalTextAlpha * subAlpha;
      ctx.font = getFontString(500, Math.round(scaledFontSize * 0.56));
      ctx.fillStyle = theme.isLight ? '#3f3f46' : '#cbd5e1';
      ctx.textAlign = state.textAlign;
      ctx.fillText(subText.trim(), anchorX, subY);
    }

    ctx.restore();

    drawWatermark(w, h, theme);
  }

  function drawWatermark(w, h, theme) {
    const resScale = w / 1080;
    if (state.watermarkText.trim()) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.font = getFontString(600, Math.round(23 * resScale));
      ctx.fillStyle = theme.isLight ? '#27272a' : '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(state.watermarkText.trim(), w / 2, h - 125 * resScale);
      ctx.restore();
    }
  }

  // V6.0: lapisan teks dengan jeda dramatis. Sebelum jeda selesai hanya watermark yang tampil.
  function renderTextLayer(w, h, theme, tl, dur, opts) {
    if (tl < 0) {
      if (state.showText) drawWatermark(w, h, theme);
      return;
    }
    renderTypography(w, h, theme, tl, dur, opts);
  }

  // V6.0: pembuka video
  function drawSceneIntro(drawFn, w, h, theme, phase, tm, introEff) {
    if (state.introFx === 'wipe' && introEff > 0 && tm < introEff) {
      drawBaseGradient(w, h, theme, phase);
      const res = w / 1080;
      const p = easeIO(tm / introEff);
      const edgeX = -0.05 * w + p * 1.12 * w;
      const step = 18 * res;
      const nY = Math.ceil(h / step) + 1;
      const pts = [];
      for (let i = 0; i < nY; i++) {
        const y = Math.min(h, i * step);
        pts.push([edgeX + (hash2(i, 3, 17) - 0.5) * 14 * res + Math.sin(y * 0.012) * 10 * res, y]);
      }
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-20, -20);
      pts.forEach((pt) => ctx.lineTo(pt[0], pt[1]));
      ctx.lineTo(pts[nY - 1][0], h + 20);
      ctx.lineTo(-20, h + 20);
      ctx.closePath();
      ctx.clip();
      drawFn();
      ctx.restore();
      if (p > 0 && p < 1) {
        ctx.save();
        ctx.globalAlpha = 0.22 * (1 - p);
        ctx.strokeStyle = theme.inkPrimary;
        ctx.lineWidth = 2 * res;
        ctx.beginPath();
        pts.forEach((pt, i) => {
          if (i) ctx.lineTo(pt[0], pt[1]);
          else ctx.moveTo(pt[0], pt[1]);
        });
        ctx.stroke();
        ctx.restore();
      }
      return;
    }
    drawFn();
  }

  function drawIntroFade(w, h, theme, phase, tm, introEff) {
    if (state.introFx !== 'fade' || !(introEff > 0) || tm >= introEff) return;
    ctx.save();
    ctx.globalAlpha = 1 - easeIO(tm / introEff);
    drawBaseGradient(w, h, theme, phase);
    ctx.restore();
  }

  // =========================================================================
  // CORE SCENE RENDERER
  // =========================================================================
  function renderEngineScene(engine, w, h, theme, phase, normT, elapsedReal) {
    // V5.7/V5.8: efek gambar tangan. Sketsa arsir ikut bergetar sebagai satu kesatuan,
    // adegan garis bergetar per goresan. Latar tetap diam.
    const wob = Math.min(100, Math.max(0, Number(state.wobble) || 0)) / 100;
    wobbleAmt = wob;
    wobbleStep = Math.floor(elapsedReal * 8);
    const hatch = HATCH_ENGINES.has(engine);
    ctx.save();
    if (wob > 0 && hatch) {
      const rr = mulberry32(wobbleStep * 7919 + 13);
      const dx = (rr() - 0.5) * 2 * w * 0.003 * wob;
      const dy = (rr() - 0.5) * 2 * w * 0.003 * wob;
      const rot = (rr() - 0.5) * 2 * 0.0035 * wob;
      const skx = (rr() - 0.5) * 2 * 0.004 * wob;
      const scl = 1 + (rr() - 0.5) * 2 * 0.004 * wob;
      ctx.translate(w / 2 + dx, h / 2 + dy);
      ctx.rotate(rot);
      ctx.transform(scl, 0, skx, scl, 0, 0);
      ctx.translate(-w / 2, -h / 2);
    }
    if (wob > 0 && !hatch) installLineWobble(wob * w * 0.0042, wobbleStep);

    try {
    switch (engine) {
      case 'customImageScribble':
        renderCustomImageScribble(w, h, theme, phase, normT);
        break;
      case 'hollowScribble':
        renderHollowScribble(w, h, theme, phase, normT);
        break;
      case 'shatteredFacade':
        renderShatteredFacade(w, h, theme, phase, normT);
        break;
      case 'heavyBurden':
        renderHeavyBurden(w, h, theme, phase, normT);
        break;
      case 'dissolvingEcho':
        renderDissolvingEcho(w, h, theme, phase, normT);
        break;
      case 'pencilSketch':
        renderPencilSketch(w, h, theme, phase, normT);
        break;
      case 'kneelingSolitude':
        renderBuiltinTemplate('kneelingSolitude', w, h, theme, phase, normT);
        break;
      case 'skywardGaze':
        renderBuiltinTemplate('skywardGaze', w, h, theme, phase, normT);
        break;
      case 'wearyStride':
        renderBuiltinTemplate('wearyStride', w, h, theme, phase, normT);
        break;
      case 'ledgeContemplation':
        renderBuiltinTemplate('ledgeContemplation', w, h, theme, phase, normT);
        break;
      case 'kiteRunner':
        renderKiteRunner(w, h, theme, phase, normT);
        break;
      case 'rainWalk':
        renderRainWalk(w, h, theme, phase, normT);
        break;
      case 'parkBench':
        renderParkBench(w, h, theme, phase, normT);
        break;
      case 'trainWait':
        renderTrainWait(w, h, theme, phase, normT);
        break;
      case 'midnightDesk':
        renderMidnightDesk(w, h, theme, phase, normT);
        break;
      case 'nightWindow':
        renderNightWindow(w, h, theme, phase, normT);
        break;
      case 'eveningBike':
        renderEveningBike(w, h, theme, phase, normT);
        break;
      case 'climbStairs':
        renderClimbStairs(w, h, theme, phase, normT);
        break;
      case 'treeSwing':
        renderTreeSwing(w, h, theme, phase, normT);
        break;
      case 'pierFishing':
        renderPierFishing(w, h, theme, phase, normT);
        break;
      case 'cafeReader':
        renderCafeReader(w, h, theme, phase, normT);
        break;
      case 'morningPlants':
        renderMorningPlants(w, h, theme, phase, normT);
        break;
      case 'dogWalk':
        renderDogWalk(w, h, theme, phase, normT);
        break;
      case 'paperPlane':
        renderPaperPlane(w, h, theme, phase, normT);
        break;
      case 'canvasPainter':
        renderCanvasPainter(w, h, theme, phase, normT);
        break;
      case 'porchGuitar':
        renderPorchGuitar(w, h, theme, phase, normT);
        break;
      case 'morningJog':
        renderMorningJog(w, h, theme, phase, normT);
        break;
      case 'lakeRowing':
        renderLakeRowing(w, h, theme, phase, normT);
        break;
      case 'busStop':
        renderBusStop(w, h, theme, phase, normT);
        break;
      case 'fireworksGaze':
        renderFireworksGaze(w, h, theme, phase, normT);
        break;
      case 'candleMelt':
        renderCandleMelt(w, h, theme, phase, normT);
        break;
      case 'emptyChair':
        renderEmptyChair(w, h, theme, phase, normT);
        break;
      case 'openDoor':
        renderOpenDoor(w, h, theme, phase, normT);
        break;
      default:
        renderKiteRunner(w, h, theme, phase, normT);
        break;
    }
    } finally {
      removeLineWobble();
    }
    ctx.restore();
  }

  function drawOverlays(w, h, theme, normT) {
    drawWeather(w, h, theme, normT);

    const dimAlpha = (Number(state.overlayDim) / 100) * 0.85;
    if (dimAlpha > 0) {
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.22, w / 2, h / 2, h * 0.8);
      if (theme.isLight) {
        vig.addColorStop(0, 'rgba(255, 255, 255, 0)');
        vig.addColorStop(1, `rgba(160, 155, 145, ${dimAlpha * 0.55})`);
      } else {
        vig.addColorStop(0, `rgba(4, 6, 12, ${dimAlpha * 0.65})`);
        vig.addColorStop(1, `rgba(2, 4, 9, ${Math.min(0.92, dimAlpha * 1.25)})`);
      }
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    if (state.showGrain && grainPattern) {
      ctx.save();
      ctx.globalAlpha = theme.isLight ? 0.20 : 0.28;
      ctx.translate(Math.floor(Math.random() * 128), Math.floor(Math.random() * 128));
      ctx.fillStyle = grainPattern;
      ctx.fillRect(-128, -128, w + 256, h + 256);
      ctx.restore();
    }

  }

  // =========================================================================
  // V5.8: KUTIPAN BERUNTUN + TRANSISI
  // =========================================================================
  const TRANSITION_KINDS = ['tear', 'erase', 'ink', 'fade'];

  function buildSlides() {
    const slides = [{ engine: state.engine, quote: state.mainQuote, sub: state.subQuote, own: false }];
    if (!state.multiQuote) return slides;
    normalizeExtraQuotes(state.extraQuotes)
      .filter((q) => q.text.trim())
      .forEach((q) => {
        const valid =
          q.engine !== 'same' &&
          ENGINES.some((e) => e.id === q.engine) &&
          !(q.engine === 'customImageScribble' && !customScribbleData);
        const engine = valid ? q.engine : state.engine;
        slides.push({ engine, quote: q.text, sub: q.sub, own: valid && engine !== state.engine });
      });
    return slides;
  }

  function drawTransitionLayers(kind, p, w, h, theme, seed, drawOld, drawNew, isText) {
    const e = easeIO(p);
    const res = w / 1080;
    const clipDraw = (build, fn, a) => {
      ctx.save();
      ctx.beginPath();
      build();
      ctx.clip();
      fn(a);
      ctx.restore();
    };

    if (kind === 'fade') {
      if (!isText) {
        if (e < 0.5) drawOld(1);
        else drawNew(1);
        ctx.save();
        ctx.globalAlpha = e < 0.5 ? e * 2 : (1 - e) * 2;
        ctx.fillStyle = theme.bgTop;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      } else if (e < 0.5) {
        drawOld(1 - e * 2);
      } else {
        drawNew(e * 2 - 1);
      }
      return;
    }

    if (kind === 'ink') {
      const diag = Math.hypot(w, h);
      const blobs = [];
      for (let i = 0; i < 4; i++) {
        blobs.push({
          x: w * (0.2 + hash2(seed, i, 3) * 0.6),
          y: h * (0.22 + hash2(seed, i, 4) * 0.56),
          r: e * diag * 1.1 * (0.9 + hash2(seed, i, 5) * 0.2),
          k: i
        });
      }
      const blobPath = () => {
        blobs.forEach((b) => {
          if (b.r < 1) return;
          for (let a = 0; a <= 48; a++) {
            const ang = (a / 48) * Math.PI * 2;
            const rr = b.r * (1 + 0.07 * Math.sin(ang * 5 + b.k * 2 + seed) + 0.04 * Math.sin(ang * 9 + b.k));
            const px = b.x + Math.cos(ang) * rr;
            const py = b.y + Math.sin(ang) * rr;
            if (a === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
        });
      };
      if (!isText) {
        drawOld(1);
        clipDraw(blobPath, drawNew, 1);
      } else {
        drawOld(1 - Math.min(1, e * 3));
        clipDraw(blobPath, drawNew, 1);
        ctx.save();
        ctx.globalAlpha = 0.16 * (1 - e * 0.7);
        ctx.strokeStyle = theme.inkPrimary;
        ctx.lineWidth = 2.5 * res;
        ctx.beginPath();
        blobPath();
        ctx.stroke();
        ctx.restore();
      }
      return;
    }

    if (kind === 'erase') {
      const xe = -0.06 * w + e * 1.16 * w;
      const stepY = 16 * res;
      const nY = Math.ceil(h / stepY) + 1;
      const edge = [];
      for (let i = 0; i < nY; i++) {
        const y = Math.min(h, i * stepY);
        edge.push([xe + Math.sin(y * 0.02 / Math.max(res, 0.4)) * 9 * res + (hash2(i, seed, 9) - 0.5) * 12 * res, y]);
      }
      const side = (xFar) => () => {
        ctx.moveTo(xFar, -20);
        ctx.lineTo(edge[0][0], -20);
        edge.forEach((pt) => ctx.lineTo(pt[0], pt[1]));
        ctx.lineTo(edge[nY - 1][0], h + 20);
        ctx.lineTo(xFar, h + 20);
        ctx.closePath();
      };
      clipDraw(side(w + 20), drawOld, 1);
      clipDraw(side(-20), drawNew, 1);
      if (isText && p > 0 && p < 1) {
        const yE = h * (0.5 + 0.38 * Math.sin(p * Math.PI * 4.5));
        ctx.save();
        ctx.translate(xe + 22 * res, yE);
        ctx.rotate(-0.22);
        ctx.lineWidth = 3 * res;
        ctx.strokeStyle = 'rgba(60, 40, 50, 0.55)';
        ctx.fillStyle = '#f4b6c0';
        ctx.beginPath();
        ctx.roundRect(-34 * res, -56 * res, 68 * res, 112 * res, 12 * res);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4f6fa3';
        ctx.beginPath();
        ctx.roundRect(-34 * res, 10 * res, 68 * res, 46 * res, 12 * res);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      return;
    }

    // 'tear' = kertas disobek dari atas ke bawah
    const step = 14 * res;
    const nPts = Math.ceil(w / step) + 1;
    const base = -0.12 * h + e * 1.24 * h;
    const edge = [];
    for (let i = 0; i < nPts; i++) {
      const x = Math.min(w, i * step);
      edge.push([x, base + (x / w - 0.5) * h * 0.06 + (hash2(i, seed, 5) - 0.5) * 26 * res]);
    }
    const region = (yFar) => () => {
      ctx.moveTo(-20, yFar);
      ctx.lineTo(w + 20, yFar);
      ctx.lineTo(w + 20, edge[nPts - 1][1]);
      for (let i = nPts - 1; i >= 0; i--) ctx.lineTo(edge[i][0], edge[i][1]);
      ctx.lineTo(-20, edge[0][1]);
      ctx.closePath();
    };
    clipDraw(region(h + 20), drawOld, 1);
    clipDraw(region(-20), drawNew, 1);
    if (isText && p > 0 && p < 1) {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.lineWidth = 8 * res;
      ctx.beginPath();
      edge.forEach((pt, i) => {
        if (i) ctx.lineTo(pt[0], pt[1] + 5 * res);
        else ctx.moveTo(pt[0], pt[1] + 5 * res);
      });
      ctx.stroke();
      ctx.strokeStyle = theme.isLight ? '#fffdf8' : '#e8e4da';
      ctx.globalAlpha = 0.96;
      ctx.lineWidth = 7 * res;
      ctx.beginPath();
      edge.forEach((pt, i) => {
        if (i) ctx.lineTo(pt[0], pt[1]);
        else ctx.moveTo(pt[0], pt[1]);
      });
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawSceneAtTime(elapsedReal, dur) {
    const w = canvas.width;
    const h = canvas.height;
    const rawElapsed = elapsedReal * Number(state.motionSpeed || 1);
    const tSec = isRecording ? elapsedReal : elapsedReal % dur;
    const normT = isRecording
      ? Math.min(0.9999, elapsedReal / dur)
      : (rawElapsed % dur) / dur;
    const phase = ((rawElapsed % dur) / dur) * Math.PI * 2;

    const theme = getActiveTheme();
    const slides = buildSlides();
    const N = slides.length;

    const tmS = normT * dur;
    const rawIntro = state.introFx === 'none' ? 0 : Number(state.introDur) || 0;
    const delayRaw = Math.max(0, Number(state.textDelay) || 0);

    if (N === 1) {
      const introEff = Math.min(rawIntro, dur * 0.3);
      drawSceneIntro(
        () => renderEngineScene(state.engine, w, h, theme, phase, normT, elapsedReal),
        w, h, theme, phase, tmS, introEff
      );
      drawOverlays(w, h, theme, normT);
      drawIntroFade(w, h, theme, phase, tmS, introEff);
      const d = Math.min(delayRaw, dur * 0.35);
      renderTextLayer(w, h, theme, tSec - d, dur, {
        storyP: storyOn(state.engine) ? normT : undefined,
        remain: dur - tSec
      });
      return;
    }

    // beberapa kutipan: waktu mengikuti normT agar sinkron dengan gerak adegan
    const tm = normT * dur;
    const slideDur = dur / N;
    const td = Math.min(1.1, slideDur * 0.28);
    const startOf = (k) => (k === 0 ? 0 : k * slideDur - td);
    const endOf = (k) => (k === N - 1 ? dur : (k + 1) * slideDur);

    const sceneLayer = (k) => () => {
      const sl = slides[k];
      let sn = normT;
      let sp = phase;
      if (sl.own) {
        sn = Math.min(0.9999, clamp01((tm - startOf(k)) / (endOf(k) - startOf(k))));
        sp = sn * Math.PI * 2;
      }
      renderEngineScene(sl.engine, w, h, theme, sp, sn, elapsedReal);
    };
    const textLayer = (k) => (alphaMul) => {
      const sl = slides[k];
      const localDur = endOf(k) - startOf(k);
      const dK = Math.min(delayRaw, localDur * 0.35);
      renderTextLayer(w, h, theme, tm - startOf(k) - dK, localDur, {
        quote: sl.quote,
        sub: sl.sub,
        alphaMul: alphaMul === undefined ? 1 : alphaMul,
        remain: k === N - 1 ? dur - tm : Infinity
      });
    };

    let ti = -1;
    let tp = 0;
    for (let i = 0; i < N - 1; i++) {
      const b = (i + 1) * slideDur;
      if (tm >= b - td && tm < b) {
        ti = i;
        tp = (tm - (b - td)) / td;
        break;
      }
    }
    const cur = Math.min(N - 1, Math.floor(tm / slideDur));
    const kind = TRANSITION_KINDS.includes(state.quoteTransition) ? state.quoteTransition : 'tear';

    const introEffM = Math.min(rawIntro, slideDur * 0.5);
    if (ti < 0) {
      if (cur === 0 && tm < introEffM) {
        drawSceneIntro(sceneLayer(0), w, h, theme, phase, tm, introEffM);
        drawOverlays(w, h, theme, normT);
        drawIntroFade(w, h, theme, phase, tm, introEffM);
      } else {
        sceneLayer(cur)();
        drawOverlays(w, h, theme, normT);
      }
      textLayer(cur)(1);
    } else {
      drawTransitionLayers(kind, tp, w, h, theme, ti + 1, sceneLayer(ti), sceneLayer(ti + 1), false);
      drawOverlays(w, h, theme, normT);
      drawTransitionLayers(kind, tp, w, h, theme, ti + 1, textLayer(ti), textLayer(ti + 1), true);
    }
  }

  function renderFrame(now) {
    if (!isRecording) {
      refreshLiveAudioMode();
      const dur = normalizeDuration(state.loopDuration);
      const elapsedReal = (now - loopStartTime) / 1000;
      drawSceneAtTime(elapsedReal, dur);
    }
    requestAnimationFrame(renderFrame);
  }

  // RENDER AUDIO AMBIENT OFFLINE
  async function renderOfflineAmbientAudio(durSec) {
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx || !state.enableAudio) return null;

    const sampleRate = 44100;
    const totalSamples = Math.ceil(durSec * sampleRate);
    const offlineCtx = new OfflineCtx(2, totalSamples, sampleRate);

    const outGain = offlineCtx.createGain();
    outGain.gain.value = (state.audioVolume / 100) * 0.45;
    outGain.connect(offlineCtx.destination);

    buildAmbientBed(offlineCtx, outGain, resolveAudioMode());

    return await offlineCtx.startRendering();
  }

  async function getSupportedH264Config(width, height, fps) {
    const candidates = [
      'avc1.420028',
      'avc1.4d0028',
      'avc1.42001f',
      'avc1.4d001f',
      'avc1.42002a',
      'avc1.64002a'
    ];
    for (const codec of candidates) {
      for (const accel of ['no-preference', 'prefer-software', 'prefer-hardware']) {
        const cfg = {
          codec,
          width,
          height,
          bitrate: Math.max(2_500_000, Math.round(width * height * fps * 0.1)),
          framerate: fps,
          bitrateMode: 'variable',
          hardwareAcceleration: accel
        };
        try {
          const res = await VideoEncoder.isConfigSupported(cfg);
          if (res.supported) return cfg;
        } catch {
          // coba kandidat berikutnya
        }
      }
    }
    return null;
  }

  function exportCoverPng() {
    updateCanvasDimensions(true);
    const dur = normalizeDuration(state.loopDuration);
    drawSceneAtTime(Math.min(dur * 0.65, dur - 1.2), dur);
    const link = document.createElement('a');
    link.download = `riz-studio-${APP_VERSION.toLowerCase()}-${state.engine}-${exportLabel()}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    updateCanvasDimensions(false);
  }

  // V6.1: ekspor yang ramah HP
  let lastExport = null;
  let wakeLockSentinel = null;

  function exportLabel() {
    return state.exportRes === '720' ? '720p' : '1080p';
  }

  function triggerDownload(blob, name) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 8000);
  }

  function hideExportDone() {
    const el = document.getElementById('exportDone');
    if (el) el.classList.add('hidden');
  }

  function showExportDone(blob, name) {
    lastExport = { blob, name };
    const el = document.getElementById('exportDone');
    if (!el) return;
    const mb = (blob.size / (1024 * 1024)).toFixed(1);
    setVal('exportDoneInfo', 'textContent', `Video siap (${mb} MB, ${name.split('.').pop().toUpperCase()}). Jika tidak terunduh otomatis, simpan lewat tombol di bawah.`);
    let canShare = false;
    try {
      const f = new File([blob], name, { type: blob.type });
      canShare = Boolean(navigator.canShare && navigator.canShare({ files: [f] }));
    } catch (e) {
      canShare = false;
    }
    const sb = document.getElementById('btnShareVideo');
    if (sb) sb.classList.toggle('hidden', !canShare);
    el.classList.remove('hidden');
  }

  async function shareLastExport() {
    if (!lastExport) return;
    try {
      const file = new File([lastExport.blob], lastExport.name, { type: lastExport.blob.type });
      await navigator.share({ files: [file], title: 'Riz Studio' });
    } catch (e) {
      /* dibatalkan pengguna */
    }
  }

  async function acquireWakeLock() {
    try {
      if (navigator.wakeLock && navigator.wakeLock.request) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
      }
    } catch (e) {
      wakeLockSentinel = null;
    }
  }

  function releaseWakeLock() {
    try {
      if (wakeLockSentinel) wakeLockSentinel.release();
    } catch (e) {
      /* abaikan */
    }
    wakeLockSentinel = null;
  }

  // Cadangan untuk browser tanpa WebCodecs: rekam kanvas secara real-time
  async function recordWithMediaRecorder(dur) {
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      throw new Error('Browser ini belum bisa merekam video. Coba Chrome atau Safari versi terbaru.');
    }
    const mimes = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
    const mime = mimes.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    const stream = canvas.captureStream(30);
    let actx = null;
    let src = null;
    try {
      const audioBuffer = await renderOfflineAmbientAudio(dur);
      if (audioBuffer) {
        const AC = window.AudioContext || window.webkitAudioContext;
        actx = new AC();
        const dest = actx.createMediaStreamDestination();
        src = actx.createBufferSource();
        src.buffer = audioBuffer;
        src.connect(dest);
        dest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
      }
    } catch (e) {
      actx = null;
      src = null;
    }
    const rec = new MediaRecorder(stream, {
      ...(mime ? { mimeType: mime } : {}),
      videoBitsPerSecond: state.exportRes === '720' ? 3_000_000 : 5_000_000
    });
    const chunks = [];
    rec.ondataavailable = (e) => {
      if (e.data && e.data.size) chunks.push(e.data);
    };
    const stopped = new Promise((res) => {
      rec.onstop = res;
    });
    rec.start(250);
    if (src) {
      try {
        await actx.resume();
        src.start();
      } catch (e) {
        /* lanjut tanpa suara */
      }
    }
    const t0 = performance.now();
    await new Promise((resolve) => {
      const step = () => {
        const el = (performance.now() - t0) / 1000;
        drawSceneAtTime(Math.min(el, dur - 0.001), dur);
        const pct = Math.min(100, Math.round((el / dur) * 100));
        if (recordProgress) recordProgress.style.width = `${pct}%`;
        if (recordLabel) recordLabel.textContent = `Merekam real-time ${Math.min(dur, Math.floor(el))}/${dur}s... jangan pindah aplikasi`;
        if (el >= dur) resolve();
        else requestAnimationFrame(step);
      };
      step();
    });
    rec.stop();
    await stopped;
    stream.getTracks().forEach((t) => t.stop());
    if (actx) actx.close().catch(() => {});
    const type = rec.mimeType || mime || 'video/webm';
    return { blob: new Blob(chunks, { type }), ext: type.includes('mp4') ? 'mp4' : 'webm' };
  }

  async function recordAndDownloadVideo() {
    if (isRecording) return;

    const dur = normalizeDuration(state.loopDuration);
    const btnRecord = document.getElementById('btnRecordVideo');
    if (btnRecord) btnRecord.disabled = true;
    isRecording = true;
    hideExportDone();
    acquireWakeLock();
    if (recordStatus) recordStatus.classList.remove('hidden');
    if (recordProgress) recordProgress.style.width = '0%';
    if (recordLabel) recordLabel.textContent = `Menyiapkan MP4 ${exportLabel()} (${dur} detik)... jangan pindah aplikasi`;

    updateCanvasDimensions(true);
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (e) {
        /* lanjut dengan font bawaan */
      }
    }
    const width = canvas.width % 2 === 0 ? canvas.width : canvas.width - 1;
    const height = canvas.height % 2 === 0 ? canvas.height : canvas.height - 1;

    try {
      if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') {
        const fb = await recordWithMediaRecorder(dur);
        const fbName = `riz-studio-${APP_VERSION.toLowerCase()}-${state.engine}-${exportLabel()}-${dur}s.${fb.ext}`;
        triggerDownload(fb.blob, fbName);
        showExportDone(fb.blob, fbName);
        return;
      }

      if (!window.Mp4Muxer) {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js';
        document.head.appendChild(s);
        await new Promise((res, rej) => {
          s.onload = res;
          s.onerror = () => rej(new Error('Gagal memuat library mp4-muxer dari CDN.'));
        });
      }

      const FPS = 30;
      const totalFrames = dur * FPS;
      const frameDurationUs = Math.round(1_000_000 / FPS);
      const videoConfig = await getSupportedH264Config(width, height, FPS);

      if (!videoConfig) {
        throw new Error(`Encoder H.264 tidak mendukung ukuran ${width}x${height}.`);
      }

      const audioBuffer = await renderOfflineAmbientAudio(dur);
      const hasAudio = Boolean(audioBuffer && typeof AudioEncoder !== 'undefined');

      const muxer = new window.Mp4Muxer.Muxer({
        target: new window.Mp4Muxer.ArrayBufferTarget(),
        video: {
          codec: 'avc',
          width,
          height
        },
        audio: hasAudio
          ? {
              codec: 'aac',
              numberOfChannels: audioBuffer.numberOfChannels,
              sampleRate: audioBuffer.sampleRate
            }
          : undefined,
        fastStart: 'in-memory',
        firstTimestampBehavior: 'offset'
      });

      const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => console.error('VideoEncoder error:', e)
      });
      videoEncoder.configure(videoConfig);

      if (hasAudio) {
        const audioEncoder = new AudioEncoder({
          output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
          error: (e) => console.error('AudioEncoder error:', e)
        });

        audioEncoder.configure({
          codec: 'mp4a.40.2',
          numberOfChannels: audioBuffer.numberOfChannels,
          sampleRate: audioBuffer.sampleRate,
          bitrate: 128_000
        });

        const sr = audioBuffer.sampleRate;
        const chCount = audioBuffer.numberOfChannels;
        const totalSamples = audioBuffer.length;

        for (let offset = 0; offset < totalSamples; offset += sr) {
          const count = Math.min(sr, totalSamples - offset);
          const planar = new Float32Array(count * chCount);
          for (let ch = 0; ch < chCount; ch++) {
            planar.set(audioBuffer.getChannelData(ch).subarray(offset, offset + count), ch * count);
          }
          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: count,
            numberOfChannels: chCount,
            timestamp: Math.round((offset / sr) * 1_000_000),
            data: planar
          });
          audioEncoder.encode(audioData);
          audioData.close();
        }
        await audioEncoder.flush();
        audioEncoder.close();
      }

      for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
        const exactSec = frameIdx / FPS;
        const timestampUs = frameIdx * frameDurationUs;

        drawSceneAtTime(exactSec, dur);

        const frame = new VideoFrame(canvas, {
          timestamp: timestampUs,
          duration: frameDurationUs
        });

        videoEncoder.encode(frame, { keyFrame: frameIdx % FPS === 0 });
        frame.close();

        if (videoEncoder.encodeQueueSize > 8) {
          await videoEncoder.flush();
        }

        if (frameIdx % 5 === 0 || frameIdx === totalFrames - 1) {
          const pct = Math.min(100, Math.round(((frameIdx + 1) / totalFrames) * 100));
          if (recordProgress) recordProgress.style.width = `${pct}%`;
          if (recordLabel) {
            recordLabel.textContent = `Merender MP4 (${frameIdx + 1}/${totalFrames} frame = ${dur}s)... ${pct}%`;
          }
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      await videoEncoder.flush();
      videoEncoder.close();
      muxer.finalize();

      const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
      const outName = `riz-studio-${APP_VERSION.toLowerCase()}-${state.engine}-${exportLabel()}-${dur}s.mp4`;
      triggerDownload(blob, outName);
      showExportDone(blob, outName);
    } catch (err) {
      alert(`Gagal membuat MP4: ${err.message}`);
      console.error(err);
    } finally {
      isRecording = false;
      releaseWakeLock();
      if (btnRecord) btnRecord.disabled = false;
      if (recordStatus) recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      replayAnimation();
    }
  }

  // BOOTSTRAP APP
  function bootstrap() {
    if (document.fonts && document.fonts.load) {
      ['700 32px "Caveat"', '700 32px "Plus Jakarta Sans"', '500 24px "JetBrains Mono"'].forEach((f) => {
        document.fonts.load(f).catch(() => {});
      });
    }
    initDurationDropdown();
    renderEngineCards();
    renderThemeChips();
    renderPresets();
    initTopicGenerator();
    syncInputsFromState();
    updateCanvasDimensions(false);
    updateMetaBadge();
    bindEvents();
    requestAnimationFrame(renderFrame);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();