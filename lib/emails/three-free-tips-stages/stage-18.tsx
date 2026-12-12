import React from "react";
import { Text } from "@react-email/components";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import { tipsEmailColors as colors } from "./colors";
import {
  TipsStageBodyText,
  TipsStageListItem,
  TipsStageVideoCta,
  TipsStageEmailShell,
  TipsStageSignOff,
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
        <strong style={{ color: "#000000" }}>П.С.</strong> Ако сте любопитни как
        изглежда да работим заедно, ето кратко видео:
      </Text>

      <TipsStageVideoCta uid={uid} stage={stage} />
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage18Email;
