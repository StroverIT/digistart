import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageListItem,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
} from "./layout";

export function ThreeFreeTipsStage18Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Отзивите не са „приятно да имаш“. Те са система за растеж."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Повечето собственици чакат отзиви да се появят сами.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Като дъжд.
        <br />
        Или като късмет.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Това не е стратегия. Това е надежда.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Ако искате топ 3 в Google и повече обаждания, отзивите са едно от малкото
        неща, които влияят{" "}
        <strong style={{ color: "#000000" }}>и</strong> на класирането,{" "}
        <strong style={{ color: "#000000" }}>и</strong> на решението да Ви се
        обадят.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Не Ви трябват 200 отзива утре.
      </TipsStageBodyText>

      <TipsStageBodyText>Трябва Ви система:</TipsStageBodyText>

      <TipsStageListItem index={1}>
        Свършихте добре работата.
      </TipsStageListItem>
      <TipsStageListItem index={2}>
        Питате веднага (същия ден).
      </TipsStageListItem>
      <TipsStageListItem index={3}>
        Давате линк. Не „ако обичате, някой ден“.
      </TipsStageListItem>
      <TipsStageListItem index={4}>
        Отговаряте на всеки отзив.
      </TipsStageListItem>

      <TipsStageBodyText>
        Лошият отзив не е краят на света.
        <br />
        Липсата на отговор е.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Хората четат как реагирате.
        <br />
        Google също „вижда“ активността.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Ако нямате процес за отзиви, вече губите от бизнеси, които имат.
      </TipsStageBodyText>

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>

      <TipsStagePs uid={uid} stage={stage}>
        Ако сте любопитни как
        изглежда да работим заедно, ето кратко видео:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage18Email;
