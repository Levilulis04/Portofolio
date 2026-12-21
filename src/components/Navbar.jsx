import { Eye, Lock, SlidersHorizontal, Sparkles } from 'lucide-react';

export default function Navbar({ mode, onChangeMode, ownerLocked, profileName, initials }) {
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Competencies', href: '#competencies' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            if (mode !== 'public') {
              e.preventDefault();
              onChangeMode('public');
            }
          }}
          className="flex items-center gap-3 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 font-mono text-xs font-semibold tracking-wider text-white shadow-sm transition-transform group-hover:scale-105">
            {initials || 'LLN'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold tracking-tight text-slate-900 leading-none">
              {profileName}
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-500 leading-none">
              Information Systems
            </p>
          </div>
        </a>

        {/* Navigation Links (Public Mode) */}
        {mode === 'public' ? (
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : (
          <div className="hidden md:flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3 py-1 text-xs font-medium text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Owner Studio Mode — Drop Links, PDFs & Images</span>
          </div>
        )}

        {/* 2-Side Mode Switcher */}
        <div className="flex items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1">
          <button
            type="button"
            onClick={() => onChangeMode('public')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'public'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Public View</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('owner')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              mode === 'owner'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {ownerLocked ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <SlidersHorizontal className="h-3.5 w-3.5" />
            )}
            <span>Owner Studio</span>
          </button>
        </div>
      </div>
    </header>
  );
}
