export const PROMISED_ANALYSIS_EMAIL_SUBJECT = "Обещаният Анализ🎁";

export const PROMISED_ANALYSIS_TEST_INBOX = "emilzlatinov123@gmail.com";

export const PROMISED_ANALYSIS_WATCH_CTA_LABEL = "Гледай анализа";

export const PROMISED_ANALYSIS_CONSULTATION_CTA_LABEL = "Запази безплатна консултация";

export const PROMISED_ANALYSIS_REPLY_CTA_LABEL = "Отговорете на този имейл";

export const PROMISED_ANALYSIS_REPLY_SUBJECT = "Продължаваме с безплатния анализ";

export const PROMISED_ANALYSIS_REPLY_HINT =
  "Отговорете на този имейл, за да продължим с процеса.";

export const PROMISED_ANALYSIS_STEP_1_LABEL = "Стъпка 1";

export const PROMISED_ANALYSIS_STEP_2_LABEL = "Стъпка 2";

export const PROMISED_ANALYSIS_EMAIL_TEMPLATES = ["consultation", "reply"] as const;

export type PromisedAnalysisEmailTemplate =
  (typeof PROMISED_ANALYSIS_EMAIL_TEMPLATES)[number];

export const PROMISED_ANALYSIS_TEMPLATE_OPTIONS: Array<{
  value: PromisedAnalysisEmailTemplate;
  label: string;
  description: string;
}> = [
  {
    value: "consultation",
    label: "Анализ + консултация",
    description: "Стъпка 1: Гледай анализа. Стъпка 2: запази безплатна консултация.",
  },
  {
    value: "reply",
    label: "Анализ + отговор",
    description: "Стъпка 1: Гледай анализа. Стъпка 2: отговорете на този имейл.",
  },
];
