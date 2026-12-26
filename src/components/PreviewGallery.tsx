import React from 'react';
import { ShieldCheck, Zap, Trophy, Smartphone, Play } from 'lucide-react';
import { PREVIEW_SLIDES, PreviewSlide } from '../data/appData';
import { W88Icon } from './W88Icon';

interface PreviewGalleryProps {
  onSelectSlide: (slide: PreviewSlide) => void;
}

const SlideGraphic: React.FC<{ slide: PreviewSlide }> = ({ slide }) => {
  switch (slide.kind) {
    case 'home':
      return (
        <div className="relative h-full w-full flex flex-col justify-between p-4 text-white bg-gradient-to-br from-[#022C1D] via-[#016B4B] to-[#01875F]">
          <div className="flex items-center justify-between">
            <W88Icon size="sm" />
            <span className="text-[11px] font-medium text-emerald-100/90 tabular-nums">v3.4.2</span>
          </div>
          <div className="my-2 flex items-center gap-2">
            <div className="flex-1 h-11 rounded-xl bg-white/15 backdrop-blur-sm border border-white/15 flex items-center justify-center gap-2">
              <Smartphone className="w-4 h-4 text-emerald-100" />
              <span className="text-xs font-semibold">সহজ নেভিগেশন</span>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-300/20 border border-amber-200/30 flex items-center justify-center">
              <Play className="w-4 h-4 text-amber-200 fill-amber-200" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold font-display leading-snug">{slide.title}</p>
            <p className="text-[11px] text-emerald-100/85 mt-0.5">{slide.subtitle}</p>
          </div>
        </div>
      );
    case 'speed':
      return (
        <div className="relative h-full w-full flex flex-col justify-between p-4 text-white bg-gradient-to-br from-[#042F2E] via-[#0F766E] to-[#0D9488]">
          <div className="flex items-center justify-between">
            <Zap className="w-6 h-6 text-amber-300 fill-amber-300" />
            <span className="text-[11px] font-medium text-teal-100 tabular-nums">14.8 MB</span>
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-1 font-display">
              <span className="text-3xl font-bold tabular-nums tracking-tight">10</span>
              <span className="text-xs text-teal-100">সেকেন্ডে রেডি</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-4/5 rounded-full bg-amber-300" />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold font-display leading-snug">{slide.title}</p>
            <p className="text-[11px] text-teal-100/85 mt-0.5">{slide.subtitle}</p>
          </div>
        </div>
      );
    case 'rewards':
      return (
        <div className="relative h-full w-full flex flex-col justify-between p-4 text-white bg-gradient-to-br from-[#052E16] via-[#15803D] to-[#16A34A]">
          <div className="flex items-center justify-between">
            <Trophy className="w-6 h-6 text-amber-300" />
            <span className="text-[11px] font-medium text-green-100 tabular-nums">2026</span>
          </div>
          <div className="my-2 grid grid-cols-3 gap-1.5">
            {['W', '8', '8'].map((ch, idx) => (
              <div
                key={idx}
                className="h-10 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center font-display text-lg font-bold text-amber-200"
              >
                {ch}
              </div>
            ))}
          </div>
          <div>
            <p className="text-sm font-semibold font-display leading-snug">{slide.title}</p>
            <p className="text-[11px] text-green-100/85 mt-0.5">{slide.subtitle}</p>
          </div>
        </div>
      );
    case 'security':
      return (
        <div className="relative h-full w-full flex flex-col justify-between p-4 text-white bg-gradient-to-br from-[#022C22] via-[#047857] to-[#059669]">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-6 h-6 text-emerald-200" />
            <span className="text-[11px] font-medium text-emerald-100">TLS 1.3</span>
          </div>
          <div className="my-2 space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-white/25" />
            <div className="h-2.5 w-full rounded bg-white/15" />
            <div className="h-2.5 w-1/2 rounded bg-emerald-300/40" />
          </div>
          <div>
            <p className="text-sm font-semibold font-display leading-snug">{slide.title}</p>
            <p className="text-[11px] text-emerald-100/85 mt-0.5">{slide.subtitle}</p>
          </div>
        </div>
      );
  }
};

export const PreviewGallery: React.FC<PreviewGalleryProps> = ({ onSelectSlide }) => {
  return (
    <section id="screenshots" className="scroll-mt-20">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[18px] font-semibold text-[#202124] font-display">প্রিভিউ ও স্ক্রিনশট</h2>
        <span className="text-xs text-[#5f6368] tabular-nums">{PREVIEW_SLIDES.length}টি স্লাইড</span>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        {PREVIEW_SLIDES.map((slide) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelectSlide(slide)}
            className="group relative shrink-0 w-[230px] sm:w-[250px] h-[168px] rounded-2xl overflow-hidden text-left border border-[#e8eaed] shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] focus-visible:ring-offset-2 cursor-pointer"
          >
            <SlideGraphic slide={slide} />
          </button>
        ))}
      </div>
    </section>
  );
};

export { SlideGraphic };
