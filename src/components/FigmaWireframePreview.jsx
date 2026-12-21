import { Layers, MousePointer2 } from 'lucide-react';

export default function FigmaWireframePreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#1e1e24] p-3 select-none">
      {/* Figma subtle dot canvas */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Top Figma Canvas Bar */}
      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono text-slate-400 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-slate-300 font-semibold">Figma Canvas · node-id=0-1</span>
        </div>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] text-blue-300">
          3 Frames
        </span>
      </div>

      {/* Multi-frame Prototype Wireframe Layout */}
      <div className="relative z-10 grid grid-cols-12 gap-2.5 h-[calc(100%-24px)] items-stretch">
        {/* Frame 1: Desktop Landing Page Wireframe */}
        <div className="col-span-6 flex flex-col">
          <span className="mb-1 font-mono text-[8px] text-blue-300 truncate">
            # Desktop / Landing Page
          </span>
          <div className="flex-1 rounded-md border border-blue-400/50 bg-white p-2 shadow-sm flex flex-col justify-between overflow-hidden">
            {/* Navbar wireframe */}
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-8 rounded-full bg-amber-500" />
              <div className="flex gap-1">
                <div className="h-1 w-4 rounded-full bg-slate-200" />
                <div className="h-1 w-4 rounded-full bg-slate-200" />
                <div className="h-1.5 w-5 rounded-full bg-amber-400" />
              </div>
            </div>

            {/* Hero wireframe */}
            <div className="grid grid-cols-12 gap-1.5 items-center my-1">
              <div className="col-span-7 space-y-1">
                <div className="h-2 w-full rounded bg-slate-800" />
                <div className="h-2 w-4/5 rounded bg-slate-800" />
                <div className="h-1 w-full rounded bg-slate-200" />
                <div className="h-2.5 w-10 rounded-full bg-amber-500 mt-1" />
              </div>
              <div className="col-span-5 h-10 rounded-md bg-amber-100 border border-amber-200 flex items-center justify-center">
                <div className="h-5 w-5 rounded-full bg-amber-400/80" />
              </div>
            </div>

            {/* Menu cards wireframe */}
            <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-100">
              <div className="h-5 rounded bg-slate-100 border border-slate-200/80" />
              <div className="h-5 rounded bg-slate-100 border border-slate-200/80" />
              <div className="h-5 rounded bg-slate-100 border border-slate-200/80" />
            </div>
          </div>
        </div>

        {/* Frame 2: Mobile Prototype Wireframe */}
        <div className="col-span-3 flex flex-col">
          <span className="mb-1 font-mono text-[8px] text-emerald-300 truncate">
            # Mobile Flow
          </span>
          <div className="flex-1 rounded-md border border-emerald-400/50 bg-slate-50 p-1.5 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="mx-auto h-1 w-5 rounded-full bg-slate-300" />
            <div className="h-6 rounded bg-amber-100 border border-amber-200/80" />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-300" />
              <div className="h-1.5 w-3/4 rounded bg-slate-200" />
            </div>
            <div className="h-3 rounded bg-slate-900" />
          </div>
        </div>

        {/* Frame 3: UI Kit Components */}
        <div className="col-span-3 flex flex-col">
          <span className="mb-1 font-mono text-[8px] text-purple-300 truncate">
            # UI Kit
          </span>
          <div className="flex-1 rounded-md border border-purple-400/50 bg-slate-900/90 p-1.5 shadow-sm flex flex-col justify-between overflow-hidden">
            <div className="flex items-center gap-1 text-[7px] font-mono text-purple-300">
              <Layers className="h-2.5 w-2.5" />
              <span>Tokens</span>
            </div>
            <div className="flex gap-1">
              <span className="h-3 w-3 rounded-sm bg-amber-400" />
              <span className="h-3 w-3 rounded-sm bg-slate-100" />
              <span className="h-3 w-3 rounded-sm bg-slate-700" />
            </div>
            <div className="space-y-1">
              <div className="h-2.5 rounded bg-amber-500/90" />
              <div className="h-2.5 rounded border border-slate-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Figma cursor accent */}
      <div className="pointer-events-none absolute bottom-3 right-4 z-20 flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[8px] font-semibold text-white shadow-md">
        <MousePointer2 className="h-2.5 w-2.5 fill-white" />
        <span>Prototype</span>
      </div>
    </div>
  );
}
