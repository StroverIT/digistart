import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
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

      <TipsStagePs uid={uid} stage={stage}>
        Ако искате да видите
        как работим с бизнеси като Вашия, разгледайте това видео:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage17Email;
