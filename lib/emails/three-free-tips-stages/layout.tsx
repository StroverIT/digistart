import React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { getUnsubscribePageUrl } from "@/lib/emails/unsubscribe";
import { buildThreeFreeTipsVideoCtaUrl } from "./cta-url";
import { tipsEmailColors as colors, tipsEmailFontFamily } from "./colors";

const textBlack = "#000000";

const psBoxStyle = {
  margin: "24px 0 12px",
  padding: "14px 16px",
  backgroundColor: colors.accentSoft,
  borderRadius: "10px",
  border: `1px solid ${colors.border}`,
  fontSize: "13px",
  lineHeight: "1.6",
  color: textBlack,
} as const;

const videoLinkStyle = {
  color: colors.primary,
  fontWeight: 700,
  textDecoration: "underline",
} as const;

function TipsStageInlineVideoLink({
  uid,
  stage,
}: {
  uid: string;
  stage: number;
}) {
  return (
    <Link href={buildThreeFreeTipsVideoCtaUrl({ uid, stage })} style={videoLinkStyle}>
      Гледай видеото
    </Link>
  );
}

export function TipsStageEmailShell({
  previewText,
  recipientUid,
  children,
}: {
  previewText: string;
  recipientUid?: string;
  children: React.ReactNode;
}) {
  const unsubscribeUrl = getUnsubscribePageUrl(recipientUid);

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body
        style={{
          backgroundColor: colors.pageBg,
          fontFamily: tipsEmailFontFamily,
          margin: 0,
          padding: "32px 16px",
          color: textBlack,
        }}
      >
        <Container
          style={{
            margin: "0 auto",
            maxWidth: "560px",
            backgroundColor: colors.cardBg,
            borderRadius: "12px",
            border: `1px solid ${colors.border}`,
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(15, 23, 42, 0.08)",
          }}
        >
          <Section style={{ padding: "28px 28px 24px" }}>
            <Text
              style={{
                margin: "0 0 20px",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: colors.primary,
              }}
            >
              DigiStart
            </Text>
            {children}
          </Section>
          <Hr style={{ borderColor: colors.border, margin: "0" }} />
          <Section style={{ padding: "20px 28px 28px", textAlign: "center" as const }}>
            <Text
              style={{
                margin: "0 0 12px",
                fontSize: "12px",
                lineHeight: "1.5",
                color: colors.muted,
              }}
            >
              Не желаете да получавате повече имейли?
            </Text>
            <Button
              href={unsubscribeUrl}
              style={{
                backgroundColor: "#ffffff",
                color: textBlack,
                borderRadius: "8px",
                padding: "10px 18px",
                fontWeight: 600,
                fontSize: "13px",
                textDecoration: "none",
                display: "inline-block",
                border: `1px solid ${colors.border}`,
              }}
            >
              Отпиши ме
            </Button>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export function TipsStageBodyText({
  children,
  emphasis,
}: {
  children: React.ReactNode;
  emphasis?: boolean;
}) {
  return (
    <Text
      style={{
        margin: "0 0 16px",
        fontSize: "15px",
        lineHeight: "1.65",
        color: textBlack,
        fontWeight: emphasis ? 700 : 400,
      }}
    >
      {children}
    </Text>
  );
}

export function TipsStageListItem({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  return (
    <Section
      style={{
        margin: "0 0 12px",
        padding: "14px 16px",
        backgroundColor: colors.accentSoft,
        borderRadius: "10px",
        border: `1px solid ${colors.border}`,
      }}
    >
      <Text
        style={{
          margin: "0 0 6px",
          fontSize: "12px",
          fontWeight: 700,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: colors.primary,
        }}
      >
        {String(index).padStart(2, "0")}
      </Text>
      <Text
        style={{
          margin: 0,
          fontSize: "14px",
          lineHeight: "1.55",
          color: textBlack,
          fontWeight: 500,
        }}
      >
        {children}
      </Text>
    </Section>
  );
}

export function TipsStageBullet({ children }: { children: React.ReactNode }) {
  return (
    <Text
      style={{
        margin: "0 0 10px",
        paddingLeft: "4px",
        fontSize: "14px",
        lineHeight: "1.55",
        color: textBlack,
      }}
    >
      <span style={{ color: colors.primary, fontWeight: 700 }}>→ </span>
      {children}
    </Text>
  );
}

export function TipsStageCta({ href, label }: { href: string; label: string }) {
  return (
    <Section style={{ margin: "8px 0 4px" }}>
      <Button
        href={href}
        style={{
          backgroundColor: colors.primary,
          color: colors.primaryFg,
          borderRadius: "8px",
          padding: "14px 24px",
          fontWeight: 700,
          fontSize: "15px",
          textDecoration: "none",
          display: "inline-block",
        }}
      >
        {label}
      </Button>
    </Section>
  );
}

export function TipsStageVideoCta({ uid, stage }: { uid: string; stage: number }) {
  return (
    <TipsStageCta
      href={buildThreeFreeTipsVideoCtaUrl({ uid, stage })}
      label="Гледай видеото"
    />
  );
}

export function TipsStagePs({
  children,
  uid,
  stage,
}: {
  children: React.ReactNode;
  /** When set with stage, appends „Гледай видеото“ in the same P.S. line. */
  uid?: string;
  stage?: number;
}) {
  const showVideo = Boolean(uid) && typeof stage === "number";

  return (
    <Text style={psBoxStyle}>
      <strong style={{ color: colors.primary }}>П.С.</strong> {children}
      {showVideo ? (
        <>
          {" "}
          <TipsStageInlineVideoLink uid={uid!} stage={stage!} />
        </>
      ) : null}
    </Text>
  );
}

export function TipsStagePps({
  children,
  uid,
  stage,
}: {
  children: React.ReactNode;
  /** When set with stage, appends „Гледай видеото“ in the same П.П.С. line. */
  uid?: string;
  stage?: number;
}) {
  const showVideo = Boolean(uid) && typeof stage === "number";

  return (
    <Text style={{ ...psBoxStyle, margin: "12px 0 0" }}>
      <strong style={{ color: colors.primary }}>П.П.С.</strong> {children}
      {showVideo ? (
        <>
          {" "}
          <TipsStageInlineVideoLink uid={uid!} stage={stage!} />
        </>
      ) : null}
    </Text>
  );
}

export function TipsStageSignOff({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Text
        style={{
          margin: "20px 0 0",
          fontSize: "15px",
          lineHeight: "1.6",
          color: textBlack,
        }}
      >
        {children}
      </Text>
      <Text
        style={{
          margin: "4px 0 0",
          fontSize: "13px",
          lineHeight: "1.4",
          color: colors.muted,
          fontWeight: 600,
        }}
      >
        DigiStart
      </Text>
    </>
  );
}
