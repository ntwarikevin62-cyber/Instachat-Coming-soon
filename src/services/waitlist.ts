import {getWaitlistSupabaseClient, isSupabaseConfigured} from '../lib/supabase';

export type WaitlistResult =
  | {status: 'success'; email: string; message: string}
  | {status: 'duplicate'; email: string; message: string}
  | {
      status: 'error';
      code:
        | 'INVALID_EMAIL'
        | 'NOT_CONFIGURED'
        | 'RATE_LIMITED'
        | 'NETWORK_ERROR'
        | 'UNKNOWN_ERROR';
      message: string;
    };

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F<>]/;

let activeSubmissionPromise: Promise<WaitlistResult> | null = null;

/**
 * Trims whitespace and normalizes casing before validation or persistence.
 */
export function sanitizeAndNormalizeEmail(rawEmail: string): string {
  return rawEmail.trim().toLowerCase();
}

export function validateEmailAddress(rawEmail: string): {
  valid: boolean;
  normalizedEmail: string;
  error?: string;
} {
  const normalizedEmail = sanitizeAndNormalizeEmail(rawEmail);

  if (!normalizedEmail) {
    return {
      valid: false,
      normalizedEmail,
      error: 'Please enter your email address.',
    };
  }

  if (normalizedEmail.length > MAX_EMAIL_LENGTH) {
    return {
      valid: false,
      normalizedEmail,
      error: 'Email address must be 254 characters or fewer.',
    };
  }

  if (
    CONTROL_CHARS_REGEX.test(normalizedEmail) ||
    normalizedEmail.includes('..') ||
    !EMAIL_REGEX.test(normalizedEmail)
  ) {
    return {
      valid: false,
      normalizedEmail,
      error: 'Please enter a valid email address (for example, you@domain.com).',
    };
  }

  return {
    valid: true,
    normalizedEmail,
  };
}

export async function registerForWaitlist(rawEmail: string): Promise<WaitlistResult> {
  if (activeSubmissionPromise) {
    return activeSubmissionPromise;
  }

  const run = async (): Promise<WaitlistResult> => {
    const validation = validateEmailAddress(rawEmail);
    if (!validation.valid) {
      return {
        status: 'error',
        code: 'INVALID_EMAIL',
        message: validation.error ?? 'Please enter a valid email address.',
      };
    }

    if (!isSupabaseConfigured) {
      return {
        status: 'error',
        code: 'NOT_CONFIGURED',
        message:
          'Waitlist registration requires Supabase configuration (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY).',
      };
    }

    const supabase = getWaitlistSupabaseClient();
    if (!supabase) {
      return {
        status: 'error',
        code: 'NOT_CONFIGURED',
        message: 'Waitlist service is not configured.',
      };
    }

    try {
      // Perform an insert without .select() so anon users only need INSERT RLS permission
      // and cannot read or enumerate existing waitlist subscribers.
      const {error, status} = await supabase.from('waitlist_subscribers').insert({
        email: validation.normalizedEmail,
        source: 'coming-soon',
      });

      if (error) {
        if (error.code === '23505') {
          return {
            status: 'duplicate',
            email: validation.normalizedEmail,
            message: 'This email is already registered on the INSTACHAT waitlist.',
          };
        }

        if (error.code === '23514') {
          return {
            status: 'error',
            code: 'INVALID_EMAIL',
            message: 'Please enter a valid email address.',
          };
        }

        if (status === 429) {
          return {
            status: 'error',
            code: 'RATE_LIMITED',
            message: 'Too many requests right now. Please wait a moment and try again.',
          };
        }

        return {
          status: 'error',
          code: 'UNKNOWN_ERROR',
          message: 'Unable to complete registration right now. Please try again shortly.',
        };
      }

      return {
        status: 'success',
        email: validation.normalizedEmail,
        message: "You're on the waitlist. We'll notify you as soon as INSTACHAT opens.",
      };
    } catch {
      return {
        status: 'error',
        code: 'NETWORK_ERROR',
        message: 'Network error while connecting to the waitlist. Please try again.',
      };
    }
  };

  activeSubmissionPromise = run().finally(() => {
    activeSubmissionPromise = null;
  });

  return activeSubmissionPromise;
}
