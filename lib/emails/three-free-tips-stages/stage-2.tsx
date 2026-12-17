import React from "react";
import type { ThreeFreeTipsStageEmailProps } from "./types";
import {
  TipsStageBodyText,
  TipsStageBullet,
  TipsStageListItem,
  TipsStageEmailShell,
  TipsStageSignOff,
  TipsStagePs,
} from "./layout";

export function ThreeFreeTipsStage2Email({ uid, stage }: ThreeFreeTipsStageEmailProps) {
  return (
    <TipsStageEmailShell recipientUid={uid} previewText="Защо конкуренцията Ви се класира по-добре? Вероятно мамят.">
      <TipsStageBodyText>Здравейте,</TipsStageBodyText>

      <TipsStageBodyText>
        Вчера получих лично съобщение от фирма за покриви.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        „Можете ли да ни класирате в топ 3 на Google?“
      </TipsStageBodyText>

      <TipsStageBodyText>Проверих конкуренцията.</TipsStageBodyText>

      <TipsStageBodyText>
        ЦЯЛАТА първа страница беше пълна с хора, които мамят по различни начини:
      </TipsStageBodyText>

      <TipsStageBullet>някои имат фалшиви адреси</TipsStageBullet>
      <TipsStageBullet>
        някои имат имена на фирми, претъпкани с ключови думи
      </TipsStageBullet>
      <TipsStageBullet>
        някои имат бизнес, който не е истински, а е просто генератор на
        запитвания (lead generator)
      </TipsStageBullet>
      <TipsStageBullet>
        някои имат двойни обяви, преструвайки се на две компании, когато в
        действителност са една
      </TipsStageBullet>

      <TipsStageBodyText>И списъкът продължава.</TipsStageBodyText>

      <TipsStageBodyText>
        Така че, ако някога сте се чудили: „Защо конкуренцията ми се класира
        по-добре от мен?“
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>Ами... вероятно мамят.</TipsStageBodyText>

      <TipsStageBodyText>
        Предполага се, че Google трябва да направи нещо по въпроса. Но е малко
        като в Тур дьо Франс.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Предполага се, че трябва да следят всички спортисти да са чисти и да не
        използват допинг. Но всички знаем, че в действителност не се случва точно
        това.
      </TipsStageBodyText>

      <TipsStageBodyText>
        И така, как да спечелите, ако опонентите Ви мамят?
      </TipsStageBodyText>

      <TipsStageBodyText>
        Като се уверите, че ги превъзхождате и в трите области, които имат
        значение за локалното класиране:
      </TipsStageBodyText>

      <TipsStageListItem index={1}>
        Вашият Google Business Profile е по-добър и по-активен
      </TipsStageListItem>
      <TipsStageListItem index={2}>
        Вашият уебсайт е по-добре структуриран и има повече съдържание
      </TipsStageListItem>
      <TipsStageListItem index={3}>
        Вашият профил от цитирания (други сайтове, които споменават името на
        бизнеса Ви) е по-обширен и пълен
      </TipsStageListItem>

      <TipsStageBodyText>
        Причината това да работи е, че измамниците ВИНАГИ търсят преки пътища.
        Нито веднъж не съм виждал компания да мами и същевременно всичко да ѝ е
        напълно изрядно във всяка една област.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Така че, ако се чудите дали можем да Ви класираме в топ 3, отговорът е
        „да“.
      </TipsStageBodyText>

      <TipsStageBodyText emphasis>
        Не е въпрос на АКО, а само въпрос на КОГА.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Ако има огромна конкуренция, отнема малко повече време. Ако конкуренцията
        е слаба, обикновено можем да Ви класираме там за месец до три.
      </TipsStageBodyText>

      <TipsStageBodyText>
        Но в крайна сметка ние просто работим по-усърдно от измамниците. И това
        работи.
      </TipsStageBodyText>

      <TipsStageSignOff>
        До скоро,
        <br />
        Емил Златинов
      </TipsStageSignOff>

      <TipsStagePs uid={uid} stage={stage}>
        Ако искате да научите
        повече за това как работим заедно, изгледайте това видео:
      </TipsStagePs>
    </TipsStageEmailShell>
  );
}

export default ThreeFreeTipsStage2Email;
