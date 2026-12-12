import React from "react";
import { Text } from "@react-email/components";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import { tipsEmailColors as colors } from "./colors";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageVideoCta,
  TipsStageEmailShell,
  TipsStageSignOff,
} from "./layout";

export function ThreeFreeTipsStage17Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Повечето бизнеси губят клиенти, защото Google профилът им изглежда изоставен."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Ако отворите Google Business Profile-а на средния местен бизнес, ще
        видите едно и също.
      </TipsStageBodyText>

      <TipsStageBodyText>
        3 снимки от 2019.
        <br />
        Една размазана табела.
        <br />
        Може би интериор при лошо осветление.
      </TipsStageBodyText>

      <TipsStageBodyText>
        И после се чудят защо хората звънят на конкурента.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Google показва снимките{" "}
        <strong style={{ color: "#000000" }}>преди</strong> да покаже текста.
        Хората решават за секунди дали изглеждате надеждни.
      </TipsStageBodyText>

      <TipsStageBodyText>Не Ви трябва фотостудио.</TipsStageBodyText>

      <TipsStageBodyText>Трябват Ви:</TipsStageBodyText>

      <TipsStageBullet>фасада + вход</TipsStageBullet>
      <TipsStageBullet>екип (или поне хора в действие)</TipsStageBullet>
      <TipsStageBullet>реална работа / резултат / продукт</TipsStageBullet>
      <TipsStageBullet>
        „преди и след“, ако има смисъл за нишата Ви
      </TipsStageBullet>

      <TipsStageBodyText>
        Качвайте редовно. Не веднъж годишно.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Профилът, който изглежда жив, печели повече кликове.
        <br />
        Повече кликове = повече обаждания.
        <br />
        Повече обаждания = повече сделки.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Просто е.
        <br />
        Повечето просто не го правят.
      </TipsStageBodyText>

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>

      <Text
        style={{
          margin: "24px 0 12px",
          padding: "14px 16px",
          backgroundColor: "#f8fafc",
          borderRadius: "10px",
          border: `1px solid ${colors.border}`,
          fontSize: "13px",
          lineHeight: "1.6",
          color: "#000000",
        }}
      >
        <strong style={{ color: "#000000" }}>П.С.</strong> Ако искате да видите
        как работим с бизнеси като Вашия, разгледайте това видео:
      </Text>

      <TipsStageVideoCta uid={uid} stage={stage} />
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage17Email;
