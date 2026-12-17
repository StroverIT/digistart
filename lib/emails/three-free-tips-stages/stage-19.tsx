import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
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

      <TipsStagePs uid={uid} stage={stage}>
        Ако искате да
        поговорим как бихме подредили това за Вашия бизнес, разгледайте това
        видео:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage19Email;
