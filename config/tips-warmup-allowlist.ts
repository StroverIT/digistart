/**
 * SES warmup allowlist — tips stages 1–22 go only to these addresses via
 * `/api/cron/tips-warmup-allowlist`. Everyone else is untouched.
 */

export const TIPS_WARMUP_ALLOWLIST_EMAILS = [
  "emilzlatinov1@abv.bg",
  "emilzlatinov123@gmail.com",
  "emilzlatinov1@gmail.com",
  "nia.miteva@gmail.com",
  "nia.dmiteva@gmail.com",
  "productrestyled@gmail.com",
  "emilzlatinov1234@gmail.com",
  "stroverbg@gmail.com",
  "zennobg@gmail.com",
  "goclimahome@gmail.com",
  "lotuslifebansko@gmail.com",
  "partyshopsun@gmail.com",
  "alaksanreklama@gmail.com",
  "digistartmarketing1@gmail.com",
] as const;

const ALLOWLIST_SET = new Set(
  TIPS_WARMUP_ALLOWLIST_EMAILS.map((email) => email.trim().toLowerCase()),
);

export function normalizeTipsWarmupAllowlistEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isTipsWarmupAllowlistEmail(email: string): boolean {
  return ALLOWLIST_SET.has(normalizeTipsWarmupAllowlistEmail(email));
}

/** Pause between SES sends inside one cron invocation (ms). */
export const tipsWarmupAllowlistDelayBetweenEmailsMs = 100;

/**
 * Soft time budget inside the cron handler so Hobby's ~10s limit
 * does not kill mid-send. Remaining recipients retry on the next run.
 */
export const tipsWarmupAllowlistTimeBudgetMs = 8_500;
