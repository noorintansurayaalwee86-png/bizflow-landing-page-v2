export type WhatsAppMessageKey = 'general' | 'basic' | 'ultimate';

export interface ScreenshotItem {
  src: string;
  alt: string;
  ariaLabel: string;
  centered?: boolean;
  badge?: string;
}

export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  screenshot: ScreenshotItem;
}

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
}

export type ComparisonRow =
  | {
      type: 'group';
      label: string;
    }
  | {
      type: 'feature';
      feature: string;
      basic: string | null;
      ultimate: string;
    }
  | {
      type: 'price';
      feature: string;
      basicLaunch: string;
      basicOriginal: string;
      ultimateLaunch: string;
      ultimateOriginal: string;
    };

export interface SuitabilityItem {
  title: string;
  detail?: string;
}

export interface SuitabilityPackage {
  id: 'basic' | 'ultimate';
  isUltimate?: boolean;
  tag: string;
  heading: string;
  description: string;
  items: SuitabilityItem[];
  ctaLabel: string;
  waKey: WhatsAppMessageKey;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: 'basic' | 'ultimate';
  featured?: boolean;
  launchBadge: string;
  brandTag: string;
  name: string;
  originalPrice: string;
  launchPrice: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  waKey: WhatsAppMessageKey;
}

export interface DemoVideoItem {
  id: 'basic' | 'ultimate';
  isUltimate?: boolean;
  badge: string;
  title: string;
  description: string;
  embedUrl?: string;
  videoUrl: string;
  posterSrc: string;
  placeholderLabel: string;
  placeholderNote: string;
}

/* ===== TETAPAN — kemas kini di sini sahaja ===== */
export const SITE_CONFIG = {
  waNumber: '601174774338', // GANTI jika perlu (format antarabangsa, tanpa + atau ruang)
  messages: {
    general: 'Hai Pretty Sheets, saya berminat dengan Business Tracker. Boleh bantu saya?',
    basic: 'Hai Pretty Sheets, saya berminat nak beli Business Tracker Basic.',
    ultimate: 'Hai Pretty Sheets, saya berminat nak beli Business Tracker Ultimate.',
  } as Record<WhatsAppMessageKey, string>,
  prices: {
    basic: {
      launch: 'RM49',
      original: 'RM69',
    },
    ultimate: {
      launch: 'RM99',
      original: 'RM149',
    },
  },
} as const;

export function getWhatsAppUrl(key: WhatsAppMessageKey): string {
  const message = SITE_CONFIG.messages[key] || SITE_CONFIG.messages.general;
  return `https://wa.me/${SITE_CONFIG.waNumber}?text=${encodeURIComponent(message)}`;
}

/* ===== 1. HERO ===== */
export const HERO_CONTENT = {
  wordmark: 'BizFlow',
  wordmarkDot: '.',
  brandSubline: 'by Pretty Sheets',
  topBarDemoCta: 'Tonton Demo',
  topBarCta: 'Tanya di WhatsApp',
  eyebrow: 'BIZFLOW',
  headlineStart: 'Jualan masuk, tapi',
  headlineAccent: 'untung entah ke mana?',
  supportingLine: 'Guna BizFlow.',
  lead: 'Urus jualan, stok, order, bayaran dan kewangan bisnes dalam satu sistem yang lebih tersusun.',
  primaryCta: 'Terokai BizFlow',
  secondaryCta: 'Lihat Perbandingan Basic & Ultimate',
  badges: [
    'Versi Basic & Ultimate',
    `Harga launch dari ${SITE_CONFIG.prices.basic.launch}`,
    'Order terus di WhatsApp',
  ],
  devices: {
    laptop: {
      src: '/assets/aistudio/laptop_fd826d1f.png',
      alt: 'Business Dashboard Pretty Sheets Business Tracker tema Nude pada paparan laptop',
      ariaLabel: 'Besarkan: Business Dashboard Pretty Sheets Business Tracker tema Nude (Laptop)',
    } satisfies ScreenshotItem,
    ipad: {
      src: '/assets/aistudio/ipad_806270b9.PNG',
      alt: 'Barcode POS Terminal Pretty Sheets Business Tracker tema Candy Pop pada paparan iPad',
      ariaLabel: 'Besarkan: Barcode POS Terminal Pretty Sheets Business Tracker tema Candy Pop (iPad)',
    } satisfies ScreenshotItem,
    iphone: {
      src: '/assets/aistudio/Iphone_50630d14.PNG',
      alt: 'Untung & Rugi Pretty Sheets Business Tracker tema Dark pada paparan iPhone',
      ariaLabel: 'Besarkan: Untung & Rugi Pretty Sheets Business Tracker tema Dark (iPhone)',
    } satisfies ScreenshotItem,
  },
};

/* ===== 2. MASALAH ===== */
export const PROBLEMS_CONTENT = {
  eyebrow: 'Masalah biasa peniaga kecil',
  heading: 'Macam cerita bisnes anda je?',
  lead: 'Ramai peniaga kecil bukan tak rajin — cuma rekod bisnes bersepah, jadi susah nak tahu mana untung, mana bocor.',
  items: [
    {
      number: '01',
      title: 'Rekod jualan merata-rata',
      description:
        'Sikit dalam buku nota, sikit dalam chat WhatsApp, sikit lagi dalam kepala. Bila nak semak balik, jenuh mencari.',
    },
    {
      number: '02',
      title: 'Tak pasti untung sebenar',
      description:
        'Duit masuk nampak laju, tapi lepas tolak modal, kos dan belanja harian, berapa sebenarnya yang tinggal?',
    },
    {
      number: '03',
      title: 'Stok habis pun tak perasan',
      description:
        'Bila pelanggan baru nak order, masa tulah baru sedar stok dah kering. Rugi terlepas sale.',
    },
    {
      number: '04',
      title: 'Order mula bercampur aduk',
      description:
        'Siapa dah order, siapa dah bayar, barang mana dah pos? Bila order makin banyak, senang sangat terlepas pandang.',
    },
    {
      number: '05',
      title: 'Bayaran tertunggak susah nak jejak',
      description:
        'Ada pelanggan janji nak bayar kemudian, lepas tu senyap. Kalau tak rekod elok-elok, memang terlupa nak follow up.',
    },
    {
      number: '06',
      title: 'Hujung bulan masih blur',
      description:
        'Nak rancang restok atau buat keputusan bisnes, tapi tak ada angka yang jelas. Akhirnya semua main agak-agak.',
    },
  ] satisfies ProblemItem[],
};

/* ===== 3. PENYELESAIAN ===== */
export const SOLUTION_CONTENT = {
  eyebrow: 'Penyelesaiannya',
  heading: 'Satu sistem kemas untuk semua rekod bisnes anda',
  lead: 'Pretty Sheets Business Tracker himpunkan produk, stok, order dan bayaran di satu tempat — supaya anda boleh pantau keadaan bisnes bila-bila masa tanpa pening kepala.',
  checks: [
    'Semua rekod penting tersusun di satu tempat, tak lagi bersepah',
    'Dashboard terus tunjuk jualan, order, untung dan prestasi bisnes anda',
    'Direka khas untuk peniaga kecil yang nak bisnes lebih teratur dan tenang',
  ],
  screenshot: {
    src: '/images/b-sales.webp',
    alt: 'Paparan Sales & Orders dengan senarai order, status bayaran dan baki',
    ariaLabel: 'Besarkan: Paparan Sales & Orders dengan senarai order, status bayaran dan baki',
  } satisfies ScreenshotItem,
};

/* ===== 4. CIRI-CIRI ===== */
export const FEATURES_CONTENT = {
  basic: {
    eyebrow: 'Ciri teras · Basic & Ultimate',
    heading: 'Semua yang anda perlukan untuk urus bisnes harian',
    lead: 'Semua modul di bawah ada dalam Basic dan Ultimate (versi Ultimate lebih lengkap dan mendalam). Paparan di bawah ialah contoh versi Basic — klik gambar untuk besarkan.',
    cards: [
      {
        id: 'b-dashboard',
        title: 'Dashboard',
        description:
          'Tengok terus jumlah jualan, order, untung bersih dan prestasi bisnes anda dalam satu skrin.',
        screenshot: {
          src: '/images/b-dashboard.webp',
          alt: 'Paparan Dashboard Basic',
          ariaLabel: 'Besarkan: Paparan Dashboard Basic',
        },
      },
      {
        id: 'b-customer',
        title: 'Pengurusan Pelanggan (CRM)',
        description:
          'Simpan info pelanggan dan sejarah belian mereka — senang nak rujuk balik atau layan repeat customer.',
        screenshot: {
          src: '/images/b-customer.webp',
          alt: 'Paparan maklumat pelanggan dalam CRM',
          ariaLabel: 'Besarkan: Paparan maklumat pelanggan dalam CRM',
          centered: true,
        },
      },
      {
        id: 'b-sales',
        title: 'POS & Pengurusan Jualan',
        description: 'Rekod jualan, transaksi dan resit dengan cepat, tak perlu tulis tangan satu-satu.',
        screenshot: {
          src: '/images/b-sales.webp',
          alt: 'Paparan Sales & Orders',
          ariaLabel: 'Besarkan: Paparan Sales & Orders',
        },
      },
      {
        id: 'b-products',
        title: 'Pengurusan Produk',
        description: 'Susun senarai produk, harga jual, kos dan kategori di satu tempat yang teratur.',
        screenshot: {
          src: '/images/b-products.webp',
          alt: 'Paparan Products & Services',
          ariaLabel: 'Besarkan: Paparan Products & Services',
        },
      },
      {
        id: 'b-shipping',
        title: 'Pengurusan Pesanan',
        description:
          'Rekod setiap order, semak status dan urus penghantaran tanpa perlu scroll balik chat lama.',
        screenshot: {
          src: '/images/b-shipping.webp',
          alt: 'Paparan Shipping & Delivery',
          ariaLabel: 'Besarkan: Paparan Shipping & Delivery',
        },
      },
      {
        id: 'b-inventory',
        title: 'Inventori & Stok',
        description:
          'Pantau stok masuk dan keluar dengan jelas, siap amaran bila stok dah mula rendah.',
        screenshot: {
          src: '/images/b-inventory.webp',
          alt: 'Paparan Inventory & Stock',
          ariaLabel: 'Besarkan: Paparan Inventory & Stock',
        },
      },
      {
        id: 'b-resit',
        title: 'Invois & Resit',
        description: 'Hasilkan invois dan resit A4 PDF yang kemas untuk terus dihantar kepada pelanggan.',
        screenshot: {
          src: '/images/b-resit.webp',
          alt: 'Paparan Documents & Invoices',
          ariaLabel: 'Besarkan: Paparan Documents & Invoices',
        },
      },
      {
        id: 'b-theme',
        title: 'Theme & Customisation',
        description:
          'Pilih daripada 4 preset themes yang cantik supaya paparan sistem selesa ikut citarasa anda.',
        screenshot: {
          src: '/images/b-theme.webp',
          alt: 'Paparan tetapan tema Basic',
          ariaLabel: 'Besarkan: Paparan tetapan tema Basic',
        },
      },
    ] satisfies FeatureCardItem[],
    callout: {
      heading: 'Bisnes makin laju & perlukan lebih?',
      description:
        'Versi Ultimate datang dengan fungsi tambahan khas untuk bantu operasi yang lebih sibuk.',
      ctaLabel: 'Tengok Kelebihan Ultimate',
      href: '#ultimate',
    },
    moreTitle: 'Juga tersedia dalam Basic',
    moreItems: [
      'Pengurusan Pembayaran',
      'Untung & Rugi (P&L)',
      'Perbelanjaan (Expenses)',
      'Pendapatan Lain',
      'Tugasan, tarikh penting & peringatan',
      'Backup & Restore',
      'Quick Start Guide',
    ],
  },
  ultimate: {
    eyebrow: 'Eksklusif untuk Ultimate',
    heading: 'Fungsi tambahan untuk bisnes yang makin berkembang',
    lead: 'Selain semua modul teras di atas, ini fungsi ekstra yang cuma ada dalam Ultimate. Paparan di bawah ialah daripada versi Ultimate — klik gambar untuk lihat lebih jelas.',
    cards: [
      {
        id: 'u-pos',
        title: 'Barcode Tools & Scanning',
        description:
          'POS lebih pantas dengan barcode scanning. Buat dan imbas barcode untuk jualan serta stok masuk/keluar, siap boleh cetak label.',
        screenshot: {
          src: '/images/u-pos.webp',
          alt: 'Paparan Barcode POS Terminal Ultimate',
          ariaLabel: 'Besarkan: Paparan Barcode POS Terminal Ultimate',
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-shipping',
        title: 'Shipping & Scanner',
        description:
          'Urus pos parcel lebih laju — jejak nombor tracking guna barcode dan scan secara bulk atau satu-satu.',
        screenshot: {
          src: '/images/u-shipping.webp',
          alt: 'Paparan Shipping & Label Scanner',
          ariaLabel: 'Besarkan: Paparan Shipping & Label Scanner',
          centered: true,
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-purchase',
        title: 'Purchase Planning',
        description:
          'Rancang belian stok ikut bajet, sediakan purchase draft dulu dan terus rekod stock-in bila barang sampai.',
        screenshot: {
          src: '/images/u-purchase.webp',
          alt: 'Paparan Purchase Planning & Budget Calculator',
          ariaLabel: 'Besarkan: Paparan Purchase Planning & Budget Calculator',
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-raw',
        title: 'Raw Material Management',
        description: 'Rekod semua bahan mentah dan pantau baki stok penggunaan di satu tempat.',
        screenshot: {
          src: '/images/u-raw.webp',
          alt: 'Paparan senarai Raw Materials',
          ariaLabel: 'Besarkan: Paparan senarai Raw Materials',
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-recipe',
        title: 'Recipe Management & Costing',
        description:
          'Masukkan resipi dan sukatan bahan — sistem bantu kira kos sebenar produk, yield dan margin untung (COGS) anda.',
        screenshot: {
          src: '/images/u-recipe.webp',
          alt: 'Paparan Product Recipe & Costing Calculator',
          ariaLabel: 'Besarkan: Paparan Product Recipe & Costing Calculator',
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-dashboard',
        title: 'Dashboard Lanjutan & Report',
        description:
          'Dashboard lebih mendalam dengan analisis lengkap, termasuk laporan bulanan dan tahunan untuk jualan serta untung rugi.',
        screenshot: {
          src: '/images/u-dashboard.webp',
          alt: 'Paparan Executive Dashboard Ultimate',
          ariaLabel: 'Besarkan: Paparan Executive Dashboard Ultimate',
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-thermal',
        title: 'Invois, Resit Thermal & WhatsApp',
        description:
          'Cetak invois A4 PDF atau resit Thermal 58mm & 80mm, dan kongsi resit atau info tracking terus ke WhatsApp pelanggan.',
        screenshot: {
          src: '/images/u-thermal.webp',
          alt: 'Paparan pratonton resit Thermal',
          ariaLabel: 'Besarkan: Paparan pratonton resit Thermal',
          centered: true,
          badge: 'Ultimate',
        },
      },
      {
        id: 'u-theme',
        title: 'Custom Theme Studio',
        description:
          'Pilih daripada 7 preset themes siap pakai, atau ubah warna sistem ikut identiti jenama anda dalam Custom Theme Studio.',
        screenshot: {
          src: '/images/u-theme.webp',
          alt: 'Paparan tetapan tema dan Custom Theme Studio',
          ariaLabel: 'Besarkan: Paparan tetapan tema dan Custom Theme Studio',
          badge: 'Ultimate',
        },
      },
    ] satisfies FeatureCardItem[],
  },
};

/* ===== 5. BANDINGAN ===== */
export const COMPARISON_CONTENT = {
  eyebrow: 'Basic vs Ultimate',
  heading: 'Banding penuh, fungsi demi fungsi',
  lead: 'Basic dah cukup mantap untuk mulakan sistem bisnes yang kemas. Ultimate pula tambah fungsi lanjutan dan bagi kawalan yang lebih mendalam.',
  swipeHint: 'Pilih paparan di bawah untuk banding dengan lebih mudah',
  headers: {
    feature: 'Ciri & Modul',
    basic: 'Basic',
    basicSubtitle: 'Lengkap untuk asas bisnes',
    ultimate: 'Ultimate',
    ultimateSubtitle: 'Lebih mendalam + ciri tambahan',
  },
  rows: [
    { type: 'group', label: 'Pengurusan bisnes & operasi' },
    {
      type: 'feature',
      feature: 'Dashboard',
      basic: 'Ringkasan jualan, order & untung',
      ultimate: 'Analisis lebih mendalam & terperinci',
    },
    {
      type: 'feature',
      feature: 'Report & Analisis',
      basic: null,
      ultimate: 'Laporan bulanan & tahunan (jualan & untung rugi)',
    },
    {
      type: 'feature',
      feature: 'Pelanggan (CRM)',
      basic: 'Info pelanggan & sejarah belian',
      ultimate: 'Pengurusan pelanggan lebih lengkap',
    },
    {
      type: 'feature',
      feature: 'POS & Jualan',
      basic: 'Rekod jualan, transaksi & resit',
      ultimate: 'POS lebih pantas + barcode scanning',
    },
    {
      type: 'feature',
      feature: 'Pengurusan Produk',
      basic: 'Produk, harga & kategori',
      ultimate: 'Pengurusan produk lebih lengkap',
    },
    {
      type: 'feature',
      feature: 'Pengurusan Pesanan',
      basic: 'Rekod order, status & penghantaran',
      ultimate: 'Kawalan pesanan lebih menyeluruh',
    },
    {
      type: 'feature',
      feature: 'Inventori & Stok',
      basic: 'Stok masuk/keluar & amaran stok rendah',
      ultimate: 'Termasuk barcode stock in & out',
    },
    {
      type: 'feature',
      feature: 'Pembayaran',
      basic: 'Rekod bayaran, status & baki',
      ultimate: 'Jejak bayaran lebih terperinci',
    },
    {
      type: 'feature',
      feature: 'Perbelanjaan',
      basic: 'Rekod & kawal belanja bisnes',
      ultimate: 'Pengurusan belanja lebih lengkap',
    },
    {
      type: 'feature',
      feature: 'Pendapatan Lain',
      basic: 'Rekod duit masuk tambahan',
      ultimate: 'Rekod & analisis lebih terperinci',
    },
    {
      type: 'feature',
      feature: 'Untung & Rugi (P&L)',
      basic: 'Semak untung, kos & margin',
      ultimate: 'Analisis kewangan lebih mendalam',
    },
    {
      type: 'feature',
      feature: 'Pengurusan Tugasan',
      basic: 'Tugasan harian, tarikh & peringatan',
      ultimate: 'Pengurusan tugasan lebih lengkap',
    },
    { type: 'group', label: 'Rancangan, resipi & stok' },
    {
      type: 'feature',
      feature: 'Purchase Planning',
      basic: null,
      ultimate: 'Rancang belian, purchase draft & stock-in',
    },
    {
      type: 'feature',
      feature: 'Bahan Mentah',
      basic: null,
      ultimate: 'Urus bahan mentah & stok penggunaan',
    },
    {
      type: 'feature',
      feature: 'Pengurusan Resipi',
      basic: null,
      ultimate: 'Urus resipi, bahan & sukatan',
    },
    {
      type: 'feature',
      feature: 'Recipe Costing & COGS',
      basic: null,
      ultimate: 'Kira kos produk, yield & margin untung',
    },
    { type: 'group', label: 'Alat & fungsi tambahan' },
    {
      type: 'feature',
      feature: 'Shipping',
      basic: 'Rekod tracking & status asas',
      ultimate: 'Tracking barcode + scan bulk & satu-satu',
    },
    {
      type: 'feature',
      feature: 'Barcode Tools',
      basic: null,
      ultimate: 'Buat & imbas barcode, cetak label',
    },
    {
      type: 'feature',
      feature: 'WhatsApp Integration',
      basic: null,
      ultimate: 'Kongsi resit & info tracking ke WhatsApp',
    },
    {
      type: 'feature',
      feature: 'Invois & Resit',
      basic: 'A4 PDF',
      ultimate: 'A4 PDF + Thermal 58mm & 80mm',
    },
    {
      type: 'feature',
      feature: 'Theme',
      basic: '4 preset themes',
      ultimate: '7 preset themes + Custom Theme Studio',
    },
    {
      type: 'feature',
      feature: 'Backup & Pindah Peranti',
      basic: 'Backup & Restore',
      ultimate: 'Backup & Restore + pindah data Basic ke Ultimate',
    },
    {
      type: 'feature',
      feature: 'Panduan Penggunaan',
      basic: 'Quick Start Guide',
      ultimate: 'Full User Guide (BM & English)',
    },
    { type: 'group', label: 'Maklumat penting' },
    {
      type: 'feature',
      feature: 'Penggunaan',
      basic: 'Single Business, Single User, Single Active Device',
      ultimate: 'Single Business, Single User, Single Active Device',
    },
    {
      type: 'feature',
      feature: 'Simpanan Data',
      basic: 'Disimpan secara local (dalam browser)',
      ultimate: 'Disimpan secara local (dalam browser)',
    },
    {
      type: 'price',
      feature: 'Harga Launch',
      basicLaunch: SITE_CONFIG.prices.basic.launch,
      basicOriginal: SITE_CONFIG.prices.basic.original,
      ultimateLaunch: SITE_CONFIG.prices.ultimate.launch,
      ultimateOriginal: SITE_CONFIG.prices.ultimate.original,
    },
  ] satisfies ComparisonRow[],
};

/* ===== 6. DEMO ===== */
export const DEMO_CONTENT = {
  eyebrow: 'Tengok sendiri',
  heading: 'Video demo Basic & Ultimate',
  lead: 'Tonton cara guna kedua-dua versi supaya anda nampak sendiri bezanya sebelum buat pilihan.',
  videos: [
    {
      id: 'basic',
      badge: `Basic · ${SITE_CONFIG.prices.basic.launch}`,
      title: 'Business Tracker Basic',
      description:
        'Tengok cara guna modul asas harian — daripada rekod jualan, order dan stok sampailah hasilkan invois A4 PDF.',
      embedUrl:
        'https://player.vimeo.com/video/1255871631?app_id=122963&badge=0&autopause=1&player_id=0',
      videoUrl: '',
      posterSrc: '/images/b-dashboard.webp',
      placeholderLabel: 'Placeholder · Video Demo Basic',
      placeholderNote: 'Muat naik video demo Business Tracker Basic di sini',
    },
    {
      id: 'ultimate',
      isUltimate: true,
      badge: `Ultimate · ${SITE_CONFIG.prices.ultimate.launch}`,
      title: 'Business Tracker Ultimate',
      description:
        'Tonton fungsi lanjutan Ultimate — termasuk Barcode POS, Shipping Scanner, resipi & costing, resit thermal serta Custom Theme Studio.',
      embedUrl:
        'https://player.vimeo.com/video/1255873261?app_id=122963&badge=0&autopause=1&player_id=0',
      videoUrl: '',
      posterSrc: '/images/u-dashboard.webp',
      placeholderLabel: 'Placeholder · Video Demo Ultimate',
      placeholderNote: 'Muat naik video demo Business Tracker Ultimate di sini',
    },
  ] satisfies DemoVideoItem[],
};

/* ===== 7. SESUAI UNTUK SIAPA ===== */
export const SUITABLE_CONTENT = {
  eyebrow: 'Mana satu sesuai?',
  heading: 'Pilih pakej ikut gaya bisnes anda',
  lead: 'Masih fikir nak ambil Basic atau Ultimate? Semak senarai di bawah untuk pilih yang paling kena dengan bisnes anda.',
  packages: [
    {
      id: 'basic',
      tag: `Basic · ${SITE_CONFIG.prices.basic.launch}`,
      heading: 'Paling sesuai untuk:',
      description: 'Ringkas, praktikal dan cukup lengkap untuk bisnes kecil serta servis.',
      items: [
        {
          title: 'Bisnes servis',
          detail:
            'Photography, coaching, tuisyen, konsultan atau servis lain yang tak perlukan stok bahan mentah.',
        },
        {
          title: 'Produk digital & freelance',
        },
        {
          title: 'Dropship, ejen & affiliate',
        },
        {
          title: 'Personal Shopper (PS), Pre-Order & bisnes sewaan',
          detail: 'Senang rekod order, deposit pelanggan dan kira untung bersih.',
        },
      ],
      ctaLabel: 'Dapatkan Pakej Basic',
      waKey: 'basic',
    },
    {
      id: 'ultimate',
      isUltimate: true,
      tag: `Ultimate · ${SITE_CONFIG.prices.ultimate.launch}`,
      heading: 'Paling ngam untuk:',
      description: 'Lebih lengkap dan berkuasa — pilihan terbaik untuk bisnes yang makin rancak.',
      items: [
        {
          title: 'Homebaker, F&B & Salon',
          detail:
            'Cafe, coffee booth, vendor makanan, nail salon, spa — senang kira kos bahan mentah, resipi dan stok.',
        },
        {
          title: 'Kedai retail / butik',
          detail: 'Siap Barcode POS dan pantauan stok barang yang lebih kemas.',
        },
        {
          title: 'Online seller yang kerap pos parcel',
          detail:
            'Ada Bulk Shipping Scanner dan boleh terus hantar tracking ke WhatsApp pelanggan.',
        },
      ],
      ctaLabel: 'Dapatkan Pakej Ultimate',
      waKey: 'ultimate',
    },
  ] satisfies SuitabilityPackage[],
};

/* ===== 8. FAQ ===== */
export const FAQ_CONTENT = {
  eyebrow: 'Soalan lazim',
  heading: 'Ada soalan? Kami jawab siap-siap',
  items: [
    {
      question: 'Macam mana nak beli?',
      answer:
        'Semua pembelian dibuat terus melalui WhatsApp. Klik saja mana-mana butang WhatsApp, beritahu pakej pilihan anda (Basic atau Ultimate), dan kami akan uruskan langkah seterusnya di situ. Tiada bayaran atau checkout online di laman ini.',
    },
    {
      question: 'Apa beza Basic dan Ultimate?',
      answer:
        'Basic ada 11 modul asas untuk urus bisnes dan operasi harian, termasuk invois & resit A4 PDF, shipping asas, 4 preset themes serta backup. Ultimate pula tambah laporan bulanan & tahunan, barcode scanning, Shipping & Scanner, WhatsApp Integration, Purchase Planning, bahan mentah, resipi & costing, resit thermal, 7 preset themes dan Custom Theme Studio — dan modul asasnya juga lebih mendalam.',
    },
    {
      question: 'Saya patut pilih Basic atau Ultimate?',
      answer:
        'Pilih Basic kalau bisnes anda berasaskan servis, produk digital, freelance, dropship, ejen, affiliate, personal shopper, pre-order atau sewaan. Pilih Ultimate kalau anda perlu kira kos bahan mentah dan resipi (homebaker, F&B, salon), nak guna Barcode POS di kedai atau butik, atau kerap pos parcel.',
    },
    {
      question: 'Data saya disimpan di mana?',
      answer:
        'Data disimpan secara local terus di dalam browser anda. Anda boleh guna fungsi JSON Backup & Restore bila-bila masa untuk simpan salinan, pulihkan semula atau pindahkan data.',
    },
    {
      question: 'Boleh guna untuk ramai pengguna atau banyak peranti?',
      answer:
        'Setiap pakej adalah untuk Single Business, Single User dan Single Active Device. Kalau anda nak tukar peranti nanti, anda boleh pindahkan data dengan mudah melalui JSON Backup & Restore.',
    },
    {
      question: 'Kalau mula dengan Basic dulu, boleh upgrade ke Ultimate nanti?',
      answer:
        'Boleh! Data daripada Basic boleh dipindahkan ke Ultimate melalui JSON Backup & Restore. Kalau nak tahu lebih lanjut, tanya saja kami di WhatsApp.',
    },
    {
      question: 'Boleh guna di telefon atau iPad?',
      answer:
        'Ya, Business Tracker boleh digunakan melalui laptop, desktop, iPad dan tablet. Paparan akan menyesuaikan diri mengikut saiz skrin peranti anda. Untuk pengalaman penggunaan yang lebih selesa, laptop atau desktop tetap disyorkan.',
    },
  ] satisfies FaqItem[],
};

/* ===== 9. HARGA ===== */
export const PRICING_CONTENT = {
  eyebrow: 'Harga Launch',
  heading: 'Pilih pakej yang sesuai untuk bisnes anda',
  lead: 'Rebut harga launch untuk kedua-dua pakej sekarang. Semua pembelian dibuat terus di WhatsApp — tekan butang pilihan anda dan terus mesej kami.',
  plans: [
    {
      id: 'basic',
      launchBadge: 'Harga Launch',
      brandTag: 'Pretty Sheets',
      name: 'Business Tracker Basic',
      originalPrice: SITE_CONFIG.prices.basic.original,
      launchPrice: SITE_CONFIG.prices.basic.launch,
      description:
        'Ringkas & praktikal untuk peniaga kecil dan bisnes servis yang nak rekod lebih teratur.',
      highlights: [
        '11 modul pengurusan bisnes & operasi',
        'Shipping Management asas',
        'Invois & resit A4 PDF',
        '4 preset themes',
        'Backup & Restore + Quick Start Guide',
      ],
      ctaLabel: 'Order Basic di WhatsApp',
      waKey: 'basic',
    },
    {
      id: 'ultimate',
      featured: true,
      launchBadge: 'Harga Launch',
      brandTag: 'Pretty Sheets',
      name: 'Business Tracker Ultimate',
      originalPrice: SITE_CONFIG.prices.ultimate.original,
      launchPrice: SITE_CONFIG.prices.ultimate.launch,
      description: 'Paling lengkap & berbaloi untuk bisnes yang sedang berkembang pesat.',
      highlights: [
        'Semua modul Basic dalam versi lebih lengkap & mendalam',
        'Laporan jualan & untung rugi bulanan dan tahunan',
        'Barcode Tools, Shipping & Scanner, WhatsApp Integration',
        'Purchase Planning, bahan mentah, resipi & Recipe Costing',
        '7 preset themes + Custom Theme Studio, resit Thermal 58mm & 80mm, Full User Guide BM & English',
      ],
      ctaLabel: 'Order Ultimate di WhatsApp',
      waKey: 'ultimate',
    },
  ] satisfies PricingPlan[],
  importantInfoTitle: 'Maklumat penting',
  importantInfoItems: [
    'Single Business',
    'Single User',
    'Single Active Device',
    'Data disimpan secara local (dalam browser)',
    'Boleh pindah peranti melalui Backup & Restore',
  ],
  steps: [
    'Klik butang WhatsApp pada pakej pilihan anda',
    'Hantar mesej yang dah siap tersedia kepada kami',
    'Kami bantu uruskan pembelian anda terus di WhatsApp',
  ],
};

/* ===== 10. CTA AKHIR & FOOTER ===== */
export const FINAL_CTA_CONTENT = {
  heading: 'Dah sedia nak tengok bisnes anda lebih tersusun?',
  lead: 'Tak perlu tunggu hujung bulan baru nak pening cari rekod. Mesej kami di WhatsApp, beritahu pakej yang anda minat, dan kami bantu anda mula.',
  ctaLabel: 'Mesej Kami di WhatsApp',
  waKey: 'general' as WhatsAppMessageKey,
};

export const FOOTER_CONTENT = {
  brand: 'PRETTY SHEETS',
  tagline: 'Your systems. Your workflow. Your way.',
  copyrightName: 'Pretty Sheets',
};
