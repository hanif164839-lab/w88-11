import React, { useEffect } from 'react';
import {
  X,
  Check,
  Copy,
  Share2,
  ShieldCheck,
  Lock,
  Database,
  Trash2,
  Star,
} from 'lucide-react';
import { APP_INFO, DATA_SAFETY_ITEMS, PreviewSlide } from '../data/appData';
import { SlideGraphic } from './PreviewGallery';
import { W88Icon } from './W88Icon';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ open, onClose, title, children }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[88vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-5 py-4 bg-white/95 backdrop-blur-sm border-b border-[#e8eaed]">
          <h3 className="text-base font-semibold text-[#202124] font-display">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="w-9 h-9 -mr-1.5 flex items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f1f3f4] hover:text-[#202124] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export const AboutModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => (
  <ModalShell open={open} onClose={onClose} title="এই অ্যাপ সম্পর্কে">
    <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#e8eaed]">
      <W88Icon size="md" />
      <div>
        <p className="text-base font-semibold text-[#202124] font-display">{APP_INFO.name}</p>
        <p className="text-xs text-[#5f6368]">{APP_INFO.category}</p>
      </div>
    </div>

    <div className="space-y-3 text-sm leading-relaxed text-[#3c4043]">
      <p>{APP_INFO.shortAbout}</p>
      {APP_INFO.fullAbout.map((para, idx) => (
        <p key={idx}>{para}</p>
      ))}
    </div>

    <div className="mt-5 pt-4 border-t border-[#e8eaed]">
      <h4 className="text-sm font-semibold text-[#202124] font-display mb-2.5">মূল বৈশিষ্ট্য</h4>
      <ul className="space-y-2">
        {APP_INFO.highlights.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3c4043]">
            <Check className="w-4 h-4 text-[#01875F] shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <dl className="mt-5 pt-4 border-t border-[#e8eaed] grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
      <div>
        <dt className="text-xs text-[#5f6368]">ভার্সন</dt>
        <dd className="font-medium text-[#202124] tabular-nums mt-0.5">{APP_INFO.version}</dd>
      </div>
      <div>
        <dt className="text-xs text-[#5f6368]">আপডেট হয়েছে</dt>
        <dd className="font-medium text-[#202124] tabular-nums mt-0.5">{APP_INFO.updatedDate}</dd>
      </div>
      <div>
        <dt className="text-xs text-[#5f6368]">অ্যাপের সাইজ</dt>
        <dd className="font-medium text-[#202124] tabular-nums mt-0.5">{APP_INFO.size}</dd>
      </div>
      <div>
        <dt className="text-xs text-[#5f6368]">সামঞ্জস্যতা</dt>
        <dd className="font-medium text-[#202124] mt-0.5">{APP_INFO.requiresAndroid}</dd>
      </div>
    </dl>
  </ModalShell>
);

export const DataSafetyModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const renderIcon = (kind: 'share' | 'database' | 'lock' | 'trash') => {
    switch (kind) {
      case 'share':
        return <Share2 className="w-5 h-5 text-[#5f6368] shrink-0" />;
      case 'database':
        return <Database className="w-5 h-5 text-[#5f6368] shrink-0" />;
      case 'lock':
        return <Lock className="w-5 h-5 text-[#5f6368] shrink-0" />;
      case 'trash':
        return <Trash2 className="w-5 h-5 text-[#5f6368] shrink-0" />;
    }
  };

  return (
    <ModalShell open={open} onClose={onClose} title="ডাটা সুরক্ষা">
      <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#e6f4ea] text-[#0b5336] mb-4">
        <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5 text-[#01875F]" />
        <p className="text-xs leading-relaxed">
          {APP_INFO.verifyText} — এই অ্যাপটি আধুনিক নিরাপত্তা মানদণ্ড অনুসরণ করে এবং এর তথ্য সুরক্ষা নীতি নিয়মিত পর্যালোচনা করা হয়।
        </p>
      </div>

      <p className="text-sm text-[#5f6368] leading-relaxed mb-5">{APP_INFO.dataSafetyIntro}</p>

      <div className="divide-y divide-[#e8eaed] border border-[#e8eaed] rounded-xl overflow-hidden">
        {DATA_SAFETY_ITEMS.map((item) => (
          <div key={item.id} className="flex items-start gap-3.5 p-4 bg-white">
            <div className="mt-0.5">{renderIcon(item.icon)}</div>
            <div>
              <h4 className="text-sm font-medium text-[#202124]">{item.title}</h4>
              <p className="text-xs text-[#5f6368] leading-relaxed mt-1">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

export const ShareModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onCopied: () => void;
}> = ({ open, onClose, onCopied }) => {
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://w88.app';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    onCopied();
    onClose();
  };

  return (
    <ModalShell open={open} onClose={onClose} title="শেয়ার করুন">
      <div className="flex items-center gap-3.5 mb-5">
        <W88Icon size="md" />
        <div>
          <p className="text-sm font-semibold text-[#202124] font-display">{APP_INFO.name}</p>
          <p className="text-xs text-[#5f6368]">বন্ধুদের সাথে অ্যাপের লিংক শেয়ার করুন</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2 pl-3.5 rounded-xl bg-[#f8f9fa] border border-[#e8eaed]">
        <span className="text-xs text-[#3c4043] truncate flex-1">{shareUrl}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#01875F] hover:bg-[#017351] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" />
          কপি করুন
        </button>
      </div>
    </ModalShell>
  );
};

export const SlidePreviewModal: React.FC<{
  slide: PreviewSlide | null;
  onClose: () => void;
}> = ({ slide, onClose }) => (
  <ModalShell open={Boolean(slide)} onClose={onClose} title={slide?.title ?? 'প্রিভিউ'}>
    {slide && (
      <div>
        <div className="w-full h-[260px] rounded-2xl overflow-hidden border border-[#e8eaed]">
          <SlideGraphic slide={slide} />
        </div>
        <p className="text-sm text-[#5f6368] mt-4 leading-relaxed">{slide.subtitle}</p>
      </div>
    )}
  </ModalShell>
);

export const WriteReviewModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSubmit: (author: string, rating: number, text: string) => void;
}> = ({ open, onClose, onSubmit }) => {
  const [author, setAuthor] = React.useState('');
  const [rating, setRating] = React.useState(5);
  const [text, setText] = React.useState('');
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }
    if (text.trim().length < 8) {
      setError('অনুগ্রহ করে অন্তত ৮ অক্ষরের একটি মন্তব্য লিখুন।');
      return;
    }
    setError('');
    onSubmit(author.trim(), rating, text.trim());
    setAuthor('');
    setRating(5);
    setText('');
    onClose();
  };

  return (
    <ModalShell open={open} onClose={onClose} title="রিভিউ লিখুন">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-[#5f6368] mb-2">আপনার রেটিং</label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} স্টার`}
                className="p-1.5 rounded-lg hover:bg-[#f1f3f4] transition-colors cursor-pointer"
              >
                <Star
                  className={`w-7 h-7 transition-colors ${
                    star <= rating
                      ? 'text-[#01875F] fill-[#01875F]'
                      : 'text-[#dadce0]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="review-author" className="block text-xs font-medium text-[#5f6368] mb-1.5">
            আপনার নাম
          </label>
          <input
            id="review-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="যেমন: মেহেদী হাসান"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#dadce0] focus:outline-none focus:border-[#01875F] focus:ring-2 focus:ring-[#01875F]/15"
          />
        </div>

        <div>
          <label htmlFor="review-text" className="block text-xs font-medium text-[#5f6368] mb-1.5">
            মতামত
          </label>
          <textarea
            id="review-text"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="W88 অ্যাপটি আপনার কেমন লেগেছে লিখুন..."
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#dadce0] focus:outline-none focus:border-[#01875F] focus:ring-2 focus:ring-[#01875F]/15 resize-none"
          />
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#5f6368] hover:bg-[#f1f3f4] rounded-lg transition-colors cursor-pointer"
          >
            বাতিল
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-sm font-medium text-white bg-[#01875F] hover:bg-[#017351] rounded-lg transition-colors cursor-pointer"
          >
            পোস্ট করুন
          </button>
        </div>
      </form>
    </ModalShell>
  );
};
