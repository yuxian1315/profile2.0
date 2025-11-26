import fjusis from "../assets/fjusis.png";
import chatforyou1 from "../assets/chatforyou1.0.png";
import chatforyou2 from "../assets/chatforyou2.0.png";

export const projectsData = [
  {
    id: 1,
    title: "團體推薦系統",
    type: "app",
    category: "Mobile App",
    platform:["ios", "android"],
    iOSUrl: ["ios"],
    androidUrl: ["ios"],
    thumbnail: fjusis,
    description: "輔仁大學統計資訊學系第24屆專題成果",
    fullDescription: "香聚食嗑是一款由大學生開發的App。有別於以往，香聚食嗑以團體為出發點，不只單人，還可以多人進行餐廳推薦，結合即時聊天以及交友推薦，讓用戶可以聯繫舊朋友結交新朋友，更結合過敏源、大眾運輸交通資訊，提升用戶體驗，致力於解決現代人在群體難以抉擇的困擾，香聚食嗑期許用戶能夠享受相聚時刻。",
    technologies: ["React Native", "PHP", "MySQL", "Node.js"],
    features: [
      "團體餐廳推薦",
      "即時聊天",
      "個人化推薦交友"
    ],
    tags: ["Mobile", "React Native"]
  },
  {
    id: 2,
    title: "輔仁大學招生組問答系統",
    type: "web",
    category: "Web App",
    thumbnail: chatforyou1,
    demoUrl: "http://140.136.129.74:3303",
    description: "輔仁大學大數據跨領域微學程產學實作專題成果",
    fullDescription: "",
    technologies: ["Python", "Flask", "MySQL"],
    features: [
      "響應式設計，支援各種裝置",
      "機器人回覆招生資訊",
      "自動生成回覆",
      "提供備選答案",
      "管理後台介面"
    ],
    tags: ["Web", "Python", "Flask"]
  },
  {
    id: 3,
    title: "輔仁大學招生暨註冊組問答系統",
    type: "web",
    category: "Web App",
    thumbnail: chatforyou2,
    demoUrl: "http://140.136.129.74/chatforyou",
    description: "輔仁大學大數據跨領域微學程產學實作專題成果",
    fullDescription: "輔仁大學教務處問答系統「Chat輔U 2.0」，為輔仁大學大數據跨領域微學程之產學實作專題成果，本專案採用先進的自然語言處理技術，模型以BERT為基礎模型，針對招生組簡章（1.0）與註冊組法規（2.0）進行訓練與微調，使系統能夠回應使用者問題。後端使用 FastAPI 開發系統 API，負責資料庫內資料處理與權限管理等邏輯設計；前端採用Vue.js設計UI/UX 並串接系統API，打造出友善、互動流暢的問答介面。",
    technologies: ["Vue.js", "FastAPI", "MySQL","Tailwind CSS"],
    features: [
      "響應式設計，支援各種裝置",
      "機器人回覆招生及註冊資訊",
      "自動生成回覆",
      "提供備選答案",
      "管理後台介面"
    ],
    tags: ["Web", "Vue.js", "FastAPI"]
  }
];