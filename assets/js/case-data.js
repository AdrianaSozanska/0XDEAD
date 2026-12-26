/* Hidden terminal easter egg: typing `case` opens a short, standalone
   cold-case mini-mystery — police-officer POV, no connection to the
   AZ-5 story or any dossier character, so there's zero spoiler risk.
   Not listed in `help` on purpose, same as sudo/matrix.

   Mechanic: click two evidence tiles to try linking them (see
   `connections` below, order doesn't matter). Once every required pair
   is found, three suspects appear; picking the right one closes the
   case. Each evidence item is either `kind: "doc"` (plain revealed
   text, `flavor` just picks a CSS look) or `kind: "chat"` (reuses the
   site's existing chat-bubble styling). */
const CASE_FILE = {
  title: "Нічний виклик",
  briefing: [
    "02:14. Виклик: спрацювала сигналізація в коворкінгу «NODE» на вул. Городоцькій.",
    "Патруль прибув за шість хвилин. Офіс порожній. Сервер очищено віддалено ще до приїзду поліції.",
    "Чотири докази. Знайди два зв'язки між ними — і виявиш, хто насправді вів цю гру."
  ],
  evidence: [
    {
      id: "cam",
      tag: "CAM / 02:14",
      label: "Камера спостереження",
      icon: "📹",
      kind: "doc",
      flavor: "cam",
      paragraphs: [
        "[КАДР 02:14:07]",
        "Постать у капюшоні біля службового входу.",
        "На зап'ясті — відблиск: щось на кшталт кур'єрського бейджа.",
        "Обличчя не потрапляє в кадр жодного разу."
      ]
    },
    {
      id: "receipt",
      tag: "ДОК. / КВИТАНЦІЯ",
      label: "Квитанція кур'єра",
      icon: "🧾",
      kind: "doc",
      flavor: "receipt",
      paragraphs: [
        "WAYLINE EXPRESS",
        "Доставка: 02:10",
        "Відправник: — (не вказано)",
        "Отримувач: NODE coworking, вул. Городоцька",
        "«дякую, М.» — приписано внизу від руки"
      ]
    },
    {
      id: "phone",
      tag: "ТЕЛЕФОН / ЗНАЙДЕНО",
      label: "Відновлене листування",
      icon: "💬",
      kind: "chat",
      chat: {
        participants: "невідомий",
        rightAlign: "me",
        messages: [
          { from: "невідомий", time: "01:52", text: "ключі під вазоном, як домовлялись" },
          { from: "me", time: "01:54", text: "а сервер?" },
          { from: "невідомий", time: "01:58", text: "доступ є. чекаю підтвердження оплати" },
          { from: "me", time: "02:01", text: "після роботи. і без зайвих слідів" }
        ]
      }
    },
    {
      id: "note",
      tag: "НОТАТКА / РУКОПИСНА",
      label: "Записка",
      icon: "📝",
      kind: "doc",
      flavor: "note",
      paragraphs: [
        "192.168.0.—",
        "(останні цифри розмито)",
        "«В.С. підтвердив»",
        "коло, перекреслене двічі"
      ]
    }
  ],
  connections: [
    {
      pair: ["cam", "receipt"],
      note: "Постать у капюшоні з'явилась рівно через чотири хвилини після «доставки» — кур'єра на цю адресу того дня ніхто не викликав."
    },
    {
      pair: ["phone", "note"],
      note: "«Ключі під вазоном» і «В.С. підтвердив» — хтось усередині чекав саме на цей дзвінок."
    }
  ],
  suspects: [
    {
      id: "olena",
      name: "Олена К.",
      role: "Звільнена співробітниця",
      correct: false,
      verdict: "Мотив є — звільнили місяць тому. Але того вечора вона була в іншому місті, і алібі підтверджено квитком на потяг."
    },
    {
      id: "viktor",
      name: "Віктор С.",
      role: "Власник конкурентного коворкінгу",
      correct: true,
      verdict: "Ініціали на записці, оплата через «кур'єра» — Віктор найняв виконавця, щоб прибрати конкурента чужими руками."
    },
    {
      id: "courier",
      name: "«Кур'єр WAYLINE»",
      role: "Особа не встановлена",
      correct: false,
      verdict: "Виконавець — не замовник. Слід веде далі, до того, хто платив."
    }
  ],
  closedMessage: "СПРАВУ ЗАКРИТО. Віктор С. найняв виконавця, щоб видалити сервери конкурента. Ордер підписано."
};
