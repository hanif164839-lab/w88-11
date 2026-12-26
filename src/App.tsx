import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Database,
  Lock,
  Share2,
  ShieldCheck,
  Star,
  ThumbsUp,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  APP_INFO,
  DATA_SAFETY_ITEMS,
  INITIAL_REVIEWS,
  PreviewSlide,
  RATING_BREAKDOWN,
  ReviewItem,
} from './data/appData';
import { W88Icon } from './components/W88Icon';
import { PreviewGallery } from './components/PreviewGallery';
import {
  AboutModal,
  DataSafetyModal,
  ShareModal,
  SlidePreviewModal,
  WriteReviewModal,
} from './components/Modals';

type InstallState = 'idle' | 'downloading' | 'installed';

const WISHLIST_KEY = 'w88_wishlist_saved';
const REVIEWS_KEY = 'w88_user_reviews';
const HELPFUL_KEY = 'w88_helpful_reviews';

export default function App() {
  const [installState, setInstallState] = useState<InstallState>('idle');
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const [wishlisted, setWishlisted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WISHLIST_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [reviews, setReviews] = useState<ReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ReviewItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...INITIAL_REVIEWS];
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [helpfulIds, setHelpfulIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(HELPFUL_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [reviewFilter, setReviewFilter] = useState<number | 'all'>('all');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [safetyOpen, setSafetyOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState<PreviewSlide | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const startInstall = () => {
    if (installState === 'downloading') return;
    if (installState === 'installed') {
      showToast('W88 অ্যাপটি ডেমো মোডে প্রস্তুত আছে।');
      return;
    }

    setInstallState('downloading');
    setProgress(4);

    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.floor(Math.random() * 14) + 9);
        if (next >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          timerRef.current = null;
          setInstallState('installed');
          showToast('W88 সফলভাবে ডাউনলোড হয়েছে!');
          return 100;
        }
        return next;
      });
    }, 320);
  };

  const cancelInstall = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setInstallState('idle');
    setProgress(0);
    showToast('ডাউনলোড বাতিল করা হয়েছে।');
  };

  const toggleWishlist = () => {
    const next = !wishlisted;
    setWishlisted(next);
    try {
      localStorage.setItem(WISHLIST_KEY, String(next));
    } catch {
      // ignore
    }
    showToast(
      next ? 'ইচ্ছেতালিকায় যোগ করা হয়েছে।' : 'ইচ্ছেতালিকা থেকে সরানো হয়েছে।'
    );
  };

  const handleToggleHelpful = (id: string) => {
    const already = helpfulIds.includes(id);
    const updatedIds = already
      ? helpfulIds.filter((item) => item !== id)
      : [...helpfulIds, id];
    setHelpfulIds(updatedIds);
    try {
      localStorage.setItem(HELPFUL_KEY, JSON.stringify(updatedIds));
    } catch {
      // ignore
    }
    setReviews((prev) =>
      prev.map((rev) =>
        rev.id === id
          ? { ...rev, helpfulCount: rev.helpfulCount + (already ? -1 : 1) }
          : rev
      )
    );
  };

  const handleAddReview = (author: string, rating: number, text: string) => {
    const newRev: ReviewItem = {
      id: `user-${Date.now()}`,
      author,
      initials: author.slice(0, 2),
      avatarBg: 'bg-[#01875F]',
      rating,
      date: 'এইমাত্র',
      text,
      helpfulCount: 0,
    };
    const nextReviews = [newRev, ...reviews];
    setReviews(nextReviews);
    try {
      const userOnly = nextReviews.filter((r) => r.id.startsWith('user-'));
      localStorage.setItem(REVIEWS_KEY, JSON.stringify(userOnly));
    } catch {
      // ignore
    }
    setReviewFilter('all');
    showToast('আপনার রিভিউ পোস্ট করা হয়েছে। ধন্যবাদ!');
  };

  const handleShareClick = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'W88',
          text: 'W88 অ্যাপটি দেখুন ও দ্রুত ডাউনলোড করুন।',
          url: window.location.href,
        });
        return;
      } catch {
        // fallback to modal if user cancels or share unavailable
      }
    }
    setShareOpen(true);
  };

  const filteredReviews =
    reviewFilter === 'all'
      ? reviews
      : reviews.filter((rev) => rev.rating === reviewFilter);

  const renderSafetyIcon = (icon: 'share' | 'database' | 'lock' | 'trash') => {
    switch (icon) {
      case 'share':
        return <Share2 className="w-[18px] h-[18px] text-[#5f6368] shrink-0" />;
      case 'database':
        return <Database className="w-[18px] h-[18px] text-[#5f6368] shrink-0" />;
      case 'lock':
        return <Lock className="w-[18px] h-[18px] text-[#5f6368] shrink-0" />;
      case 'trash':
        return <Trash2 className="w-[18px] h-[18px] text-[#5f6368] shrink-0" />;
    }
  };

  const downloadedMb = ((progress / 100) * 14.8).toFixed(1);

  return (
    <div className="min-h-screen bg-white text-[#202124]">
      {/* Desktop Top Bar (3-zone contract: wordmark — 4 links — 1 primary CTA) */}
      <header className="hidden md:block sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#e8eaed]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-xl font-bold tracking-tight text-[#202124] font-display whitespace-nowrap shrink-0"
          >
            W88
          </a>

          <nav
            aria-label="প্রধান নেভিগেশন"
            className="flex items-center gap-7 text-sm font-medium text-[#5f6368]"
          >
            <a
              href="#overview"
              className="hover:text-[#01875F] transition-colors whitespace-nowrap shrink-0"
            >
              ওভারভিউ
            </a>
            <a
              href="#about"
              className="hover:text-[#01875F] transition-colors whitespace-nowrap shrink-0"
            >
              বিস্তারিত
            </a>
            <a
              href="#safety"
              className="hover:text-[#01875F] transition-colors whitespace-nowrap shrink-0"
            >
              ডাটা সুরক্ষা
            </a>
            <a
              href="#reviews"
              className="hover:text-[#01875F] transition-colors whitespace-nowrap shrink-0"
            >
              রিভিউ
            </a>
          </nav>

          <button
            type="button"
            onClick={startInstall}
            className="px-5 py-2 text-sm font-medium text-white bg-[#01875F] hover:bg-[#017351] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {installState === 'downloading'
              ? `${progress}% হচ্ছে...`
              : installState === 'installed'
              ? 'ইনস্টলড'
              : 'ইনস্টল করুন'}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 md:pt-10 pb-16">
        {/* Hero App Overview Section — mirrors the reference screenshot on mobile */}
        <section id="overview" className="scroll-mt-20">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-10">
            <div className="flex-1 min-w-0">
              {/* App Identity Row */}
              <div className="flex items-start gap-5 sm:gap-6">
                <W88Icon size="lg" className="sm:w-20 sm:h-20 lg:w-24 lg:h-24" />

                <div className="min-w-0 pt-0.5">
                  <h1 className="text-[24px] sm:text-[32px] lg:text-[40px] font-bold text-[#202124] font-display leading-tight tracking-tight">
                    {APP_INFO.name}
                  </h1>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      setAboutOpen(true);
                    }}
                    className="inline-block text-[16px] sm:text-[18px] font-medium text-[#01875F] hover:underline mt-0.5"
                  >
                    {APP_INFO.developer}
                  </a>
                  <p className="flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-[#5f6368] mt-1">
                    <ShieldCheck className="w-4 h-4 text-[#01875F] shrink-0" />
                    <span>{APP_INFO.verifyText}</span>
                  </p>
                </div>
              </div>

              {/* 3-Column Metrics Row matching screenshot */}
              <div className="mt-6 sm:mt-7 grid grid-cols-3 divide-x divide-[#e8eaed] max-w-md sm:max-w-lg">
                <div className="pr-3 sm:pr-5 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1 text-[16px] sm:text-[18px] font-semibold text-[#202124] tabular-nums">
                    <span>{APP_INFO.rating}</span>
                    <Star className="w-3.5 h-3.5 fill-[#202124] text-[#202124]" />
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-[#5f6368] mt-0.5 whitespace-nowrap">
                    {APP_INFO.reviewCount} রিভিউ
                  </p>
                </div>

                <div className="px-3 sm:px-5 text-center sm:text-left">
                  <div className="text-[16px] sm:text-[18px] font-semibold text-[#202124] tabular-nums">
                    {APP_INFO.downloads}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-[#5f6368] mt-0.5 whitespace-nowrap">
                    ডাউনলোড
                  </p>
                </div>

                <div className="pl-3 sm:pl-5 text-center sm:text-left">
                  <div className="inline-flex items-center justify-center text-[15px] sm:text-[17px] font-semibold text-[#202124] tabular-nums">
                    {APP_INFO.ageRating}
                  </div>
                  <p className="text-[12px] sm:text-[13px] text-[#5f6368] mt-0.5 whitespace-nowrap">
                    {APP_INFO.ageRating} এর জন্য রেটেড
                  </p>
                </div>
              </div>

              {/* Primary Install CTA Button */}
              <div className="mt-6 sm:mt-7 max-w-md sm:max-w-lg">
                {installState === 'idle' && (
                  <button
                    type="button"
                    onClick={startInstall}
                    className="group relative w-full min-h-[58px] px-6 py-3 rounded-[10px] bg-[#01875F] hover:bg-[#017351] active:scale-[0.99] text-white transition-all duration-150 overflow-hidden shadow-[0_2px_8px_rgba(1,135,95,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] focus-visible:ring-offset-2 cursor-pointer"
                  >
                    <span className="flex items-center justify-center gap-1.5 text-[15px] sm:text-[16px] font-semibold font-display leading-snug">
                      <Zap className="w-4 h-4 text-[#fde047] fill-[#fde047] shrink-0" />
                      <span>দ্রুত ইনস্টলেশন</span>
                    </span>
                    <span className="block text-[12px] sm:text-[13px] text-white/95 font-normal mt-0.5 leading-snug">
                      10 সেকেন্ডের মধ্যে ডাউনলোড করুন
                    </span>
                  </button>
                )}

                {installState === 'downloading' && (
                  <div className="w-full min-h-[58px] px-4 py-3 rounded-[10px] border border-[#01875F]/35 bg-[#e6f4ea]/60 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between text-xs font-medium text-[#0b5336] mb-1.5 tabular-nums">
                        <span>ডাউনলোড হচ্ছে... {progress}%</span>
                        <span>{downloadedMb} / 14.8 MB</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#cce8d8] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#01875F] transition-all duration-300 ease-out"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={cancelInstall}
                      aria-label="ডাউনলোড বাতিল করুন"
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[#0b5336] hover:bg-[#01875F]/15 transition-colors shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {installState === 'installed' && (
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setInstallState('idle');
                        setProgress(0);
                      }}
                      className="flex-1 min-h-[48px] px-4 py-2.5 rounded-[10px] border border-[#dadce0] bg-white hover:bg-[#f8f9fa] text-[#01875F] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                    >
                      পুনরায় ডাউনলোড
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('W88 অ্যাপটি প্রস্তুত (ডেমো প্রিভিউ)।')}
                      className="flex-1 min-h-[48px] px-4 py-2.5 rounded-[10px] bg-[#01875F] hover:bg-[#017351] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      ওপেন করুন
                    </button>
                  </div>
                )}
              </div>

              {/* Share & Add to Wishlist Row matching screenshot */}
              <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-6 sm:gap-8 max-w-md sm:max-w-lg">
                <button
                  type="button"
                  onClick={handleShareClick}
                  className="inline-flex items-center gap-2 min-h-[44px] px-2 text-[14px] sm:text-[15px] font-medium text-[#01875F] hover:text-[#017351] rounded-lg hover:bg-[#e6f4ea]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Share2 className="w-[18px] h-[18px] text-[#202124]" />
                  <span>শেয়ার করুন</span>
                </button>

                <button
                  type="button"
                  onClick={toggleWishlist}
                  className="inline-flex items-center gap-2 min-h-[44px] px-2 text-[14px] sm:text-[15px] font-medium text-[#01875F] hover:text-[#017351] rounded-lg hover:bg-[#e6f4ea]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {wishlisted ? (
                    <BookmarkCheck className="w-[18px] h-[18px] text-[#01875F]" />
                  ) : (
                    <BookmarkPlus className="w-[18px] h-[18px] text-[#202124]" />
                  )}
                  <span>
                    {wishlisted ? 'ইচ্ছেতালিকায় যোগ হয়েছে' : 'ইচ্ছেতালিকায় যোগ করুন'}
                  </span>
                </button>
              </div>
            </div>

            {/* Desktop Spotlight Card for visual balance at 1440px */}
            <aside className="hidden lg:block w-[360px] shrink-0 rounded-2xl overflow-hidden border border-[#e8eaed] bg-gradient-to-br from-[#022C1D] via-[#015D40] to-[#01875F] text-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-100/90">
                  অফিসিয়াল রিলিজ · ২০২৬
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald-200" />
              </div>
              <div className="mt-6 flex items-center gap-4">
                <W88Icon size="md" />
                <div>
                  <p className="text-xl font-bold font-display">W88</p>
                  <p className="text-xs text-emerald-100/85 tabular-nums">
                    ভার্সন {APP_INFO.version} · {APP_INFO.size}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-emerald-50/90">
                হালকা ও দ্রুত মোবাইল অভিজ্ঞতা। কম ডাটা খরচে নিরাপদ ও মসৃণভাবে ব্যবহার করুন।
              </p>
              <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-emerald-100/70 block">আপডেট</span>
                  <span className="font-medium tabular-nums mt-0.5 block">
                    {APP_INFO.updatedDate}
                  </span>
                </div>
                <div>
                  <span className="text-emerald-100/70 block">প্রয়োজন</span>
                  <span className="font-medium mt-0.5 block">Android 7.0+</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Main Content Grid: single column on mobile matching screenshot order, 2 columns on desktop */}
        <div className="mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-8 space-y-8 sm:space-y-10">
            {/* About this app — matches screenshot order directly below Share/Wishlist */}
            <section id="about" className="scroll-mt-20">
              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="w-full flex items-center justify-between text-left group py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] rounded-lg"
              >
                <h2 className="text-[19px] sm:text-[21px] font-semibold text-[#202124] font-display">
                  এই অ্যাপ সম্পর্কে
                </h2>
                <span className="w-9 h-9 -mr-1.5 rounded-full flex items-center justify-center text-[#5f6368] group-hover:bg-[#f1f3f4] group-hover:text-[#202124] transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>

              <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5f6368] max-w-[68ch]">
                {APP_INFO.shortAbout}
              </p>

              <div className="mt-5">
                <p className="text-[14px] sm:text-[15px] font-semibold text-[#202124] font-display">
                  আপডেট হয়েছে
                </p>
                <p className="text-[13.5px] sm:text-[14px] text-[#5f6368] tabular-nums mt-0.5">
                  {APP_INFO.updatedDate}
                </p>
              </div>
            </section>

            {/* Data Safety — matches screenshot directly below Updated on */}
            <section id="safety" className="scroll-mt-20">
              <button
                type="button"
                onClick={() => setSafetyOpen(true)}
                className="w-full flex items-center justify-between text-left group py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] rounded-lg"
              >
                <h2 className="text-[19px] sm:text-[21px] font-semibold text-[#202124] font-display">
                  ডাটা সুরক্ষা
                </h2>
                <span className="w-9 h-9 -mr-1.5 rounded-full flex items-center justify-center text-[#5f6368] group-hover:bg-[#f1f3f4] group-hover:text-[#202124] transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>

              <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#5f6368] max-w-[68ch]">
                {APP_INFO.dataSafetyIntro}
              </p>

              <div className="mt-4 rounded-xl border border-[#dadce0] p-4 sm:p-5 space-y-4">
                {DATA_SAFETY_ITEMS.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-start gap-3.5">
                    <div className="mt-0.5">{renderSafetyIcon(item.icon)}</div>
                    <div className="min-w-0">
                      <p className="text-[14px] font-medium text-[#3c4043]">{item.title}</p>
                      <p className="text-[12.5px] text-[#5f6368] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setSafetyOpen(true)}
                  className="text-[13.5px] font-medium text-[#01875F] hover:underline pt-1 inline-block cursor-pointer"
                >
                  বিস্তারিত দেখুন
                </button>
              </div>
            </section>

            {/* Preview & Screenshots Carousel */}
            <PreviewGallery onSelectSlide={(slide) => setActiveSlide(slide)} />

            {/* Ratings & Reviews Section */}
            <section id="reviews" className="scroll-mt-20 pt-2">
              <div className="flex items-center justify-between gap-4 mb-5">
                <h2 className="text-[19px] sm:text-[21px] font-semibold text-[#202124] font-display">
                  রেটিং ও রিভিউ
                </h2>
                <button
                  type="button"
                  onClick={() => setWriteReviewOpen(true)}
                  className="px-4 py-2 text-xs sm:text-sm font-medium text-[#01875F] border border-[#dadce0] hover:bg-[#e6f4ea]/60 hover:border-[#01875F]/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  রিভিউ লিখুন
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pb-6 border-b border-[#e8eaed]">
                <div className="sm:col-span-4">
                  <div className="text-[48px] font-semibold text-[#202124] font-display leading-none tabular-nums">
                    {APP_INFO.rating}
                  </div>
                  <div className="flex items-center gap-0.5 mt-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className="w-4 h-4 text-[#01875F] fill-[#01875F]"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#5f6368] mt-1.5 tabular-nums">
                    {APP_INFO.reviewCount} রিভিউ
                  </p>
                </div>

                <div className="sm:col-span-8 space-y-1.5">
                  {RATING_BREAKDOWN.map((row) => (
                    <div key={row.stars} className="flex items-center gap-3">
                      <span className="text-xs text-[#5f6368] w-3 text-right tabular-nums">
                        {row.stars}
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#f1f3f4] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#01875F]"
                          style={{ width: `${row.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Filter Tabs */}
              <div className="flex items-center gap-1 p-1 bg-[#f1f3f4] rounded-lg w-fit mt-5 mb-5">
                {(
                  [
                    { label: 'সব রিভিউ', value: 'all' },
                    { label: '5 স্টার', value: 5 },
                    { label: '4 স্টার', value: 4 },
                  ] as const
                ).map((tab) => {
                  const active = reviewFilter === tab.value;
                  return (
                    <button
                      key={String(tab.value)}
                      type="button"
                      onClick={() => setReviewFilter(tab.value)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#202124] shadow-xs'
                          : 'text-[#5f6368] hover:text-[#202124]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="divide-y divide-[#e8eaed]">
                {filteredReviews.length === 0 ? (
                  <p className="py-8 text-sm text-[#5f6368] text-center">
                    এই ক্যাটাগরিতে এখনো কোনো রিভিউ নেই।
                  </p>
                ) : (
                  filteredReviews.map((review) => {
                    const isHelpful = helpfulIds.includes(review.id);
                    return (
                      <article key={review.id} className="py-5 first:pt-1">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full ${review.avatarBg} text-white text-xs font-semibold flex items-center justify-center shrink-0`}
                          >
                            {review.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#202124] truncate">
                              {review.author}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5 text-xs text-[#5f6368]">
                              <span
                                className="inline-flex items-center gap-0.5"
                                aria-label={`${review.rating} স্টার`}
                              >
                                {[1, 2, 3, 4, 5].map((n) => (
                                  <Star
                                    key={n}
                                    className={`w-3 h-3 ${
                                      n <= review.rating
                                        ? 'text-[#01875F] fill-[#01875F]'
                                        : 'text-[#dadce0]'
                                    }`}
                                  />
                                ))}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">{review.date}</span>
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-[14px] leading-relaxed text-[#3c4043]">
                          {review.text}
                        </p>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <span className="text-xs text-[#5f6368] tabular-nums">
                            {review.helpfulCount} জন এটিকে সহায়ক বলেছেন
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleHelpful(review.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              isHelpful
                                ? 'bg-[#e6f4ea] border-[#01875F]/30 text-[#01875F]'
                                : 'bg-white border-[#dadce0] text-[#5f6368] hover:bg-[#f8f9fa]'
                            }`}
                          >
                            <ThumbsUp className="w-3.5 h-3.5" />
                            সহায়ক
                          </button>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </section>
          </div>

          {/* Right Sidebar — Desktop sticky info panel, stacked nicely on mobile */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-[#e8eaed] p-5 sm:p-6 bg-[#f8f9fa]/60">
              <h3 className="text-[16px] font-semibold text-[#202124] font-display mb-4">
                অ্যাপের তথ্য
              </h3>
              <dl className="divide-y divide-[#e8eaed] text-sm">
                <div className="py-3 flex items-center justify-between gap-4 first:pt-0">
                  <dt className="text-[#5f6368]">অ্যাপের নাম</dt>
                  <dd className="font-medium text-[#202124]">{APP_INFO.name}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5f6368]">ভার্সন</dt>
                  <dd className="font-medium text-[#202124] tabular-nums">{APP_INFO.version}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5f6368]">সাইজ</dt>
                  <dd className="font-medium text-[#202124] tabular-nums">{APP_INFO.size}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5f6368]">আপডেট</dt>
                  <dd className="font-medium text-[#202124] tabular-nums">{APP_INFO.updatedDate}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#5f6368]">বয়সসীমা</dt>
                  <dd className="font-medium text-[#202124] tabular-nums">{APP_INFO.ageRating}</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4 last:pb-0">
                  <dt className="text-[#5f6368]">সামঞ্জস্যতা</dt>
                  <dd className="font-medium text-[#202124]">Android 7.0+</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={startInstall}
                className="mt-5 w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#01875F] hover:bg-[#017351] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4 text-[#fde047] fill-[#fde047]" />
                {installState === 'installed' ? 'ডাউনলোড সম্পন্ন' : 'এখনই ইনস্টল করুন'}
              </button>
            </div>
          </aside>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e8eaed] bg-[#f8f9fa]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5f6368]">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#202124] font-display">W88</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 W88</span>
            <span aria-hidden="true">·</span>
            <span>18+ এর জন্য রেটেড</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setAboutOpen(true)}
              className="hover:text-[#01875F] transition-colors cursor-pointer"
            >
              অ্যাপ সম্পর্কে
            </button>
            <button
              type="button"
              onClick={() => setSafetyOpen(true)}
              className="hover:text-[#01875F] transition-colors cursor-pointer"
            >
              ডাটা সুরক্ষা
            </button>
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="hover:text-[#01875F] transition-colors cursor-pointer"
            >
              শেয়ার করুন
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
      <DataSafetyModal open={safetyOpen} onClose={() => setSafetyOpen(false)} />
      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        onCopied={() => showToast('লিংক কপি করা হয়েছে!')}
      />
      <SlidePreviewModal slide={activeSlide} onClose={() => setActiveSlide(null)} />
      <WriteReviewModal
        open={writeReviewOpen}
        onClose={() => setWriteReviewOpen(false)}
        onSubmit={handleAddReview}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#202124] text-white text-sm font-medium shadow-xl whitespace-nowrap max-w-[92vw] truncate animate-modal-in"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
