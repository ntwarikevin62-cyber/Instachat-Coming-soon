import {AlertCircle, ArrowRight, CheckCircle2, Loader2} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import React, {useRef, useState} from 'react';
import {
  registerForWaitlist,
  sanitizeAndNormalizeEmail,
  validateEmailAddress,
  type WaitlistResult,
} from '../services/waitlist';

export function WaitlistForm() {
  const prefersReducedMotion = useReducedMotion();
  const [email, setEmail] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<WaitlistResult | null>(null);
  const submittingRef = useRef(false);

  const liveValidation = validateEmailAddress(email);
  const showLiveError = hasInteracted && email.trim().length > 0 && !liveValidation.valid;

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (!hasInteracted && nextValue.trim().length > 0) {
      setHasInteracted(true);
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleBlur = () => {
    if (email.trim().length > 0) {
      setHasInteracted(true);
    }
  };

  const handleResetSuccess = () => {
    setFeedback(null);
    setEmail('');
    setHasInteracted(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) {
      return;
    }

    setHasInteracted(true);
    const normalized = sanitizeAndNormalizeEmail(email);
    const validation = validateEmailAddress(normalized);

    if (!validation.valid) {
      setFeedback({
        status: 'error',
        code: 'INVALID_EMAIL',
        message: validation.error ?? 'Please enter a valid email address.',
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await registerForWaitlist(validation.normalizedEmail);
      setFeedback(result);
      if (result.status === 'success') {
        setEmail('');
        setHasInteracted(false);
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const activeFeedback =
    feedback ??
    (showLiveError
      ? ({
          status: 'error',
          code: 'INVALID_EMAIL',
          message: liveValidation.error ?? 'Please enter a valid email address.',
        } as WaitlistResult)
      : null);

  const isSuccess = feedback?.status === 'success';
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  return (
    <div id="waitlist" className="mt-9 sm:mt-11 w-full max-w-[480px] mx-auto scroll-mt-24">
      <AnimatePresence mode="wait">
        {isSuccess && feedback.status === 'success' ? (
          <motion.div
            key="waitlist-success"
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 10, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
            transition={{duration: 0.25, ease: easeCurve}}
            role="status"
            aria-live="polite"
            className="rounded-2xl border border-emerald-400/25 bg-emerald-950/20 px-5 py-5 backdrop-blur-xl text-center"
          >
            <div className="inline-flex items-center justify-center gap-2 text-emerald-300 font-medium text-[15px]">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Waitlist confirmed</span>
            </div>
            <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
              {feedback.message}{' '}
              <span className="text-white font-medium break-all">{feedback.email}</span>
            </p>
            <button
              type="button"
              onClick={handleResetSuccess}
              className="mt-4 inline-flex items-center justify-center rounded-lg border border-white/15 px-3.5 py-2 text-xs font-medium text-neutral-300 hover:text-white hover:border-white/35 transition-colors duration-150 min-h-[36px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Add another email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="waitlist-form"
            onSubmit={handleSubmit}
            noValidate
            initial={prefersReducedMotion ? {opacity: 1} : {opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: -6}}
            transition={{duration: 0.25, ease: easeCurve}}
          >
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-1.5 rounded-2xl bg-white/[0.05] border p-1.5 backdrop-blur-xl transition-colors duration-150 ${
                activeFeedback?.status === 'error'
                  ? 'border-rose-400/45 focus-within:border-rose-400/70'
                  : liveValidation.valid && email.trim().length > 0
                    ? 'border-emerald-400/35 focus-within:border-white/50'
                    : 'border-white/15 focus-within:border-white/45 focus-within:bg-white/[0.07]'
              }`}
            >
              <label htmlFor="waitlist-email" className="sr-only">
                Email address
              </label>
              <input
                id="waitlist-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={handleEmailChange}
                onBlur={handleBlur}
                placeholder="Enter your email address"
                disabled={isSubmitting}
                aria-invalid={activeFeedback?.status === 'error' ? 'true' : 'false'}
                aria-describedby={activeFeedback ? 'waitlist-feedback' : 'waitlist-hint'}
                className="w-full flex-1 bg-transparent text-white placeholder:text-neutral-500 px-4 py-3 text-[15px] focus:outline-none min-h-[44px] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black font-medium text-[14px] px-6 py-3 min-h-[44px] hover:bg-neutral-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black transition-all duration-150 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
              >
                <span>{isSubmitting ? 'Joining' : 'Continue'}</span>
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="min-h-[36px] mt-3.5 flex items-start justify-center px-2">
              {activeFeedback ? (
                <div
                  id="waitlist-feedback"
                  role={activeFeedback.status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`inline-flex items-center gap-2 text-[13px] leading-snug text-left ${
                    activeFeedback.status === 'duplicate' ? 'text-amber-300' : 'text-rose-300'
                  }`}
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{activeFeedback.message}</span>
                </div>
              ) : (
                <p id="waitlist-hint" className="text-xs text-neutral-500">
                  {liveValidation.valid && email.trim().length > 0
                    ? 'Email format looks good — select Continue to reserve your spot.'
                    : 'Early access invites will be sent in order of registration.'}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
