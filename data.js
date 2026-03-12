// ─── Users ────────────────────────────────────────────────────
export const CURRENT_USER = "bibnaq";

export const USERS = {
  bibnaq: {
    name: "bibnaq",
    role: "admin",      // admin | dev | verified | user
    avatar: "🅱️",
    bio: "Основатель ИТД+. Я везде.",
    followers: 312,
    following: 24,
  },
  AviasMemes: {
    name: "Авиасейлс Memes",
    role: "dev",
    avatar: "✈️",
    bio: "Мемы про авиацию и не только",
    followers: 198,
    following: 55,
  },
  Rentaro: {
    name: "Rentaro",
    role: "user",
    avatar: "🎮",
    bio: "Просто играю",
    followers: 40,
    following: 80,
  },
  SOUNDOVERLOAD: {
    name: "SOUNDOVERLOAd_o",
    role: "verified",
    avatar: "🎵",
    bio: "Музыка — это всё 🎧",
    followers: 1024,
    following: 12,
  },
};

// ─── Posts ────────────────────────────────────────────────────
export const INITIAL_POSTS = [
  {
    id: 1,
    author: "AviasMemes",
    time: "1 мин.",
    tags: ["#Мем", "#ДетскийСад", "#ЧПЧ", "#ЧайкуПодЧаек"],
    content: "Подпишись немного осталось до 200 сабов! Каждый подписчик на счету 🙏",
    likes: 0, comments: 0, reposts: 0, views: 9,
    hidden: false,
  },
  {
    id: 2,
    author: "SOUNDOVERLOAD",
    time: "3 мин.",
    tags: ["#Музыка", "#Новинки"],
    content: "Новый трек вышел! Полгода работы — и вот оно. Слушайте на всех платформах 🎵🔥",
    likes: 12, comments: 3, reposts: 2, views: 45,
    hidden: false,
  },
  {
    id: 3,
    author: "Rentaro",
    time: "сейчас",
    tags: [],
    content: "Всем привет! Новый день, новые мемы. Кто со мной? 🔥",
    likes: 1, comments: 0, reposts: 0, views: 7,
    hidden: false,
  },
  {
    id: 4,
    author: "bibnaq",
    time: "10 мин.",
    tags: ["#Объявление"],
    content: "ИТД+ v2.5.0 вышел! Новый интерфейс, система галочек для разрабов, улучшенная лента. Наслаждайтесь 👑",
    likes: 88, comments: 14, reposts: 22, views: 512,
    hidden: false,
  },
];
