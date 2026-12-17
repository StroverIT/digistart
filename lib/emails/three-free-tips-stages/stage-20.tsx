import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
} from "./layout";

export function ThreeFreeTipsStage20Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Ако не следите откъде идват клиентите, управлявате на късмет."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>Питам собственици:</TipsStageBodyText>

      <TipsStageBodyText emphasis>
        „Откъде идват повечето Ви клиенти този месец?“
      </TipsStageBodyText>

      <TipsStageBodyText>И често получавам:</TipsStageBodyText>

      <TipsStageBodyText>
        „Ами… от интернет.“
        <br />
        „От Facebook… мисля.“
        <br />
        „Някой ни препоръча, но не съм сигурен.“
      </TipsStageBodyText>

      <TipsStageBodyText>
        Това е все едно да шофирате нощем без фарове и после да се сърдите на
        пътя.
      </TipsStageBodyText>

      <TipsStageBodyText>Ако не знаете:</TipsStageBodyText>

      <TipsStageBullet>колко обаждания идват от Google</TipsStageBullet>
      <TipsStageBullet>колко от реклами</TipsStageBullet>
      <TipsStageBullet>колко от препоръки</TipsStageBullet>
      <TipsStageBullet>коя услуга носи пари</TipsStageBullet>

      <TipsStageBodyText emphasis>
        …тогава всеки маркетингов съвет е гадаене.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Не Ви трябва сложна BI система.
      </TipsStageBodyText>

      <TipsStageBodyText>Трябва Ви минимум:</TipsStageBodyText>

      <TipsStageBullet>
        да питате всеки нов клиент „откъде ни намерихте?“
      </TipsStageBullet>
      <TipsStageBullet>
        да следите обажданията/формите от Google
      </TipsStageBullet>
      <TipsStageBullet>
        да виждате кои реклами носят запитвания, не само харесвания
      </TipsStageBullet>

      <TipsStageBodyText>
        Бизнесите, които растат по-бързо, не са винаги по-умни.
        <br />
        Просто виждат числата по-рано.
      </TipsStageBodyText>

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>

      <TipsStagePs uid={uid} stage={stage}>
        Ако искате да видите
        как подреждаме това с клиенти, ето видеото:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage20Email;
