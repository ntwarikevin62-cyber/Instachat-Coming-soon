import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {InstachatLogo} from '../components/InstachatLogo';

/**
 * Preserved root route (`/`) for the INSTACHAT application.
 * Kept separate from `/coming-soon` with zero automatic redirect.
 */
export function HomePage() {
  return (
    <div className="min-h-dvh bg-neutral-950 text-white flex flex-col justify-between">
      <header className="w-full max-w-[1200px] mx-auto px-6 sm:px-10 py-6 flex items-center justify-between gap-8 border-b border-white/10">
        <Link to="/" className="inline-flex items-center">
          <InstachatLogo />
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 text-sm text-neutral-400">
          <Link to="/" className="text-white font-medium whitespace-nowrap shrink-0">
            Home
          </Link>
          <Link
            to="/coming-soon"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Coming Soon
          </Link>
        </nav>

        <Link
          to="/coming-soon"
          className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-4 py-2 text-xs sm:text-sm font-medium hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
        >
          <span>Join Waitlist</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-xl w-full text-center">
          <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            INSTACHAT Workspace
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
            The main INSTACHAT application route remains active at <code className="text-neutral-200">/</code> without
            redirection. Visit the separate launch announcement and waitlist page at{' '}
            <code className="text-neutral-200">/coming-soon</code>.
          </p>
          <div className="mt-8 flex items-center justify-center">
            <Link
              to="/coming-soon"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-white hover:bg-white/[0.1] transition-colors whitespace-nowrap"
            >
              <span>Open /coming-soon</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>

      <footer className="w-full px-6 py-6 text-center border-t border-white/10">
        <p className="text-xs text-neutral-500">© 2026 INSTACHAT. All rights reserved.</p>
      </footer>
    </div>
  );
}
