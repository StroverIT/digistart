import React from "react";
import { Text } from "@react-email/components";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import { tipsEmailColors as colors } from "./colors";
import {
  TipsStageBodyText,
  TipsStageVideoCta,
  TipsStageEmailShell,
  TipsStageSignOff,
} from "./layout";

export function ThreeFreeTipsStage21Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell
      recipientUid={uid}
      previewText="Перфектният сайт, който никога не се пуска, не носи клиенти."
    >
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Има хора, които от 8 месеца „оправят сайта“.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Още един цвят.
        <br />
        Още една секция.
        <br />
        Още едно лого.
        <br />
        Още малко и „ще е готово“.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Междувременно конкурентът им вече събира отзиви, пуска реклами и взима
        клиентите.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Перфекционизмът изглежда като грижа.
        <br />
        Често е страх, облечен като качество.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        В маркетинга печели версия 1, която е навън,
        <br />
        не версия 12, която живее в главата Ви.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Пускате.
        <br />
        Гледате какво става.
        <br />
        Поправяте.
        <br />
        Пускате пак.
      </TipsStageBodyText>

      <TipsStageBodyText>Това е целият цикъл.</TipsStageBodyText>

      <TipsStageBodyText>
        Ако чакате да се почувствате 100% готови — никога няма да започнете.
        <br />
        А ако не започнете, няма данни.
        <br />
        А без данни оставате със мнения.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Мненията не плащат сметките.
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
        работим на практика, разгледайте това:
      </Text>

      <TipsStageVideoCta uid={uid} stage={stage} />
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage21Email;
