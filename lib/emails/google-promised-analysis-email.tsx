import React from "react";
import { Button, Section, Text } from "@react-email/components";
import { render } from "@react-email/render";
import {
  PROMISED_ANALYSIS_CONSULTATION_CTA_LABEL,
  PROMISED_ANALYSIS_REPLY_CTA_LABEL,
  PROMISED_ANALYSIS_REPLY_HINT,
  PROMISED_ANALYSIS_REPLY_SUBJECT,
  PROMISED_ANALYSIS_STEP_1_LABEL,
  PROMISED_ANALYSIS_STEP_2_LABEL,
  PROMISED_ANALYSIS_WATCH_CTA_LABEL,
  type PromisedAnalysisEmailTemplate,
} from "@/lib/emails/google-promised-analysis-constants";
import { tipsEmailColors as colors } from "@/lib/emails/three-free-tips-stages/colors";
import {
  TipsStageBodyText,
  TipsStageEmailShell,
  TipsStageSignOff,
} from "@/lib/emails/three-free-tips-stages/layout";

export type GooglePromisedAnalysisEmailProps = {
  name: string;
  youtubeUrl: string;
  consultationUrl: string;
  replyEmail: string;
  template: PromisedAnalysisEmailTemplate;
  recipientUid?: string;
};

type PromisedAnalysisStepProps = {
  stepLabel: string;
  href: string;
  buttonLabel: string;
  buttonBackground: string;
  buttonColor: string;
  hint?: string;
};

const buttonBaseStyle = {
  borderRadius: "8px",
  padding: "12px 18px",
  fontWeight: 700,
  fontSize: "14px",
  textDecoration: "none",
  display: "inline-block",
  textAlign: "center" as const,
  width: "100%",
  boxSizing: "border-box" as const,
};

const stepCardStyle = {
  margin: "0 0 12px",
  padding: "18px 18px 20px",
  backgroundColor: colors.accentSoft,
  borderRadius: "12px",
  border: `1px solid ${colors.border}`,
};

const stepLabelStyle = {
  margin: "0 0 14px",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.06em",
  textTransform: "uppercase" as const,
  color: colors.primary,
};

const stepHintStyle = {
  margin: "12px 0 0",
  fontSize: "13px",
  lineHeight: "1.55",
  color: "#000000",
};

const buildReplyHref = (replyEmail: string) => {
  const subject = encodeURIComponent(PROMISED_ANALYSIS_REPLY_SUBJECT);
  return `mailto:${replyEmail}?subject=${subject}`;
};

const PromisedAnalysisStep = ({
  stepLabel,
  href,
  buttonLabel,
  buttonBackground,
  buttonColor,
  hint,
}: PromisedAnalysisStepProps) => {
  return (
    <Section style={stepCardStyle}>
      <Text style={stepLabelStyle}>{stepLabel}</Text>
      <Button
        href={href}
        style={{
          ...buttonBaseStyle,
          backgroundColor: buttonBackground,
          color: buttonColor,
        }}
      >
        {buttonLabel}
      </Button>
      {hint ? <Text style={stepHintStyle}>{hint}</Text> : null}
    </Section>
  );
};

export function GooglePromisedAnalysisEmail({
  name,
  youtubeUrl,
  consultationUrl,
  replyEmail,
  template,
  recipientUid,
}: GooglePromisedAnalysisEmailProps) {
  const greetingName = name.trim() || "там";
  const replyHref = buildReplyHref(replyEmail);
  const isConsultation = template === "consultation";

  return (
    <TipsStageEmailShell
      recipientUid={recipientUid}
      previewText="Обещаният клип с безплатен анализ за по-добро класиране в Google"
    >
      <TipsStageBodyText>Здравейте, {greetingName},</TipsStageBodyText>

      <TipsStageBodyText>
        Това е обещаният клип с безплатен анализ за по-добро класиране в Google.
      </TipsStageBodyText>

      <PromisedAnalysisStep
        stepLabel={PROMISED_ANALYSIS_STEP_1_LABEL}
        href={youtubeUrl}
        buttonLabel={PROMISED_ANALYSIS_WATCH_CTA_LABEL}
        buttonBackground={colors.primary}
        buttonColor={colors.primaryFg}
      />

      {isConsultation ? (
        <PromisedAnalysisStep
          stepLabel={PROMISED_ANALYSIS_STEP_2_LABEL}
          href={consultationUrl}
          buttonLabel={PROMISED_ANALYSIS_CONSULTATION_CTA_LABEL}
          buttonBackground="#0f172a"
          buttonColor="#ffffff"
        />
      ) : (
        <PromisedAnalysisStep
          stepLabel={PROMISED_ANALYSIS_STEP_2_LABEL}
          href={replyHref}
          buttonLabel={PROMISED_ANALYSIS_REPLY_CTA_LABEL}
          buttonBackground="#0f172a"
          buttonColor="#ffffff"
          hint={PROMISED_ANALYSIS_REPLY_HINT}
        />
      )}

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>
    </TipsStageEmailShell>
  );
}

export async function renderGooglePromisedAnalysisEmailHtml(
  props: GooglePromisedAnalysisEmailProps,
) {
  return render(<GooglePromisedAnalysisEmail {...props} />);
}

export default GooglePromisedAnalysisEmail;
