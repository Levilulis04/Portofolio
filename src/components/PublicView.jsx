import {
  ArrowUpRight,
  Briefcase,
  Database,
  Download,
  ExternalLink,
  FileText,
  FolderKanban,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Link2,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Star,
  Workflow,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PORTFOLIO_CATEGORIES, detectLinkPlatform } from '../data/defaultPortfolio';
import FigmaWireframePreview from './FigmaWireframePreview';

function GmailIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M20 18h-2V9.25L12 13 6 9.25V18H4V6h1.2l6.8 4.25L18.8 6H20m0-2H4c-1.11 0-2 .89-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#0A66C2"
        d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
      />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="50%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ig-grad)"
        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"
      />
    </svg>
  );
}

export default function PublicView({
  profile,
  items,
  experiences,
  filesMap,
  onSelectPortfolioItem,
  onOpenOwnerStudio,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [items, selectedCategory, searchQuery]);

  const cvFile = profile.cvFileId ? filesMap[profile.cvFileId] : null;

  const getPillarIcon = (index) => {
    if (index === 0) return <Workflow className="h-5 w-5 text-blue-600" />;
    if (index === 1) return <Database className="h-5 w-5 text-indigo-600" />;
    return <Layers className="h-5 w-5 text-teal-600" />;
  };

  return (
    <main id="top" className="flex-1">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-is-grid">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                {profile.role}
              </p>
              <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-slate-700 sm:text-xl">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 hover:-translate-y-0.5"
              >
                <FolderKanban className="h-4 w-4" />
                <span>Explore Portfolio</span>
              </a>

              {cvFile?.dataUrl ? (
                <a
                  href={cvFile.dataUrl}
                  download={cvFile.name || `${profile.name}-CV.pdf`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
                >
                  <Download className="h-4 w-4 text-blue-600" />
                  <span>Download CV (PDF)</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4 text-blue-600" />
                  <span>Contact Me</span>
                </a>
              )}

              {profile.canvaUrl && (
                <a
                  href={profile.canvaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                >
                  <span>Canva Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>

            {/* Top Contact / Social Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Contact:
              </span>
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  title={profile.email}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-rose-200 hover:shadow-sm"
                >
                  <GmailIcon className="h-4 w-4" />
                  <span>Gmail</span>
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {profile.instagram && (
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-pink-200 hover:shadow-sm"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Hero Card: IS System Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-xl shadow-slate-200/50 backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-[11px] font-medium text-slate-400">
                  IS_PROFILE_SPEC.v1
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Academic Background
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {profile.education}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location & Availability
                    </p>
                    <p className="text-sm font-semibold text-slate-800">
                      {profile.location} · Hybrid / Remote / On-site
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {profile.metrics?.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {m.label}
                      </p>
                      <p className="mt-1 text-xs font-bold text-slate-900">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-900 p-3.5 text-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-slate-400">
                      PORTFOLIO_ITEMS_LOADED
                    </span>
                    <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300">
                      {items.length} artifacts
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">
                    Includes live links, system blueprints, visual designs, & PDFs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                01 / Executive Summary
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Bridging Business Logic & Technology
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                  {profile.about}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPETENCIES SECTION */}
      <section id="competencies" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              02 / Core Competencies
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Information Systems Pillars
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Kombinasi analisis sistem, pengelolaan data enterprise, dan perancangan produk digital.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {profile.competencies?.map((comp, index) => (
              <div
                key={comp.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400">
                      {comp.pillar}
                    </span>
                    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs">
                      {getPillarIcon(index)}
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {comp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {comp.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/70">
                  {comp.skills?.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO SHOWCASE SECTION */}
      <section id="portfolio" className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                03 / Selected Works & Artifacts
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Portfolio Showcase
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-100 cursor-pointer sm:self-auto"
            >
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>Add / Manage in Owner Studio</span>
            </button>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, BPMN, SQL..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          {/* Portfolio Grid */}
          {filteredItems.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-sm font-medium text-slate-600">
                Belum ada item portfolio yang cocok dengan filter ini.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const fileRecord = item.fileId ? filesMap[item.fileId] : null;
                const isImage =
                  item.sourceType === 'image' ||
                  fileRecord?.mimeType?.startsWith('image/');
                const isPdf =
                  item.sourceType === 'pdf' ||
                  fileRecord?.mimeType === 'application/pdf';
                const thumbRecords = (item.thumbnailFileIds || [])
                  .map((id) => filesMap[id])
                  .filter((rec) => rec?.dataUrl);
                const embeds = item.prototypeEmbeds || [];

                return (
                  <article
                    key={item.id}
                    onClick={() => onSelectPortfolioItem(item)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/60"
                  >
                    {/* Card Preview Header */}
                    <div className="relative h-56 w-full overflow-hidden border-b border-slate-100 bg-slate-100/80">
                      {thumbRecords.length > 0 ? (
                        <div
                          className={`grid h-full w-full gap-1.5 bg-slate-100 p-2 ${
                            thumbRecords.length === 1
                              ? 'grid-cols-1'
                              : thumbRecords.length === 2
                                ? 'grid-cols-2'
                                : 'grid-cols-2 grid-rows-2'
                          }`}
                        >
                          {thumbRecords.slice(0, 4).map((rec, idx) => (
                            <div
                              key={rec.id || idx}
                              className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-slate-200/80 bg-white"
                            >
                              <img
                                src={rec.dataUrl}
                                alt={`${item.title} preview ${idx + 1}`}
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          ))}
                        </div>
                      ) : embeds.length > 0 ? (
                        <div className="relative h-full w-full bg-slate-900">
                          <div
                            className={`grid h-full w-full gap-0.5 bg-slate-800 ${
                              embeds.length === 1
                                ? 'grid-cols-1'
                                : 'grid-cols-2 grid-rows-2'
                            }`}
                          >
                            {embeds.slice(0, 4).map((emb, idx) => (
                              <div key={idx} className="relative h-full w-full overflow-hidden bg-slate-950">
                                <iframe
                                  title={emb.label || `Prototype ${idx + 1}`}
                                  src={emb.url}
                                  loading="lazy"
                                  className="pointer-events-none h-full w-full border-0"
                                />
                              </div>
                            ))}
                          </div>
                          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent px-3 py-2 text-[10px] font-mono text-white">
                            <span>{embeds.length} Prototype Screens</span>
                            <span className="rounded bg-blue-600/90 px-1.5 py-0.5 font-sans font-semibold">
                              Klik untuk Preview Full
                            </span>
                          </div>
                        </div>
                      ) : isImage && fileRecord?.dataUrl ? (
                        <img
                          src={fileRecord.dataUrl}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : isPdf ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-white to-slate-100 p-4 text-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 shadow-xs">
                            <FileText className="h-6 w-6" />
                          </div>
                          <p className="mt-2.5 max-w-full truncate px-3 font-mono text-xs font-semibold text-slate-700">
                            {fileRecord?.name || 'Document.pdf'}
                          </p>
                          <span className="mt-1 rounded-full bg-rose-100/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-rose-700">
                            PDF ARTIFACT
                          </span>
                        </div>
                      ) : item.externalUrl?.toLowerCase().includes('figma.com') ? (
                        <FigmaWireframePreview />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-5 text-white bg-is-dots">
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-200 backdrop-blur-xs">
                              <Link2 className="h-3 w-3" />
                              {item.linkLabel || detectLinkPlatform(item.externalUrl)}
                            </span>
                            <ExternalLink className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                          </div>
                          <div>
                            <p className="font-mono text-[11px] text-slate-400 truncate">
                              {item.externalUrl || 'System Case Study'}
                            </p>
                          </div>
                        </div>
                      )}

                      {item.featured && (
                        <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-0.5 text-[10px] font-bold text-slate-950 shadow-xs">
                          <Star className="h-3 w-3 fill-slate-950" />
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-blue-600">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                            {isImage ? (
                              <ImageIcon className="h-3 w-3" />
                            ) : isPdf ? (
                              <FileText className="h-3 w-3" />
                            ) : (
                              <Globe className="h-3 w-3" />
                            )}
                            {item.sourceType?.toUpperCase() || 'LINK'}
                          </span>
                        </div>

                        <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 group-hover:text-blue-700 transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags?.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600"
                            >
                              {tag}
                            </span>
                          ))}
                          {item.tags?.length > 3 && (
                            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500">
                              +{item.tags.length - 3}
                            </span>
                          )}
                        </div>
                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 transition-colors hover:bg-blue-100"
                          >
                            <span>Link</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* EXPERIENCE TIMELINE SECTION */}
      <section id="experience" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              04 / Experience & Leadership
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Journey & Contributions
            </h2>
          </div>

          <div className="mt-10 space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-colors hover:bg-white hover:border-slate-300"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-blue-700">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  <span className="self-start rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-600 sm:self-auto">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {exp.description}
                </p>

                {exp.tags?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <section id="contact" className="bg-slate-900 text-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
                05 / Connect & Collaborate
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Mari berdiskusi tentang Sistem, Produk, atau Peluang Kerja Sama.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                Terbuka untuk posisi System Analyst, Business Analyst, Product Designer, maupun kolaborasi proyek Sistem Informasi.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  <GmailIcon className="h-4 w-4" />
                  <span>Gmail</span>
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              )}
              {profile.instagram && (
                <a
                  href={profile.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              )}
              {profile.canvaUrl && (
                <a
                  href={profile.canvaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-600/20 px-4 py-2.5 text-sm font-semibold text-blue-200 transition-colors hover:bg-blue-600/30"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Canva Portfolio</span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {profile.name} · Information Systems Portfolio
            </p>
            <p className="font-mono">Built with React.js & Tailwind CSS</p>
          </div>
        </div>
      </section>
    </main>
  );
}
