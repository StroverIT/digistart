import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
} from "./layout";

export function ThreeFreeTipsStage22Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Не Ви трябват още 14 тактики. Трябва Ви едно ясно действие тази седмица."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Дотук Ви говорих за много неща:
        <br />
        Google профил, сайт, отзиви, реклами, скорост, бюджет…
      </TipsStageBodyText>

      <TipsStageBodyText>Лесно е да се претоварите.</TipsStageBodyText>

      <TipsStageBodyText>
        И тогава се случва класиката:
        <br />
        правите по малко от всичко
        <br />
        и нищо докрай.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>Това не работи.</TipsStageBodyText>

      <TipsStageBodyText>
        Изберете{" "}
        <strong style={{ color: "#000000" }}>едно</strong> нещо за следващите 7
        дни.
      </TipsStageBodyText>

      <TipsStageBodyText>Например:</TipsStageBodyText>

      <TipsStageBullet>
        оправете снимките в Google профила
      </TipsStageBullet>
      <TipsStageBullet>или пуснете система за отзиви</TipsStageBullet>
      <TipsStageBullet>
        или започнете да питате „откъде ни намерихте?“
      </TipsStageBullet>
      <TipsStageBullet>
        или намалете времето за отговор до под 1 час
      </TipsStageBullet>

      <TipsStageBodyText>
        Едно нещо. Докрай. С резултат, който се вижда.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Маркетингът не се чупи от липса на идеи.
        <br />
        Чупи се от липса на изпълнение.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Ако искате помощ да изберем кое е правилното „едно нещо“ за Вашия бизнес
        — пишете ми.
      </TipsStageBodyText>

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>

      <TipsStagePs uid={uid} stage={stage}>
        Записах кратко видео
        как изглежда да работим заедно:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage22Email;
