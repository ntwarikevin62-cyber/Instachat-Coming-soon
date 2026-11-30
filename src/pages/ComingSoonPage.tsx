import {ArrowDown, ArrowUp, Menu, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {lazy, Suspense, useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {AmbientShapes} from '../components/AmbientShapes';
import {InstachatLogo} from '../components/InstachatLogo';
import {WaitlistForm} from '../components/WaitlistForm';

const FeatureExplorer = lazy(() =>
  import('../components/FeatureExplorer').then((mod) => ({default: mod.FeatureExplorer})),
);
const FaqAccordion = lazy(() =>
  import('../components/FaqAccordion').then((mod) => ({default: mod.FaqAccordion})),
);
const SocialShare = lazy(() =>
  import('../components/SocialShare').then((mod) => ({default: mod.SocialShare})),
);

function SectionSkeleton({minHeightClass}: {minHeightClass: string}) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-12 ${minHeightClass}`}
    >
      <div className="h-full w-full rounded-2xl border border-white/5 bg-white/[0.02]" />
    </div>
  );
}

export function ComingSoonPage() {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'INSTACHAT — Coming Soon';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    if (sectionId === 'waitlist') {
      const input = document.getElementById('waitlist-email') as HTMLInputElement | null;
      input?.focus({preventScroll: true});
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <div className="relative min-h-dvh w-full bg-black text-white flex flex-col overflow-x-hidden selection:bg-white selection:text-black">
      <AmbientShapes />

      {/* Top Navigation Bar (3-zone contract + responsive mobile menu) */}
      <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-black/55 border-b border-white/[0.07]">
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-10 h-[68px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark */}
          <Link
            to="/"
            aria-label="INSTACHAT home"
            className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-4 focus-visible:ring-offset-black transition-opacity hover:opacity-85 shrink-0"
          >
            <InstachatLogo />
          </Link>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Coming soon page sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-400"
          >
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('features');
              }}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
            >
              Features
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
            >
              FAQ
            </a>
            <a
              href="#share"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('share');
              }}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
            >
              Share
            </a>
            <Link
              to="/"
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded"
            >
              Back to App
            </Link>
          </nav>

          {/* Zone 3: Primary CTA + Mobile drawer toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('waitlist')}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-white text-black font-medium text-xs px-4 py-2 min-h-[38px] hover:bg-neutral-200 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Join Waitlist
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-coming-soon-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-xl border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-coming-soon-nav"
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, height: 0}}
              animate={{opacity: 1, height: 'auto'}}
              exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
              transition={{duration: 0.18, ease: easeCurve}}
              className="md:hidden overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-xl"
            >
              <div className="px-5 py-4 flex flex-col gap-1.5">
                <a
                  href="#features"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('features');
                  }}
                  className="px-3 py-3 rounded-xl text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] min-h-[44px] flex items-center"
                >
                  Features
                </a>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('faq');
                  }}
                  className="px-3 py-3 rounded-xl text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] min-h-[44px] flex items-center"
                >
                  FAQ
                </a>
                <a
                  href="#share"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('share');
                  }}
                  className="px-3 py-3 rounded-xl text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] min-h-[44px] flex items-center"
                >
                  Share
                </a>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-xl text-sm font-medium text-neutral-300 hover:text-white hover:bg-white/[0.05] min-h-[44px] flex items-center"
                >
                  Back to App
                </Link>
                <button
                  type="button"
                  onClick={() => scrollToSection('waitlist')}
                  className="mt-2 w-full rounded-xl bg-white text-black font-medium text-sm px-4 py-3 min-h-[44px] hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Join Waitlist
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col">
        {/* Centered Hero Announcement */}
        <section
          aria-labelledby="coming-soon-heading"
          className="min-h-[calc(100dvh-68px)] flex flex-col items-center justify-center px-5 sm:px-8 py-14 sm:py-20"
        >
          <motion.div
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: easeCurve}}
            className="w-full max-w-[680px] mx-auto text-center"
          >
            <h1
              id="coming-soon-heading"
              className="font-[var(--font-display)] text-[clamp(2.25rem,5.4vw,4.15rem)] font-semibold tracking-[-0.035em] leading-[1.08] text-white [text-wrap:balance]"
            >
              INSTACHAT is coming soon.
            </h1>

            <p className="mt-5 sm:mt-6 text-[15px] sm:text-[17px] leading-[1.65] text-neutral-300/85 max-w-[530px] mx-auto tracking-[0.005em]">
              Something new is being built. Connect, share, chat and discover. Join our waitlist to
              be among the first to experience INSTACHAT.
            </p>

            <WaitlistForm />

            <div className="mt-8 sm:mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => scrollToSection('features')}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-150 py-2 px-3 min-h-[44px] rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <span>Explore upcoming features</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </section>

        {/* Lazy-loaded Feature Explorer */}
        <Suspense fallback={<SectionSkeleton minHeightClass="min-h-[540px]" />}>
          <FeatureExplorer />
        </Suspense>

        {/* Lazy-loaded Interactive FAQ */}
        <Suspense fallback={<SectionSkeleton minHeightClass="min-h-[480px]" />}>
          <FaqAccordion />
        </Suspense>

        {/* Lazy-loaded Social Share & Configurable Links */}
        <Suspense fallback={<SectionSkeleton minHeightClass="min-h-[220px]" />}>
          <SocialShare />
        </Suspense>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 w-full px-6 pb-10 pt-6 border-t border-white/10 text-center">
        <p className="text-xs text-neutral-500 tracking-[0.01em]">
          © 2026 INSTACHAT. All rights reserved.
        </p>
      </footer>

      {/* Floating Scroll-to-Top Control */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 12, scale: 0.94}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 10, scale: 0.94}}
            transition={{duration: 0.18, ease: easeCurve}}
            className="fixed bottom-6 right-6 z-30 inline-flex items-center justify-center h-11 w-11 rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-xl hover:bg-white hover:text-black hover:border-white transition-colors duration-150 cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
