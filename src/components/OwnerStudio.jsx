import {
  Check,
  Download,
  Edit3,
  Eye,
  FileText,
  FolderPlus,
  Image as ImageIcon,
  Link2,
  Lock,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Trash2,
  UploadCloud,
  UserCheck,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import {
  PORTFOLIO_CATEGORIES,
  detectLinkPlatform,
  extractEmbedSrc,
} from '../data/defaultPortfolio';

const EMPTY_FORM = {
  id: null,
  title: '',
  category: 'System Analysis',
  sourceType: 'link',
  externalUrl: '',
  linkLabel: '',
  summary: '',
  problem: '',
  solution: '',
  impact: '',
  tagsText: '',
  featured: false,
  fileId: null,
  prototypeEmbeds: [],
  thumbnailFileIds: [],
};

export default function OwnerStudio({
  profile,
  items,
  experiences,
  filesMap,
  ownerPin,
  onUpdateProfile,
  onSaveItem,
  onDeleteItem,
  onToggleFeatured,
  onSaveFile,
  onDeleteFile,
  onUpdateExperiences,
  onUpdatePin,
  onExportBackup,
  onResetDefaults,
  onPreviewItem,
  onSwitchToPublic,
}) {
  const [activeTab, setActiveTab] = useState('portfolio'); // 'portfolio' | 'profile' | 'experience' | 'security'
  const [form, setForm] = useState(EMPTY_FORM);
  const [showCaseStudyFields, setShowCaseStudyFields] = useState(false);
  const [showThumbnailPanel, setShowThumbnailPanel] = useState(true);
  const [embedDraft, setEmbedDraft] = useState({ label: '', input: '' });
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState('');
  const [newExp, setNewExp] = useState({
    period: '',
    role: '',
    organization: '',
    description: '',
    tagsText: '',
  });
  const [pinInput, setPinInput] = useState(ownerPin || '');

  const fileInputRef = useRef(null);
  const thumbInputRef = useRef(null);
  const cvInputRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleFileUpload = async (file) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    const isImage = file.type.startsWith('image/');

    if (!isPdf && !isImage) {
      showToast('Format didukung: PDF atau Gambar (PNG, JPG, WebP).');
      return;
    }

    const fileId = `file-${Date.now()}`;
    await onSaveFile(fileId, file);

    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
    setForm((prev) => ({
      ...prev,
      fileId,
      sourceType: isPdf ? 'pdf' : 'image',
      category: isPdf && prev.category === 'System Analysis' ? 'Documents / PDF' : prev.category,
      title: prev.title || cleanName,
    }));
    showToast(`${isPdf ? 'PDF' : 'Gambar'} "${file.name}" siap ditambahkan!`);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await handleFileUpload(e.dataTransfer.files[0]);
      return;
    }

    const droppedText = e.dataTransfer.getData('text/plain');
    if (droppedText && droppedText.startsWith('http')) {
      setForm((prev) => ({
        ...prev,
        sourceType: 'link',
        externalUrl: droppedText.trim(),
        linkLabel: detectLinkPlatform(droppedText.trim()),
      }));
      showToast('Link terdeteksi dan diisi otomatis!');
    }
  };

  const handleSubmitItem = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Judul portfolio wajib diisi.');
      return;
    }
    if (form.sourceType === 'link' && !form.externalUrl.trim() && !form.fileId) {
      showToast('Masukkan link URL atau upload file PDF/Gambar.');
      return;
    }

    const tags = form.tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      id: form.id || `item-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      sourceType: form.fileId
        ? filesMap[form.fileId]?.mimeType === 'application/pdf'
          ? 'pdf'
          : 'image'
        : 'link',
      externalUrl: form.externalUrl.trim(),
      linkLabel:
        form.linkLabel.trim() ||
        (form.externalUrl.trim() ? detectLinkPlatform(form.externalUrl.trim()) : ''),
      summary:
        form.summary.trim() ||
        'Dokumentasi dan hasil karya Sistem Informasi oleh Levi Lulis Narulista.',
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      impact: form.impact.trim(),
      tags,
      featured: form.featured,
      fileId: form.fileId,
      prototypeEmbeds: form.prototypeEmbeds || [],
      thumbnailFileIds: form.thumbnailFileIds || [],
      createdAt: form.id ? undefined : new Date().toISOString(),
    };

    onSaveItem(payload);
    setForm(EMPTY_FORM);
    setEmbedDraft({ label: '', input: '' });
    setShowCaseStudyFields(false);
    showToast(form.id ? 'Portfolio berhasil diperbarui!' : 'Portfolio baru ditambahkan!');
  };

  const handleAddEmbedScreen = () => {
    const src = extractEmbedSrc(embedDraft.input);
    if (!src || !src.startsWith('http')) {
      showToast('Masukkan link embed atau kode <iframe> yang valid.');
      return;
    }
    const nextIdx = (form.prototypeEmbeds?.length || 0) + 1;
    setForm((prev) => ({
      ...prev,
      prototypeEmbeds: [
        ...(prev.prototypeEmbeds || []),
        {
          label: embedDraft.label.trim() || `Screen ${nextIdx}`,
          url: src,
        },
      ],
    }));
    setEmbedDraft({ label: '', input: '' });
    showToast(`Screen ${nextIdx} ditambahkan ke thumbnail!`);
  };

  const handleThumbnailFilesUpload = async (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const addedIds = [];
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/')) continue;
      const fid = `thumb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      await onSaveFile(fid, file);
      addedIds.push(fid);
    }
    if (addedIds.length > 0) {
      setForm((prev) => ({
        ...prev,
        thumbnailFileIds: [...(prev.thumbnailFileIds || []), ...addedIds],
      }));
      showToast(`${addedIds.length} gambar thumbnail ditambahkan!`);
    }
  };

  const handleEditClick = (item) => {
    setForm({
      id: item.id,
      title: item.title || '',
      category: item.category || 'System Analysis',
      sourceType: item.sourceType || 'link',
      externalUrl: item.externalUrl || '',
      linkLabel: item.linkLabel || '',
      summary: item.summary || '',
      problem: item.problem || '',
      solution: item.solution || '',
      impact: item.impact || '',
      tagsText: (item.tags || []).join(', '),
      featured: Boolean(item.featured),
      fileId: item.fileId || null,
      prototypeEmbeds: item.prototypeEmbeds || [],
      thumbnailFileIds: item.thumbnailFileIds || [],
    });
    if (item.problem || item.solution || item.impact) {
      setShowCaseStudyFields(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCvUpload = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      showToast('CV harus berformat PDF.');
      return;
    }
    const cvId = `cv-${Date.now()}`;
    if (profile.cvFileId) {
      await onDeleteFile(profile.cvFileId);
    }
    await onSaveFile(cvId, file);
    onUpdateProfile({
      ...profile,
      cvFileId: cvId,
      cvFileName: file.name,
    });
    showToast(`CV "${file.name}" berhasil diunggah!`);
  };

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!newExp.role.trim() || !newExp.organization.trim()) {
      showToast('Role dan Organisasi wajib diisi.');
      return;
    }
    const item = {
      id: `exp-${Date.now()}`,
      period: newExp.period.trim() || '2025',
      role: newExp.role.trim(),
      organization: newExp.organization.trim(),
      description: newExp.description.trim(),
      tags: newExp.tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };
    onUpdateExperiences([item, ...experiences]);
    setNewExp({ period: '', role: '', organization: '', description: '', tagsText: '' });
    showToast('Pengalaman berhasil ditambahkan!');
  };

  const pendingFile = form.fileId ? filesMap[form.fileId] : null;

  return (
    <main className="flex-1 bg-slate-50 py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Toast notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl">
            <Check className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* Studio Header */}
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                OWNER STUDIO
              </span>
              <span className="font-mono text-xs text-slate-500">
                Sisi Aku · {profile.name}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
              Kelola Portfolio, Link, PDF & Profil
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Semua perubahan langsung tersinkronisasi ke tampilan <strong>Public View</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={onSwitchToPublic}
            className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 cursor-pointer sm:self-auto"
          >
            <Eye className="h-4 w-4" />
            <span>Preview Public View</span>
          </button>
        </div>

        {/* Studio Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: 'portfolio', label: `Portfolio (${items.length})`, icon: FolderPlus },
            { id: 'profile', label: 'Profil & CV PDF', icon: UserCheck },
            { id: 'experience', label: `Pengalaman (${experiences.length})`, icon: Edit3 },
            { id: 'security', label: 'PIN & Backup', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PORTFOLIO DROPZONE & MANAGER */}
        {activeTab === 'portfolio' && (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Quick Drop & Add Form */}
            <div className="lg:col-span-5 space-y-5">
              <form
                onSubmit={handleSubmitItem}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    {form.id ? 'Edit Portfolio Item' : 'Drop / Tambah Portfolio Baru'}
                  </h2>
                  {form.id && (
                    <button
                      type="button"
                      onClick={() => setForm(EMPTY_FORM)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>

                {/* Drag & Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-all ${
                    isDragging
                      ? 'border-blue-500 bg-blue-50/80'
                      : 'border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/30'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  />
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs border border-slate-200">
                    <UploadCloud className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-xs font-semibold text-slate-800">
                    Drop PDF atau Gambar di sini, atau klik untuk pilih file
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    Mendukung PDF (SRS/BRD/Deck), PNG, JPG, WebP, atau URL
                  </p>
                </div>

                {/* Attached File Preview Pill */}
                {pendingFile && (
                  <div className="flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {pendingFile.mimeType === 'application/pdf' ? (
                        <FileText className="h-4 w-4 shrink-0 text-rose-600" />
                      ) : (
                        <ImageIcon className="h-4 w-4 shrink-0 text-blue-600" />
                      )}
                      <span className="truncate text-xs font-semibold text-slate-800">
                        {pendingFile.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, fileId: null, sourceType: 'link' }))}
                      className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-700 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {/* Link Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Link URL (Canva, Figma, GitHub, Notion, Drive, Web)
                  </label>
                  <div className="relative mt-1.5">
                    <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="url"
                      value={form.externalUrl}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          externalUrl: val,
                          linkLabel: val ? detectLinkPlatform(val) : '',
                        }));
                      }}
                      placeholder="https://canva.link/... atau https://figma.com/..."
                      className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>

                {/* Title & Category */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Judul Portfolio *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="Contoh: Sistem Informasi Pengadaan Barang (BPMN & SRS)"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Kategori
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                    >
                      {PORTFOLIO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Tags (pisahkan koma)
                    </label>
                    <input
                      type="text"
                      value={form.tagsText}
                      onChange={(e) => setForm((prev) => ({ ...prev, tagsText: e.target.value }))}
                      placeholder="BPMN, SQL, Figma"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Summary */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Ringkasan Singkat
                  </label>
                  <textarea
                    rows={3}
                    value={form.summary}
                    onChange={(e) => setForm((prev) => ({ ...prev, summary: e.target.value }))}
                    placeholder="Jelaskan secara singkat tujuan sistem/desain ini..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                {/* Thumbnail & Prototype Screens */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowThumbnailPanel(!showThumbnailPanel)}
                    className="flex w-full items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <span>
                      Thumbnail & Prototype Screens (
                      {(form.thumbnailFileIds?.length || 0) +
                        (form.prototypeEmbeds?.length || 0)}
                      )
                    </span>
                    <span className="font-mono text-blue-600">
                      {showThumbnailPanel ? '− Tutup' : '+ Atur'}
                    </span>
                  </button>

                  {showThumbnailPanel && (
                    <div className="space-y-3 pt-1">
                      {/* Upload Thumbnail Images */}
                      <div>
                        <input
                          ref={thumbInputRef}
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => handleThumbnailFilesUpload(e.target.files)}
                        />
                        <button
                          type="button"
                          onClick={() => thumbInputRef.current?.click()}
                          className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 cursor-pointer"
                        >
                          <ImageIcon className="h-3.5 w-3.5 text-blue-600" />
                          <span>Upload Gambar Thumbnail (bisa pilih banyak)</span>
                        </button>
                      </div>

                      {form.thumbnailFileIds?.length > 0 && (
                        <div className="grid grid-cols-4 gap-2">
                          {form.thumbnailFileIds.map((fid) => {
                            const rec = filesMap[fid];
                            return (
                              <div
                                key={fid}
                                className="relative h-14 overflow-hidden rounded-lg border border-slate-200 bg-white"
                              >
                                {rec?.dataUrl && (
                                  <img
                                    src={rec.dataUrl}
                                    alt="Thumbnail"
                                    className="h-full w-full object-cover"
                                  />
                                )}
                                <button
                                  type="button"
                                  onClick={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      thumbnailFileIds: prev.thumbnailFileIds.filter(
                                        (id) => id !== fid
                                      ),
                                    }))
                                  }
                                  className="absolute top-0.5 right-0.5 rounded bg-slate-900/80 p-0.5 text-white hover:bg-rose-600 cursor-pointer"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Paste Figma Embed / iframe */}
                      <div className="space-y-2 border-t border-slate-200/80 pt-2.5">
                        <p className="text-[11px] font-medium text-slate-600">
                          Atau paste Link Embed / kode <code>&lt;iframe&gt;</code> Figma:
                        </p>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={embedDraft.label}
                            onChange={(e) =>
                              setEmbedDraft((prev) => ({ ...prev, label: e.target.value }))
                            }
                            placeholder="Label (mis. Screen 1)"
                            className="w-1/3 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                          />
                          <input
                            type="text"
                            value={embedDraft.input}
                            onChange={(e) =>
                              setEmbedDraft((prev) => ({ ...prev, input: e.target.value }))
                            }
                            placeholder="Paste <iframe ...> atau URL embed.figma.com"
                            className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={handleAddEmbedScreen}
                            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        {form.prototypeEmbeds?.length > 0 && (
                          <div className="space-y-1.5">
                            {form.prototypeEmbeds.map((emb, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
                              >
                                <span className="truncate font-medium text-slate-700">
                                  {emb.label}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      prototypeEmbeds: prev.prototypeEmbeds.filter(
                                        (_, i) => i !== idx
                                      ),
                                    }))
                                  }
                                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Collapsible IS Case Study Details */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                  <button
                    type="button"
                    onClick={() => setShowCaseStudyFields(!showCaseStudyFields)}
                    className="flex w-full items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <span>Detail Case Study SI (Problem, System Approach, Impact)</span>
                    <span className="font-mono text-blue-600">
                      {showCaseStudyFields ? '− Tutup' : '+ Tambah'}
                    </span>
                  </button>

                  {showCaseStudyFields && (
                    <div className="mt-3 space-y-3">
                      <input
                        type="text"
                        value={form.problem}
                        onChange={(e) => setForm((prev) => ({ ...prev, problem: e.target.value }))}
                        placeholder="01. Business Problem (Masalah bisnis yang diselesaikan)"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                      />
                      <input
                        type="text"
                        value={form.solution}
                        onChange={(e) => setForm((prev) => ({ ...prev, solution: e.target.value }))}
                        placeholder="02. System Approach (Pendekatan BPMN/ERD/UI/Tech)"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                      />
                      <input
                        type="text"
                        value={form.impact}
                        onChange={(e) => setForm((prev) => ({ ...prev, impact: e.target.value }))}
                        placeholder="03. Outcome / Impact (Dampak terukur)"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
                      />
                    </div>
                  )}
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Tandai sebagai Featured Portfolio
                </label>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>{form.id ? 'Simpan Perubahan' : 'Publikasikan ke Portfolio'}</span>
                </button>
              </form>
            </div>

            {/* Right: Existing Portfolio List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Daftar Portfolio ({items.length})
                </h2>
                <span className="font-mono text-xs text-slate-500">
                  Klik item untuk preview
                </span>
              </div>

              <div className="space-y-3">
                {items.map((item) => {
                  const fileRec = item.fileId ? filesMap[item.fileId] : null;
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div
                        onClick={() => onPreviewItem(item)}
                        className="min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                            {item.category}
                          </span>
                          <span className="font-mono text-[10px] uppercase text-slate-400">
                            {item.sourceType}
                          </span>
                          {fileRec && (
                            <span className="truncate max-w-[180px] font-mono text-[10px] text-emerald-700">
                              • {fileRec.name}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 truncate text-sm font-bold text-slate-900 hover:text-blue-600">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleFeatured(item.id)}
                          title="Toggle Featured"
                          className={`rounded-lg p-2 transition-colors cursor-pointer ${
                            item.featured
                              ? 'bg-amber-50 text-amber-500'
                              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                          }`}
                        >
                          <Star className={`h-4 w-4 ${item.featured ? 'fill-amber-400' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onPreviewItem(item)}
                          title="Preview"
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleEditClick(item)}
                          title="Edit"
                          className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteItem(item.id, item.fileId);
                            showToast('Item dihapus.');
                          }}
                          title="Hapus"
                          className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROFILE & CV PDF */}
        {activeTab === 'profile' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900">
                Informasi Profil & Kontak
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Nama Lengkap</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => onUpdateProfile({ ...profile, name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Inisial Badge</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={profile.initials}
                    onChange={(e) => onUpdateProfile({ ...profile, initials: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Role Utama</label>
                  <input
                    type="text"
                    value={profile.role}
                    onChange={(e) => onUpdateProfile({ ...profile, role: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Pendidikan</label>
                  <input
                    type="text"
                    value={profile.education}
                    onChange={(e) => onUpdateProfile({ ...profile, education: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Headline</label>
                <input
                  type="text"
                  value={profile.headline}
                  onChange={(e) => onUpdateProfile({ ...profile, headline: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Tagline Hero</label>
                <textarea
                  rows={2}
                  value={profile.tagline}
                  onChange={(e) => onUpdateProfile({ ...profile, tagline: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Tentang Saya (About)</label>
                <textarea
                  rows={4}
                  value={profile.about}
                  onChange={(e) => onUpdateProfile({ ...profile, about: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => onUpdateProfile({ ...profile, email: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Canva Portfolio URL</label>
                  <input
                    type="url"
                    value={profile.canvaUrl}
                    onChange={(e) => onUpdateProfile({ ...profile, canvaUrl: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">LinkedIn URL</label>
                  <input
                    type="url"
                    value={profile.linkedin}
                    onChange={(e) => onUpdateProfile({ ...profile, linkedin: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">GitHub URL</label>
                  <input
                    type="url"
                    value={profile.github}
                    onChange={(e) => onUpdateProfile({ ...profile, github: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* CV PDF Upload Card */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-slate-900">Upload CV / Resume (PDF)</h2>
                <p className="text-xs leading-relaxed text-slate-600">
                  Jika CV diunggah, pengunjung di <strong>Public View</strong> akan melihat tombol <strong>Download CV (PDF)</strong> di halaman utama.
                </p>

                <input
                  ref={cvInputRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => handleCvUpload(e.target.files?.[0])}
                />

                <button
                  type="button"
                  onClick={() => cvInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer"
                >
                  <UploadCloud className="h-5 w-5 text-blue-600" />
                  <span>Pilih File CV (.pdf)</span>
                </button>

                {profile.cvFileName && (
                  <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="h-4 w-4 text-emerald-700 shrink-0" />
                      <span className="truncate text-xs font-semibold text-emerald-900">
                        {profile.cvFileName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        if (profile.cvFileId) await onDeleteFile(profile.cvFileId);
                        onUpdateProfile({ ...profile, cvFileId: null, cvFileName: '' });
                        showToast('CV dihapus.');
                      }}
                      className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EXPERIENCE */}
        {activeTab === 'experience' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddExperience}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
            >
              <h2 className="text-base font-bold text-slate-900">Tambah Pengalaman</h2>
              <input
                type="text"
                placeholder="Periode (mis. 2025 — Sekarang)"
                value={newExp.period}
                onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Posisi / Role *"
                value={newExp.role}
                onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Perusahaan / Organisasi *"
                value={newExp.organization}
                onChange={(e) => setNewExp({ ...newExp, organization: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Deskripsi kontribusi & hasil..."
                value={newExp.description}
                onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Tags (pisahkan koma, mis. BPMN, SQL, Figma)"
                value={newExp.tagsText}
                onChange={(e) => setNewExp({ ...newExp, tagsText: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Tambah Pengalaman
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <span className="font-mono text-xs text-slate-500">{exp.period}</span>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{exp.role}</h3>
                    <p className="text-xs font-semibold text-blue-700">{exp.organization}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{exp.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateExperiences(experiences.filter((x) => x.id !== exp.id));
                      showToast('Pengalaman dihapus.');
                    }}
                    className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SECURITY & BACKUP */}
        {activeTab === 'security' && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-slate-800" />
                <h2 className="text-base font-bold text-slate-900">PIN Keamanan Owner Studio</h2>
              </div>
              <p className="text-xs leading-relaxed text-slate-600">
                Atur PIN opsional agar hanya kamu yang bisa membuka mode <strong>Owner Studio</strong>. Kosongkan jika ingin akses cepat tanpa PIN.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Masukkan PIN baru (kosongkan untuk nonaktif)"
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    onUpdatePin(pinInput.trim());
                    showToast(
                      pinInput.trim()
                        ? 'PIN Owner Studio disimpan!'
                        : 'PIN dinonaktifkan.'
                    );
                  }}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Simpan PIN
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900">Backup & Reset Data</h2>
              <p className="text-xs leading-relaxed text-slate-600">
                Simpan cadangan data profil & daftar portfolio dalam format JSON, atau kembalikan ke template awal.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onExportBackup}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-blue-600" />
                  <span>Export JSON Backup</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetDefaults();
                    showToast('Data dikembalikan ke template awal.');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset ke Default</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
