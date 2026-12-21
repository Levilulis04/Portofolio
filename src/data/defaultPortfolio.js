export const PORTFOLIO_CATEGORIES = [
  'All',
  'System Analysis',
  'UI/UX & Product',
  'Data & BI',
  'Web & App',
  'Documents / PDF',
];

export const DEFAULT_PROFILE = {
  name: 'Levi Lulis Narulista',
  initials: 'LLN',
  role: 'Information Systems Specialist',
  headline: 'System Analyst · Business Process & Product Designer',
  tagline:
    'Menjembatani kebutuhan bisnis, arsitektur sistem, dan pengalaman pengguna menjadi solusi digital yang terstruktur, efisien, dan berdampak.',
  availability: 'Open for System Analyst, Product & IS Opportunities',
  location: 'Indonesia',
  education: 'S1 Sistem Informasi (Information Systems)',
  about:
    'Saya adalah lulusan/mahasiswa Sistem Informasi yang berfokus pada perancangan sistem informasi terintegrasi, pemodelan proses bisnis (BPMN & UML), analisis kebutuhan sistem (SRS/BRD), serta perancangan antarmuka produk digital berbasis data. Terbiasa menerjemahkan masalah operasional menjadi alur sistem yang jelas dan siap dikembangkan oleh tim engineering.',
  email: 'levi.narulista@email.com',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
  canvaUrl: 'https://canva.link/d9bmaoqlifipjuj',
  cvFileId: null,
  cvFileName: '',
  metrics: [
    { label: 'Domain Focus', value: 'IS & ERP' },
    { label: 'Modeling Standard', value: 'BPMN / UML' },
    { label: 'Primary Stack', value: 'SQL · Figma · React' },
  ],
  competencies: [
    {
      id: 'comp-1',
      pillar: '01 / ARCHITECTURE & ANALYSIS',
      title: 'System Analysis & Modeling',
      description:
        'Menganalisis kebutuhan bisnis dan menerjemahkannya ke dalam spesifikasi teknis yang terstruktur.',
      skills: ['BPMN 2.0', 'UML Diagrams', 'ERD & DFD', 'SRS / BRD', 'UAT & QA', 'Agile Scrum'],
    },
    {
      id: 'comp-2',
      pillar: '02 / ENTERPRISE & ANALYTICS',
      title: 'Data & Enterprise Systems',
      description:
        'Mengelola basis data relasional, merancang KPI dashboard, dan memahami alur sistem ERP/CRM.',
      skills: ['SQL / MySQL', 'PostgreSQL', 'Power BI', 'Looker Studio', 'ERP Concepts', 'Data Modeling'],
    },
    {
      id: 'comp-3',
      pillar: '03 / PRODUCT & ENGINEERING',
      title: 'UI/UX & Web Development',
      description:
        'Merancang prototipe sistem yang intuitif dan membangun aplikasi web modern berbasis komponen.',
      skills: ['Figma', 'Design System', 'Wireframing', 'React.js', 'Tailwind CSS', 'REST API'],
    },
  ],
};

export const DEFAULT_EXPERIENCES = [
  {
    id: 'exp-1',
    period: '2025 — Sekarang',
    role: 'System Analyst & Product Lead (Project)',
    organization: 'Enterprise Information System Initiative',
    description:
      'Merancang alur proses bisnis end-to-end menggunakan BPMN 2.0, menyusun dokumen SRS/BRD, mendesain skema database ERD, serta melakukan User Acceptance Testing (UAT) bersama stakeholder.',
    tags: ['BPMN 2.0', 'SRS/BRD', 'ERD', 'UAT'],
  },
  {
    id: 'exp-2',
    period: '2024 — 2025',
    role: 'UI/UX & Business Process Designer',
    organization: 'Digital Transformation & Web Portal',
    description:
      'Melakukan riset kebutuhan pengguna, membuat wireframe hingga high-fidelity prototype di Figma, dan mengintegrasikan dashboard analitik untuk pemantauan KPI operasional.',
    tags: ['Figma', 'Design Thinking', 'KPI Dashboard'],
  },
  {
    id: 'exp-3',
    period: '2023 — 2024',
    role: 'Information Systems Lab / Research Contributor',
    organization: 'Program Studi Sistem Informasi',
    description:
      'Mengembangkan studi kasus perancangan sistem informasi manajemen, normalisasi basis data relasional, serta dokumentasi arsitektur perangkat lunak.',
    tags: ['SQL', 'UML', 'SDLC'],
  },
];

export const DEFAULT_PORTFOLIO_ITEMS = [
  {
    id: 'item-canva-1',
    title: 'Canva Visual Portfolio & Profile Deck',
    category: 'UI/UX & Product',
    sourceType: 'link',
    externalUrl: 'https://canva.link/d9bmaoqlifipjuj',
    linkLabel: 'Canva Portfolio',
    summary:
      'Portofolio visual dan profil ringkas Levi Lulis Narulista di Canva yang menampilkan highlight karya, kompetensi, dan identitas visual.',
    problem:
      'Menyajikan ringkasan profil profesional dan portofolio secara visual agar mudah diakses oleh rekruter maupun kolaborator.',
    solution:
      'Menyusun deck portofolio terstruktur di Canva dengan fokus pada kejelasan informasi dan estetika profesional.',
    impact: 'Mempercepat proses review profil oleh HR dan hiring manager.',
    tags: ['Canva', 'Portfolio Deck', 'Visual Storytelling'],
    featured: true,
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'item-figma-letsfood',
    title: "Let's Food UI Kit — Food Delivery Landing Page",
    category: 'UI/UX & Product',
    sourceType: 'link',
    externalUrl:
      'https://www.figma.com/design/AFEakFxcbnGyO96tCES9Pk/Let-s-Food-UI-Kit---Landing-Page--Community-?node-id=0-1&m=dev&t=QUm28UfV0NbLrPD7-1',
    linkLabel: 'Figma Design',
    summary:
      "Desain antarmuka landing page dan UI Kit untuk platform pemesanan makanan 'Let's Food' yang berfokus pada hierarki visual, alur pemesanan intuitif, dan kesiapan handoff developer.",
    problem:
      'Pengguna sering kesulitan menavigasi menu dan promo pada halaman awal layanan pesan-antar makanan yang terlalu padat.',
    solution:
      'Merancang UI Kit modular di Figma dengan sistem komponen terstruktur, CTA yang jelas, serta mode Dev Handoff untuk mempermudah implementasi front-end.',
    impact:
      'Menghasilkan prototipe landing page yang bersih, konsisten, dan siap diimplementasikan ke kode.',
    tags: ['Figma', 'UI Kit', 'Landing Page', 'Design System', 'Dev Mode'],
    featured: true,
    createdAt: '2026-11-28T09:00:00.000Z',
  },
  {
    id: 'item-is-2',
    title: 'Enterprise Inventory & Procurement System (SRS + BPMN)',
    category: 'System Analysis',
    sourceType: 'link',
    externalUrl: 'https://www.figma.com',
    linkLabel: 'System Blueprint',
    summary:
      'Perancangan sistem informasi pengadaan dan manajemen stok berbasis web dengan pemodelan proses bisnis As-Is & To-Be, UML Use Case, serta skema ERD terintegrasi.',
    problem:
      'Proses pengadaan barang masih manual menggunakan spreadsheet terpisah sehingga sering terjadi selisih stok dan keterlambatan approval.',
    solution:
      'Merancang alur approval bertingkat dengan BPMN 2.0, mendefinisikan 14 tabel relasional (3NF), dan menyusun dokumen SRS lengkap dengan skenario UAT.',
    impact: 'Mengurangi waktu siklus approval pengadaan hingga 45% pada simulasi alur sistem.',
    tags: ['BPMN 2.0', 'UML', 'ERD', 'SRS Document', 'MySQL'],
    featured: true,
    createdAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'item-bi-3',
    title: 'Executive Sales & Operations KPI Dashboard',
    category: 'Data & BI',
    sourceType: 'link',
    externalUrl: 'https://lookerstudio.google.com',
    linkLabel: 'BI Dashboard',
    summary:
      'Dashboard Business Intelligence untuk memantau performa penjualan, retensi pelanggan, dan efisiensi pemenuhan order secara real-time.',
    problem:
      'Manajemen kesulitan membaca tren performa mingguan karena data tersebar di beberapa modul transaksi.',
    solution:
      'Membangun model data bintang (Star Schema) menggunakan SQL dan memvisualisasikan metrik utama ke dalam dashboard interaktif.',
    impact: 'Memberikan visibilitas metrik operasional harian dalam satu tampilan eksekutif.',
    tags: ['SQL', 'Power BI', 'Star Schema', 'KPI Analytics'],
    featured: false,
    createdAt: '2026-10-20T09:00:00.000Z',
  },
  {
    id: 'item-web-4',
    title: 'Campus & Organization Service Portal (React + Tailwind)',
    category: 'Web & App',
    sourceType: 'link',
    externalUrl: 'https://github.com',
    linkLabel: 'Source & Demo',
    summary:
      'Aplikasi portal layanan terpadu untuk pengajuan surat, pelacakan status dokumen, dan manajemen jadwal kegiatan berbasis web responsif.',
    problem:
      'Pengajuan administrasi membutuhkan konfirmasi tatap muka dan tidak memiliki pelacakan status yang transparan.',
    solution:
      'Mengembangkan antarmuka web modern dengan React.js & Tailwind CSS dengan sistem status tracking real-time dan role-based view.',
    impact: 'Meningkatkan transparansi proses layanan dan memangkas antrean administrasi.',
    tags: ['React.js', 'Tailwind CSS', 'REST API', 'Role-Based UI'],
    featured: false,
    createdAt: '2026-09-12T09:00:00.000Z',
  },
];

export function detectLinkPlatform(url) {
  if (!url) return 'External Link';
  const lower = url.toLowerCase();
  if (lower.includes('canva.')) return 'Canva Design';
  if (lower.includes('figma.com')) return 'Figma Prototype';
  if (lower.includes('github.com')) return 'GitHub Repository';
  if (lower.includes('notion.')) return 'Notion Doc';
  if (lower.includes('drive.google.com') || lower.includes('docs.google.com')) return 'Google Drive / Docs';
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'YouTube Video';
  if (lower.includes('lookerstudio') || lower.includes('powerbi')) return 'BI Dashboard';
  return 'Live Web / Link';
}
