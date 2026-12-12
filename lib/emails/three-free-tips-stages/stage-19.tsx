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

export function ThreeFreeTipsStage19Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Можете да имате перфектен маркетинг и пак да губите. Ако офертата е объркана."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Виждал съм бизнеси с приличен сайт.
        <br />
        С реклами.
        <br />
        Дори с топ позиции.
      </TipsStageBodyText>

      <TipsStageBodyText>
        И пак почти нищо не продават.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Проблемът не е винаги трафикът.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Проблемът е, че когато някой кацне при Вас, не разбира:
      </TipsStageBodyText>

      <TipsStageBullet>какво точно предлагате</TipsStageBullet>
      <TipsStageBullet>за кого е</TipsStageBullet>
      <TipsStageBullet>колко струва (поне ориентир)</TipsStageBullet>
      <TipsStageBullet>каква е следващата стъпка</TipsStageBullet>

      <TipsStageBodyText>
        Хората не купуват „качество и професионализъм“.
        <br />
        Купуват яснота.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Ако трябва да обяснявате офертата си 4 минути по телефона, преди човекът
        да разбере какво получава — офертата е твърде мътна.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Оправете това преди да увеличавате бюджета.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Защото повече трафик към объркана оферта = повече объркани хора.
        <br />
        И повече изгорени пари.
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
        <strong style={{ color: "#000000" }}>П.С.</strong> Ако искате да
        поговорим как бихме подредили това за Вашия бизнес, разгледайте това
        видео:
      </Text>

      <TipsStageVideoCta uid={uid} stage={stage} />
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage19Email;
