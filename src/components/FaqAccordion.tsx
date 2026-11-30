import {ChevronDown} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import React, {useRef, useState} from 'react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const env = (import.meta as {env?: Record<string, string | undefined>}).env;
const configuredContactEmail = env?.VITE_CONTACT_EMAIL?.trim() ?? '';

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-instachat',
    question: 'What is INSTACHAT?',
    answer:
      'INSTACHAT is an upcoming social and messaging platform designed to help people connect, share posts and stories, message directly, and discover communities in one minimalist space.',
  },
  {
    id: 'when-launch',
    question: 'When will INSTACHAT launch?',
    answer:
      'An exact public launch date has not been announced yet. Development is underway, and waitlist subscribers will be the first to receive early access invitations as rollout begins.',
  },
  {
    id: 'how-join-waitlist',
    question: 'How can I join the waitlist?',
    answer:
      'Enter your email address in the registration form at the top of this page and select Continue. Your email is stored securely, and duplicate registrations are automatically detected.',
  },
  {
    id: 'mobile-support',
    question: 'Will INSTACHAT support mobile devices?',
    answer:
      'Yes. Responsive support across desktop, tablet, and mobile viewports is a core priority so you can chat and share comfortably from any screen size.',
  },
  {
    id: 'video-calls',
    question: 'Will users be able to make video calls?',
    answer:
      'Audio and video calling are planned core capabilities alongside direct messaging and groups. You can inspect each upcoming feature in the roadmap preview section above.',
  },
  {
    id: 'contact-team',
    question: 'How can I contact the team?',
    answer: configuredContactEmail
      ? `You can reach the INSTACHAT team directly at ${configuredContactEmail}, or join the waitlist above to receive official launch updates.`
      : 'Join the waitlist above to receive official updates when direct support and community contact channels open ahead of launch.',
  },
];

export function FaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = FAQ_ITEMS.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 w-full max-w-[780px] mx-auto px-5 sm:px-8 py-14 sm:py-20 scroll-mt-20"
    >
      <div className="text-center max-w-xl mx-auto">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-neutral-400">FAQ</p>
        <h2
          id="faq-heading"
          className="mt-2.5 font-[var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-white [text-wrap:balance]"
        >
          Frequently asked questions
        </h2>
      </div>

      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openId === item.id;
          const buttonId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div key={item.id}>
              <h3>
                <button
                  ref={(el) => {
                    buttonRefs.current[index] = el;
                  }}
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left text-[15px] sm:text-base font-medium text-white hover:text-neutral-200 transition-colors duration-150 min-h-[52px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/75 rounded-lg"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, height: 0}}
                    animate={{opacity: 1, height: 'auto'}}
                    exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, height: 0}}
                    transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                    className="overflow-hidden"
                  >
                    <p className="px-2 pb-5 text-sm sm:text-[15px] leading-relaxed text-neutral-400">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
