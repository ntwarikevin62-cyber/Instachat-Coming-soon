import {Check, Copy, ExternalLink, Share2} from 'lucide-react';
import {useEffect, useState} from 'react';

interface SocialLinkConfig {
  id: string;
  label: string;
  url: string;
}

const env = (import.meta as {env?: Record<string, string | undefined>}).env;

function sanitizeExternalHttpUrl(rawUrl?: string): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function getConfiguredSocialLinks(): SocialLinkConfig[] {
  const candidates: Array<{id: string; label: string; raw?: string}> = [
    {id: 'x', label: 'X', raw: env?.VITE_SOCIAL_X_URL},
    {id: 'instagram', label: 'Instagram', raw: env?.VITE_SOCIAL_INSTAGRAM_URL},
    {id: 'discord', label: 'Discord', raw: env?.VITE_SOCIAL_DISCORD_URL},
  ];

  return candidates.reduce<SocialLinkConfig[]>((acc, item) => {
    const safeUrl = sanitizeExternalHttpUrl(item.raw);
    if (safeUrl) {
      acc.push({id: item.id, label: item.label, url: safeUrl});
    }
    return acc;
  }, []);
}

export function SocialShare() {
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const configuredSocialLinks = getConfiguredSocialLinks();

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const getShareUrl = () => {
    if (typeof window === 'undefined') return '/coming-soon';
    return window.location.href;
  };

  const handleCopyLink = async () => {
    const url = getShareUrl();
    setShareFeedback(null);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = url;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
    } catch {
      setShareFeedback('Could not copy automatically. Please copy the address bar URL.');
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    setShareFeedback(null);
    try {
      await navigator.share({
        title: 'INSTACHAT — Coming Soon',
        text: 'Join the INSTACHAT waitlist to connect, share, chat and discover.',
        url: getShareUrl(),
      });
      setShareFeedback('Shared successfully.');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      setShareFeedback('Unable to open the device share dialog. Try copying the link instead.');
    }
  };

  return (
    <section
      id="share"
      aria-labelledby="share-heading"
      className="relative z-10 w-full max-w-[780px] mx-auto px-5 sm:px-8 py-12 sm:py-16 scroll-mt-20"
    >
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md px-6 py-8 sm:px-8 sm:py-9 text-center">
        <h2
          id="share-heading"
          className="font-[var(--font-display)] text-xl sm:text-2xl font-semibold tracking-tight text-white"
        >
          Share INSTACHAT
        </h2>
        <p className="mt-2 text-sm text-neutral-400 max-w-md mx-auto">
          Invite friends to reserve an early spot on the waitlist.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black font-medium text-sm px-5 py-2.5 min-h-[44px] hover:bg-neutral-200 active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Share page</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyLink}
            aria-live="polite"
            className={`inline-flex items-center justify-center gap-2 rounded-xl border font-medium text-sm px-5 py-2.5 min-h-[44px] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
              copied
                ? 'border-emerald-400/40 bg-emerald-950/30 text-emerald-300'
                : 'border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.09] hover:border-white/30'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>

          {configuredSocialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] text-neutral-200 hover:text-white hover:bg-white/[0.09] hover:border-white/30 font-medium text-sm px-4 py-2.5 min-h-[44px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>{social.label}</span>
              <ExternalLink className="h-3.5 w-3.5 text-neutral-400" aria-hidden="true" />
            </a>
          ))}
        </div>

        {shareFeedback && (
          <p role="status" aria-live="polite" className="mt-3 text-xs text-neutral-400">
            {shareFeedback}
          </p>
        )}
      </div>
    </section>
  );
}
