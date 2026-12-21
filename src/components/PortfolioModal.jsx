import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Layers,
  Link2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { detectLinkPlatform } from '../data/defaultPortfolio';

export default function PortfolioModal({ item, fileRecord, filesMap = {}, onClose }) {
  const [activeEmbedIdx, setActiveEmbedIdx] = useState(0);

  useEffect(() => {
    setActiveEmbedIdx(0);
  }, [item?.id]);
  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const isPdf =
    item.sourceType === 'pdf' ||
    fileRecord?.mimeType === 'application/pdf' ||
    fileRecord?.name?.toLowerCase().endsWith('.pdf');

  const isImage =
    item.sourceType === 'image' || fileRecord?.mimeType?.startsWith('image/');

  const formatBytes = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700 border border-blue-200/70">
                {item.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs text-slate-600">
                {isPdf ? (
                  <>
                    <FileText className="h-3 w-3" /> PDF Document
                  </>
                ) : isImage ? (
                  <>
                    <ImageIcon className="h-3 w-3" /> Visual / Image
                  </>
                ) : (
                  <>
                    <Link2 className="h-3 w-3" /> {item.linkLabel || detectLinkPlatform(item.externalUrl)}
                  </>
                )}
              </span>
            </div>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Media Preview: Image */}
          {isImage && fileRecord?.dataUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={fileRecord.dataUrl}
                alt={item.title}
                className="max-h-[460px] w-full object-contain mx-auto"
              />
            </div>
          )}

          {/* Media Preview: PDF */}
          {isPdf && fileRecord?.dataUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <FileText className="h-4 w-4 text-rose-600" />
                  <span className="truncate max-w-[260px] sm:max-w-md">{fileRecord.name}</span>
                  {fileRecord.size ? (
                    <span className="font-mono text-slate-500">({formatBytes(fileRecord.size)})</span>
                  ) : null}
                </div>
                <a
                  href={fileRecord.dataUrl}
                  download={fileRecord.name || 'document.pdf'}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
              <iframe
                src={fileRecord.dataUrl}
                title={item.title}
                className="h-[460px] w-full bg-white"
              />
            </div>
          )}

          {/* Uploaded Thumbnail Gallery (if any) */}
          {item.thumbnailFileIds?.length > 0 && (
            <div className="space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Showcase Thumbnails
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {item.thumbnailFileIds.map((fid, idx) => {
                  const rec = filesMap[fid];
                  if (!rec?.dataUrl) return null;
                  return (
                    <div
                      key={fid}
                      className="flex items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2"
                    >
                      <img
                        src={rec.dataUrl}
                        alt={`${item.title} thumbnail ${idx + 1}`}
                        className="max-h-72 w-full object-contain"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Multi-Screen Figma Prototype Embeds */}
          {item.prototypeEmbeds?.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {item.prototypeEmbeds.map((emb, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveEmbedIdx(idx)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                        activeEmbedIdx === idx
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {emb.label || `Screen ${idx + 1}`}
                    </button>
                  ))}
                </div>
                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <span>Buka Full di Figma</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
              <iframe
                title={item.prototypeEmbeds[activeEmbedIdx]?.label || item.title}
                className="h-[440px] w-full bg-slate-950"
                src={item.prototypeEmbeds[activeEmbedIdx]?.url}
                allowFullScreen
              />
            </div>
          ) : (
            !isImage &&
            !isPdf &&
            item.externalUrl?.toLowerCase().includes('figma.com') && (
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2 text-xs text-slate-300">
                  <span className="font-mono text-[11px]">
                    Figma Live Prototype / Wireframe Preview
                  </span>
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <span>Buka di Figma</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <iframe
                  title={item.title}
                  className="h-[420px] w-full bg-slate-950"
                  src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(
                    item.externalUrl
                  )}`}
                  allowFullScreen
                />
              </div>
            )
          )}

          {/* External Link Action Banner */}
          {item.externalUrl && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200/80 bg-gradient-to-r from-blue-50/80 to-indigo-50/60 p-4">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {item.linkLabel || detectLinkPlatform(item.externalUrl)}
                </p>
                <p className="mt-0.5 truncate text-sm text-slate-600">{item.externalUrl}</p>
              </div>
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
              >
                <span>Open Resource</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {/* Summary */}
          <div>
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
              {item.summary}
            </p>
          </div>

          {/* IS Case Study Breakdown */}
          {(item.problem || item.solution || item.impact) && (
            <div className="grid gap-4 sm:grid-cols-3">
              {item.problem && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    01 · Business Problem
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.problem}</p>
                </div>
              )}
              {item.solution && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    02 · System Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.solution}</p>
                </div>
              )}
              {item.impact && (
                <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-4">
                  <p className="flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    03 · Outcome / Impact
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.impact}</p>
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {item.tags?.length > 0 && (
            <div>
              <h4 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                <Layers className="h-3.5 w-3.5" /> Tools, Frameworks & Artifacts
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
