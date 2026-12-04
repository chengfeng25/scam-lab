// 教學資料：與畫面及互動邏輯分離。answer 為從 0 開始的索引。
const CHALLENGES = [
  {
    "id": "f1",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "message": "陌生配送通知附有未驗證連結。",
    "title": "這則通知值得警覺嗎？",
    "options": [
      "有可疑警訊",
      "可以直接信任"
    ],
    "answer": 0,
    "explain": "來源與連結未核實。"
  },
  {
    "id": "f2",
    "knowledge": "investment",
    "kind": "假投資",
    "message": "陌生投資推薦宣稱完全沒有風險。",
    "title": "哪個內容最可疑？",
    "options": [
      "投資",
      "完全沒有風險",
      "推薦"
    ],
    "answer": 1,
    "explain": "投資具有風險，保證獲利值得警覺。"
  },
  {
    "id": "f3",
    "knowledge": "service",
    "kind": "假客服",
    "message": "陌生客服要求你交付一次性驗證碼。",
    "title": "最安全的做法？",
    "options": [
      "交付驗證碼",
      "停止並聯繫官方客服",
      "詢問陌生人"
    ],
    "answer": 1,
    "explain": "驗證碼不應交付他人。"
  },
  {
    "id": "f4",
    "knowledge": "shopping",
    "kind": "假網購",
    "message": "賣家要求跳出原平台付款。",
    "title": "找出警訊。",
    "options": [
      "商品名稱",
      "原平台",
      "跳出原平台付款"
    ],
    "answer": 2,
    "explain": "可能失去平台交易保障。"
  },
  {
    "id": "f5",
    "knowledge": "romance",
    "kind": "假交友",
    "message": "新網友要求你借錢且不許告訴他人。",
    "title": "如何應對？",
    "options": [
      "暫停金錢往來並求助",
      "立即借錢"
    ],
    "answer": 0,
    "explain": "不應因情緒壓力而跳過查證。"
  },
  {
    "id": "f6",
    "knowledge": "identity",
    "kind": "冒用身分",
    "message": "熟人名稱的陌生帳號提出借款。",
    "title": "怎麼確認？",
    "options": [
      "只看頭像",
      "用原本熟悉的電話核實",
      "先匯款"
    ],
    "answer": 1,
    "explain": "獨立聯繫本人。"
  },
  {
    "id": "f7",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "message": "你自己開啟官方 App 查看訂單，沒有要求額外資料。",
    "title": "就描述而言，有明顯警訊嗎？",
    "options": [
      "未見明顯警訊，仍保持留意",
      "一定是詐騙"
    ],
    "answer": 0,
    "explain": "自行進入官方服務是較安全的查證方式，但不等於絕對安全。"
  },
  {
    "id": "f8",
    "knowledge": "shopping",
    "kind": "假網購",
    "message": "商品價格異常低且賣家催促立即付款。",
    "title": "應先做什麼？",
    "options": [
      "立即付款",
      "比價並查證交易保障"
    ],
    "answer": 1,
    "explain": "不要因急迫感跳過查證。"
  },
  {
    "id": "f9",
    "knowledge": "investment",
    "kind": "假投資",
    "message": "投資平台無法提領並要求再付費。",
    "title": "應如何處理？",
    "options": [
      "再付費",
      "停止付款並諮詢165"
    ],
    "answer": 1,
    "explain": "避免追加損失。"
  },
  {
    "id": "f10",
    "knowledge": "identity",
    "kind": "冒用身分",
    "message": "可疑訊息自稱公務機關並催促你回覆。",
    "title": "哪種查證方式較安全？",
    "options": [
      "自行找官方電話",
      "直接回覆通知"
    ],
    "answer": 0,
    "explain": "獨立管道才能降低身分冒用風險。"
  }
];
