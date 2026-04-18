export interface PersonalityData {
  id: number;
  nameKy: string;
  nameRu: string;
  years: string;
  categoryKy: string;
  categoryRu: string;
  bioKy: string;
  bioRu: string;
  quotesKy: string[];
  quotesRu: string[];
}

export const personalities: PersonalityData[] = [
  {
    id: 1,
    nameKy: "Манас Баатыр",
    nameRu: "Манас Баатыр",
    years: "Уламыш",
    categoryKy: "Баатыр, Эпос каарманы",
    categoryRu: "Батыр, Герой эпоса",
    bioKy: "Кыргыз элинин улуттук эпосу «Манас» башкы каарманы. Элди бириктирген улуу баатыр.",
    bioRu: "Главный герой национального эпоса кыргызов «Манас». Великий батыр, объединивший народ.",
    quotesKy: ["Эл биримдиги — күчтүн булагы."],
    quotesRu: ["Единство народа — источник силы."]
  },
  {
    id: 2,
    nameKy: "Чыңгыз Айтматов",
    nameRu: "Чингиз Айтматов",
    years: "1928–2008",
    categoryKy: "Жазуучу",
    categoryRu: "Писатель",
    bioKy: "Дүйнөгө таанымал кыргыз жазуучусу. «Жамийла», «Кылым карытаар бир күн» сыяктуу чыгармалары менен белгилүү.",
    bioRu: "Всемирно известный кыргызский писатель, автор произведений «Джамиля», «И дольше века длится день».",
    quotesKy: ["Адам баласынын эң чоң байлыгы — эркиндик."],
    quotesRu: ["Самое большое богатство человека — свобода."]
  },
  // ... (остальные 18 личностей можешь добавить позже, пока достаточно для теста)
];

export default personalities;