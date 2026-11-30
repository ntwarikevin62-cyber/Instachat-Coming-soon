import {
  ChevronDown,
  CircleDot,
  MessageSquareText,
  Radio,
  Send,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useState} from 'react';

type FeatureCategory = 'all' | 'social' | 'messaging' | 'live';

interface FeatureItem {
  id: string;
  title: string;
  category: Exclude<FeatureCategory, 'all'>;
  statusLabel: string;
  summary: string;
  details: string;
  icon: LucideIcon;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'social-posts',
    title: 'Social posts',
    category: 'social',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Share updates, media, and conversations with your network.',
    details:
      'Compose rich posts with photos and concise commentary, discover voices across your circles, and engage in focused comment threads without algorithmic clutter.',
    icon: MessageSquareText,
  },
  {
    id: 'stories',
    title: 'Stories',
    category: 'social',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Lightweight moments that stay personal and ephemeral.',
    details:
      'Capture quick daily highlights and behind-the-scenes clips for friends and followers with straightforward audience visibility controls.',
    icon: CircleDot,
  },
  {
    id: 'direct-messages',
    title: 'Direct messages',
    category: 'messaging',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Fast one-on-one conversations built for daily communication.',
    details:
      'Send text, reactions, and media in responsive real-time threads engineered for clarity across desktop and mobile screens.',
    icon: Send,
  },
  {
    id: 'audio-video-calls',
    title: 'Audio and video calls',
    category: 'live',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Voice and video conversations directly inside INSTACHAT.',
    details:
      'Planned support for real-time audio and video calling so you can move seamlessly from a direct chat into a face-to-face call.',
    icon: Video,
  },
  {
    id: 'groups',
    title: 'Groups',
    category: 'messaging',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Dedicated spaces for communities, teams, and friend circles.',
    details:
      'Organize ongoing discussions with shared group threads, member management, and focused notifications tailored to each community.',
    icon: Users,
  },
  {
    id: 'live-streaming',
    title: 'Live streaming',
    category: 'live',
    statusLabel: 'Upcoming · Planned for launch',
    summary: 'Broadcast live moments with real-time audience chat.',
    details:
      'Host live interactive sessions where viewers can join in real time, react, and participate alongside your broadcast.',
    icon: Radio,
  },
];

const FILTER_TABS: Array<{id: FeatureCategory; label: string}> = [
  {id: 'all', label: 'All features'},
  {id: 'social', label: 'Social'},
  {id: 'messaging', label: 'Messaging'},
  {id: 'live', label: 'Calls & Live'},
];

export function FeatureExplorer() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<FeatureCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('social-posts');

  const visibleFeatures =
    activeCategory === 'all'
      ? FEATURES
      : FEATURES.filter((feature) => feature.category === activeCategory);

  const toggleFeature = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative z-10 w-full max-w-[1040px] mx-auto px-5 sm:px-8 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-neutral-400">
            Roadmap preview
          </p>
          <h2
            id="features-heading"
            className="mt-2.5 font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]"
          >
            What is being built for INSTACHAT
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutral-400">
            These capabilities are currently in development for upcoming releases. Today, early
            waitlist registration is open above while core social features are being prepared.
          </p>
        </div>

        {/* Interactive filter bar (functional buttons) */}
        <div
          role="tablist"
          aria-label="Filter upcoming INSTACHAT features"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white/[0.04] border border-white/10 p-1 self-start"
        >
          {FILTER_TABS.map((tab) => {
            const selected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  selected
                    ? 'bg-white text-black'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {visibleFeatures.map((feature) => {
          const Icon = feature.icon;
          const isExpanded = expandedId === feature.id;
          const panelId = `feature-panel-${feature.id}`;

          return (
            <motion.article
              key={feature.id}
              layout={!prefersReducedMotion}
              whileHover={prefersReducedMotion ? undefined : {y: -3}}
              transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
              className={`rounded-2xl border transition-colors duration-150 bg-white/[0.03] backdrop-blur-md ${
                isExpanded
                  ? 'border-white/30 bg-white/[0.05]'
                  : 'border-white/10 hover:border-white/25 hover:bg-white/[0.045]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => toggleFeature(feature.id)}
                className="w-full text-left p-5 sm:p-6 flex flex-col gap-4 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white shrink-0">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-neutral-400 shrink-0 mt-1 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-white' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="text-xs text-neutral-500">{feature.statusLabel}</p>
                  <h3 className="mt-1 font-[var(--font-display)] text-lg font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{feature.summary}</p>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={panelId}
                    initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
                    transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 border-t border-white/10 mt-0">
                      <p className="pt-4 text-[13px] sm:text-sm leading-relaxed text-neutral-300">
                        {feature.details}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
