// V2.5 題庫；舊版進行中紀錄使用原題目快照，不重新解讀選項索引。
const LEGACY_CHALLENGES = [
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
    "explain": "來源與連結未核實。",
    "scene": "包裹通知",
    "context": "你正在等網購包裹。",
    "contact": "未核實的配送通知",
    "dialogue": [
      {
        "side": "other",
        "text": "收到一則陌生配送通知，附有未驗證連結。"
      },
      {
        "side": "me",
        "text": "我有訂單，但這個通知是哪來的？"
      },
      {
        "side": "other",
        "text": "訊息來源仍未確認。"
      }
    ],
    "reasons": [
      "來源與連結都未核實，應從原購物平台查看。",
      "有訂單並不能證明陌生通知是真的。"
    ]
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
    "explain": "投資具有風險，保證獲利值得警覺。",
    "scene": "投資群組",
    "context": "滑手機時看到投資推薦。",
    "contact": "陌生投資訊息",
    "dialogue": [
      {
        "side": "other",
        "text": "推薦內容把投資描述為完全沒有風險。"
      },
      {
        "side": "me",
        "text": "投資不是可能有虧損嗎？"
      },
      {
        "side": "other",
        "text": "訊息沒有說明風險或可靠的查證資料。"
      }
    ],
    "reasons": [
      "投資本身不等於詐騙，關鍵是內容是否可信。",
      "宣稱完全沒有風險，忽略了投資的基本風險。",
      "收到推薦本身不是判定依據，仍要查證內容。"
    ]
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
    "explain": "驗證碼不應交付他人。",
    "scene": "客服通知",
    "context": "網購完成後收到一則通知。",
    "contact": "未核實的客服通知",
    "dialogue": [
      {
        "side": "other",
        "text": "對方自稱客服，提出索取一次性驗證碼的要求。"
      },
      {
        "side": "me",
        "text": "我以為驗證碼只能自己使用？"
      },
      {
        "side": "other",
        "text": "客服身分尚未透過原平台確認。"
      }
    ],
    "reasons": [
      "驗證碼可能被用於授權操作，不宜交給他人。",
      "從原平台自行聯絡客服，可以避免依賴可疑身分。",
      "只詢問同一個未核實的聯絡人，不能獨立確認身分。"
    ]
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
    "explain": "可能失去平台交易保障。",
    "scene": "二手商品",
    "context": "你在購物平台找到想要的商品。",
    "contact": "未核實的賣家通知",
    "dialogue": [
      {
        "side": "other",
        "text": "賣家提出離開原平台付款的要求。"
      },
      {
        "side": "me",
        "text": "那平台還能保障我的交易嗎？"
      },
      {
        "side": "other",
        "text": "目前無法確認平台外交易是否有保障。"
      }
    ],
    "reasons": [
      "商品名稱不一定反映交易安全性。",
      "原平台本身不是這則訊息的主要警訊。",
      "離開原平台可能使交易失去原本的保障。"
    ]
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
    "explain": "不應因情緒壓力而跳過查證。",
    "scene": "網友借款",
    "context": "你認識一位新網友。",
    "contact": "網友訊息摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "對方提出借款要求，並希望不要告訴其他人。"
      },
      {
        "side": "me",
        "text": "我還不太了解對方的情況。"
      },
      {
        "side": "other",
        "text": "借款原因沒有經過獨立確認。"
      }
    ],
    "reasons": [
      "先暫停金錢往來並找可信的人討論，可降低壓力與風險。",
      "尚未核實情況就借款，可能造成金錢損失。"
    ]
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
    "explain": "獨立聯繫本人。",
    "scene": "朋友的新帳號",
    "context": "你收到一個使用熟人名稱的帳號訊息。",
    "contact": "未核實的帳號",
    "dialogue": [
      {
        "side": "other",
        "text": "帳號提出借款要求。"
      },
      {
        "side": "me",
        "text": "這個帳號不是我平常聯絡朋友的帳號。"
      },
      {
        "side": "other",
        "text": "目前只看到熟悉的名稱，身分尚未確認。"
      }
    ],
    "reasons": [
      "頭像與名稱不足以確認身分。",
      "透過原本熟悉的電話確認，較能排除身分冒用。",
      "尚未確認身分就匯款可能造成損失。"
    ]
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
    "explain": "自行進入官方服務是較安全的查證方式，但不等於絕對安全。",
    "scene": "自行查看訂單",
    "context": "你想確認包裹配送進度。",
    "contact": "官方 App 操作摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "你自行開啟原本使用的官方 App。"
      },
      {
        "side": "me",
        "text": "我只想查看訂單狀態。"
      },
      {
        "side": "other",
        "text": "畫面顯示訂單，沒有要求額外資料。"
      }
    ],
    "reasons": [
      "從自行開啟的官方入口查詢，描述中未見明顯警訊，但仍需留意。",
      "沒有足夠證據就認定是詐騙，也可能造成誤判。"
    ]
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
    "explain": "不要因急迫感跳過查證。",
    "scene": "限量折扣",
    "context": "你看到一件價格異常低的商品。",
    "contact": "商品訊息摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "賣家要求很快完成付款。"
      },
      {
        "side": "me",
        "text": "這個價格比我看到的其他商品低很多。"
      },
      {
        "side": "other",
        "text": "賣家尚未提供可獨立確認的交易資訊。"
      }
    ],
    "reasons": [
      "急著付款可能忽略商品資訊和交易保障。",
      "先比價與確認保障，能降低受急迫感影響的風險。"
    ]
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
    "explain": "避免追加損失。",
    "scene": "提領異常",
    "context": "你正在查看一個尚未核實的投資平台。",
    "contact": "平台狀態摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "提領沒有成功，平台又提出額外付款要求。"
      },
      {
        "side": "me",
        "text": "我還沒拿回原本的錢。"
      },
      {
        "side": "other",
        "text": "目前沒有可靠資訊證明再次付款能解決問題。"
      }
    ],
    "reasons": [
      "再付費不代表能取回款項，可能造成追加損失。",
      "先停止付款，透過165及可信的金融機構尋求協助。"
    ]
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
    "explain": "獨立管道才能降低身分冒用風險。",
    "scene": "機關通知",
    "context": "你收到一則自稱公務機關的通知。",
    "contact": "未核實的通知",
    "dialogue": [
      {
        "side": "other",
        "text": "通知要求盡快回覆。"
      },
      {
        "side": "me",
        "text": "我不確定這個聯絡人是不是真的。"
      },
      {
        "side": "other",
        "text": "通知的身分與內容尚未獨立核實。"
      }
    ],
    "reasons": [
      "自行搜尋官方聯絡管道，避免依賴原訊息提供的資訊。",
      "直接回覆不能證明對方是所聲稱的機關。"
    ]
  },
  {
    "id": "f11",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "message": "收到一則要求重新驗證校園帳號的通知。",
    "title": "你接下來會怎麼做？",
    "options": [
      "自行開啟學校官方入口確認",
      "先把通知轉傳給同學",
      "直接使用通知內的入口"
    ],
    "answer": 0,
    "explain": "先透過既有官方入口確認，不依賴未核實的通知。",
    "scene": "校園帳號通知",
    "context": "你正在準備查看課程資料。",
    "contact": "未核實的帳號通知",
    "dialogue": [
      {
        "side": "other",
        "text": "收到一則要求重新驗證校園帳號的通知。"
      },
      {
        "side": "me",
        "text": "我平常都是從學校入口登入。"
      },
      {
        "side": "other",
        "text": "通知的來源尚未確認。"
      }
    ],
    "reasons": [
      "從已知的官方入口查證，可避開可疑連結。",
      "轉傳未核實的通知可能讓更多人接觸風險。",
      "未核實的入口可能導向不可信頁面。"
    ]
  },
  {
    "id": "f12",
    "knowledge": "shopping",
    "kind": "假網購",
    "message": "你自行開啟原購物平台，看到訂單已出貨。",
    "title": "目前比較合理的判斷是？",
    "options": [
      "收到配送資訊就一定是詐騙",
      "目前未見明顯警訊，繼續使用原平台",
      "另外尋找陌生的配送連結"
    ],
    "answer": 1,
    "explain": "從已知官方入口確認訂單是較安全的做法，但仍需保持留意。",
    "scene": "正常訂單通知",
    "context": "你在原購物平台查詢訂單。",
    "contact": "官方 App 操作摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "你自行開啟原購物平台，看到訂單已出貨。"
      },
      {
        "side": "me",
        "text": "我可以在原平台查看配送資訊。"
      },
      {
        "side": "other",
        "text": "畫面未要求額外付款或個資。"
      }
    ],
    "reasons": [
      "配送資訊本身不能證明詐騙。",
      "依描述尚未見明顯警訊，原平台是較可信的查詢管道。",
      "不必要的陌生連結可能增加風險。"
    ]
  },
  {
    "id": "f13",
    "knowledge": "service",
    "kind": "假客服",
    "message": "一則陌生訊息聲稱訂單退款需要額外確認。",
    "title": "哪個行動比較適合？",
    "options": [
      "只依訊息內容判斷",
      "先不處理，等對方再聯絡",
      "從原購物平台聯絡官方客服"
    ],
    "answer": 2,
    "explain": "退款疑問應直接聯絡已知官方客服，不依賴陌生訊息。",
    "scene": "退款疑問",
    "context": "你在購物後想確認退款進度。",
    "contact": "未核實的客服通知",
    "dialogue": [
      {
        "side": "other",
        "text": "一則陌生訊息聲稱訂單退款需要額外確認。"
      },
      {
        "side": "me",
        "text": "我可以從購物紀錄查到訂單。"
      },
      {
        "side": "other",
        "text": "對方身分仍未確認。"
      }
    ],
    "reasons": [
      "看起來熟悉的內容並不代表身分可信。",
      "暫停是合理的第一步，但主動獨立查證更能確認問題。",
      "從原平台查詢退款狀態，可降低假客服風險。"
    ]
  },
  {
    "id": "f14",
    "knowledge": "identity",
    "kind": "冒用身分",
    "message": "新帳號提出涉及個人資料的要求。",
    "title": "你會如何處理？",
    "options": [
      "透過原本的聯絡方式確認",
      "看到熟悉名字就提供資料",
      "先請其他同學也提供資料"
    ],
    "answer": 0,
    "explain": "熟悉名稱不等於身分可信，應透過獨立管道確認。",
    "scene": "群組通知",
    "context": "班級群組出現一個自稱同學的新帳號。",
    "contact": "群組訊息摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "新帳號提出涉及個人資料的要求。"
      },
      {
        "side": "me",
        "text": "我不確定這是不是本人的帳號。"
      },
      {
        "side": "other",
        "text": "目前沒有其他可信資訊可以確認。"
      }
    ],
    "reasons": [
      "獨立確認本人，能降低資料交給冒用者的風險。",
      "名稱和頭像可以被冒用。",
      "未查證就鼓勵他人提供資料可能擴大風險。"
    ]
  },
  {
    "id": "f15",
    "knowledge": "investment",
    "kind": "假投資",
    "message": "文章說明價格波動及可能虧損。",
    "title": "目前可以得出什麼結論？",
    "options": [
      "沒有足夠證據認定詐騙，仍應查證",
      "有提到投資就一定是詐騙",
      "沒有付款要求就一定可信"
    ],
    "answer": 0,
    "explain": "風險教育內容本身不代表詐騙，也不能因此保證來源可信。",
    "scene": "投資文章",
    "context": "你閱讀一篇公開的投資教育文章。",
    "contact": "公開資訊摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "文章說明價格波動及可能虧損。"
      },
      {
        "side": "me",
        "text": "我還需要查證作者及資料來源。"
      },
      {
        "side": "other",
        "text": "文章並未要求付款或提供資料。"
      }
    ],
    "reasons": [
      "依目前資訊保留判斷，並查證來源較合理。",
      "投資主題本身不足以判斷是詐騙。",
      "未要求付款不等於所有資訊都可信。"
    ]
  },
  {
    "id": "f16",
    "knowledge": "romance",
    "kind": "假交友",
    "message": "對方提出分享個人資料的要求。",
    "title": "哪種方式較能保護隱私？",
    "options": [
      "先提供資料表示信任",
      "拒絕分享敏感資料，必要時找可信的人討論",
      "只要對方看起來友善就不用擔心"
    ],
    "answer": 1,
    "explain": "友善互動不代表身分已確認。應保護個資並尊重自己的界線。",
    "scene": "網友分享資料",
    "context": "你與新認識的網友聊天。",
    "contact": "網友訊息摘要",
    "dialogue": [
      {
        "side": "other",
        "text": "對方提出分享個人資料的要求。"
      },
      {
        "side": "me",
        "text": "我還沒有確認對方身分。"
      },
      {
        "side": "other",
        "text": "你可以選擇是否繼續對話。"
      }
    ],
    "reasons": [
      "敏感資料一旦交付，可能難以收回。",
      "拒絕分享敏感資料並尋求可信協助，能保護隱私。",
      "友善的態度不足以證明對方身分。"
    ]
  },
  {
    "id": "f17",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "message": "通知聲稱帳號有異常，但來源不明。",
    "title": "你會採取哪個行動？",
    "options": [
      "忽略所有安全提醒",
      "從通知提供的入口操作",
      "自行開啟官方 App 檢查安全狀態"
    ],
    "answer": 2,
    "explain": "不要因陌生通知而恐慌，也不要忽略可能的異常。",
    "scene": "登入提醒",
    "context": "你收到一則陌生的帳號安全提醒。",
    "contact": "未核實的安全通知",
    "dialogue": [
      {
        "side": "other",
        "text": "通知聲稱帳號有異常，但來源不明。"
      },
      {
        "side": "me",
        "text": "我想先確認帳號是否真的有問題。"
      },
      {
        "side": "other",
        "text": "你仍可使用平常的官方 App。"
      }
    ],
    "reasons": [
      "可能錯過真正的異常提醒，應採取獨立查證。",
      "未核實的入口可能帶來額外風險。",
      "自行使用可信的官方入口查詢較安全。"
    ]
  },
  {
    "id": "f18",
    "knowledge": "service",
    "kind": "假客服",
    "message": "通知聲稱有一筆你不認得的交易。",
    "title": "下一步怎麼做比較適合？",
    "options": [
      "自行查詢交易紀錄，必要時聯絡銀行官方客服",
      "直接認定是假訊息，不做任何確認",
      "只依原通知內容決定"
    ],
    "answer": 0,
    "explain": "應透過可信官方管道確認交易；有異常時立即聯絡銀行。",
    "scene": "銀行交易提醒",
    "context": "你收到一則不確定真假的交易提醒。",
    "contact": "未核實的交易通知",
    "dialogue": [
      {
        "side": "other",
        "text": "通知聲稱有一筆你不認得的交易。"
      },
      {
        "side": "me",
        "text": "我可以自己開啟銀行 App 查詢。"
      },
      {
        "side": "other",
        "text": "目前尚未確認是否真的發生交易。"
      }
    ],
    "reasons": [
      "獨立查詢能確認有無異常，必要時可及時求助。",
      "如果真的存在異常，完全不確認可能延誤處理。",
      "未核實的通知不宜作為唯一依據。"
    ]
  }
];
const V25_CHALLENGES = [
  {
    "id": "f1",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "包裹進度突然改變",
    "context": "週末你有兩件網購包裹等待配送。",
    "dialogue": [
      {
        "role": "配送摘要",
        "text": "其中一件顯示待確認；通知帶有未核實入口。",
        "side": "other"
      },
      {
        "role": "原購物紀錄",
        "text": "其中一件仍在運送。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "目前先確認什麼？",
    "options": [
      "等到明天再看",
      "自行開啟原訂單查配送狀態",
      "只看通知上的配送名稱"
    ],
    "optionIds": [
      "f1-1",
      "f1-2",
      "f1-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "等待可避免立即操作，但仍未釐清是否真的有配送問題。",
      "原訂單是獨立資訊來源，可核對包裹是否對得上。",
      "配送名稱可能正確也可能被冒用，無法單獨證明來源。"
    ],
    "answer": 1,
    "explain": "從原購物平台或已知物流客服查詢，不使用通知入口。",
    "goal": "目前先確認什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f2",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "compare",
    "risk": "alert",
    "difficulty": 2,
    "scene": "投資群組的兩種資訊",
    "context": "朋友傳來兩份投資介紹，你想了解差別。",
    "dialogue": [
      {
        "role": "資料 A",
        "text": "強調獲利不會受市場影響，機構未確認。",
        "side": "other"
      },
      {
        "role": "資料 B",
        "text": "說明可能虧損與費用，但資格也待核實。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪一項判斷較有根據？",
    "options": [
      "兩份都需查證，A 另有不合理獲利警訊",
      "B 有說明風險，因此已確認合法",
      "只比較群組中支持兩份資料的人數"
    ],
    "optionIds": [
      "f2-1",
      "f2-2",
      "f2-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "B 揭露風險不等於合法，但 A 的無風險宣稱值得警覺。",
      "風險揭露不能取代機構資格查核。",
      "支持人數無法證明資格或獲利。"
    ],
    "answer": 0,
    "explain": "從金管會或已知金融機構查核資格；不匯款給未核實對象。",
    "goal": "哪一項判斷較有根據？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f3",
    "knowledge": "service",
    "kind": "假客服",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "客服的訂單資訊",
    "context": "午休時，你接到關於昨天網購的通知。",
    "dialogue": [
      {
        "role": "客服身分待確認者",
        "text": "［摘要］知道部分訂單資訊，涉及一次性驗證碼。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "知道你買過什麼，就一定是客服嗎？",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "如何處理目前的要求？",
    "options": [
      "先確認對方能否說出完整訂單",
      "不交付驗證碼，從原平台查客服",
      "只把通知留著，不查帳號狀態"
    ],
    "optionIds": [
      "f3-1",
      "f3-2",
      "f3-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "知道更多訂單細節仍不能驗證客服身分。",
      "驗證碼涉及授權，獨立查證可降低冒用風險。",
      "保存有用，但若帳號可能有異常，應確認狀態。"
    ],
    "answer": 1,
    "explain": "自行進入原平台客服與安全設定，勿分享驗證碼。",
    "goal": "如何處理目前的要求？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f4",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "二手耳機交易",
    "context": "你在二手平台看中一副耳機，想節省費用。",
    "dialogue": [
      {
        "role": "賣家摘要",
        "text": "商品仍在平台，提出平台外交易方式。",
        "side": "other"
      },
      {
        "role": "平台說明",
        "text": "保障適用於符合規則的交易。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪個考量最重要？",
    "options": [
      "請賣家提供更多商品照片",
      "先比較其他賣家的售價",
      "查平台規則並保留受保障的付款流程"
    ],
    "optionIds": [
      "f4-1",
      "f4-2",
      "f4-3"
    ],
    "levels": [
      "check",
      "check",
      "safe"
    ],
    "reasons": [
      "照片可看外觀，不能確定付款後是否有保障。",
      "比價有幫助，但未解決交易保障問題。",
      "交易保障與付款流程有關，不只取決於商品價格。"
    ],
    "answer": 2,
    "explain": "保留平台內的交易紀錄及合規流程；無法確認時先停止。",
    "goal": "哪個考量最重要？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f5",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "網友的臨時困難",
    "context": "你與一位網友聊了幾週，平常分享生活。",
    "dialogue": [
      {
        "role": "網友訊息摘要",
        "text": "提及財務困難，提出借款並希望不讓他人知道。",
        "side": "other"
      },
      {
        "role": "朋友",
        "text": "你有辦法找別的資訊確認嗎？",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "你可以如何回應？",
    "options": [
      "暫停金錢往來，找可信任的人討論",
      "先聽對方完整說明，但暫不付款",
      "因關係熟悉而把借款當作一般請求"
    ],
    "optionIds": [
      "f5-1",
      "f5-2",
      "f5-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "保持支持並不需要承擔未核實的財務要求。",
      "理解情況可以保留溝通，仍需獨立查證且注意壓力。",
      "熟悉感不等於身分及借款原因已核實。"
    ],
    "answer": 0,
    "explain": "不交付款項或敏感資料；必要時找可信親友或165討論。",
    "goal": "你可以如何回應？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f6",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "朋友換了帳號？",
    "context": "你和朋友約好週末吃飯，突然看到陌生帳號。",
    "dialogue": [
      {
        "role": "新帳號摘要",
        "text": "使用朋友姓名與照片，提出借款。",
        "side": "other"
      },
      {
        "role": "你的聯絡簿",
        "text": "仍保存朋友原來的電話。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "如何辨認是不是本人？",
    "options": [
      "請新帳號再傳一張生活照片",
      "從既有電話聯繫朋友",
      "請共同朋友看看頭像像不像"
    ],
    "optionIds": [
      "f6-1",
      "f6-2",
      "f6-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "照片可能來自舊貼文，仍屬同一資訊來源。",
      "不使用新帳號提供的聯絡方式，可獨立核實。",
      "共同朋友的印象不是身分確認。"
    ],
    "answer": 1,
    "explain": "以原本保存的電話或當面核實，未確認前不付款。",
    "goal": "如何辨認是不是本人？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f7",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "normal",
    "difficulty": 1,
    "scene": "查看自己的訂單",
    "context": "你想知道明天是否需要在家收包裹。",
    "dialogue": [
      {
        "role": "情境資訊",
        "text": "你自行開啟平常使用的購物 App。",
        "side": "other"
      },
      {
        "role": "訂單",
        "text": "商品與預期一致，僅顯示配送狀態。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "目前可以合理判斷什麼？",
    "options": [
      "未見明顯警訊，照常留意訂單",
      "因為是網路服務就暫停使用",
      "只要 App 熟悉，以後任何通知都可信"
    ],
    "optionIds": [
      "f7-1",
      "f7-2",
      "f7-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "入口由自己開啟且資訊一致，但不是永久安全保證。",
      "暫停無害，但目前沒有足夠證據認定異常。",
      "此次正常不代表未來所有訊息來源相同。"
    ],
    "answer": 0,
    "explain": "繼續使用熟悉的官方入口；有異常要求時再查證。",
    "goal": "目前可以合理判斷什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f8",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "限量優惠的取捨",
    "context": "你在社群看到促銷資訊，價格低於其他店家。",
    "dialogue": [
      {
        "role": "商品摘要",
        "text": "價格很低、期限很短；未確認商家及交易保障。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "優惠可能是真的，也可能有問題。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪項資訊最需要先補足？",
    "options": [
      "商品的顏色和規格",
      "商家身分、退貨及交易保障",
      "貼文的按讚數和分享數"
    ],
    "optionIds": [
      "f8-1",
      "f8-2",
      "f8-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "規格影響是否適用，但不能解決商家可信度問題。",
      "這些資訊直接影響付款及售後風險，應從獨立來源確認。",
      "互動數量不能證明交易可靠。"
    ],
    "answer": 1,
    "explain": "先比價、查證商家及平台保障，不因期限縮短查證時間。",
    "goal": "哪項資訊最需要先補足？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f9",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "無法提領的資金",
    "context": "有人曾在未核實投資平台付款，如今提領失敗。",
    "dialogue": [
      {
        "role": "畫面摘要",
        "text": "提領未成功，另有追加款項要求。",
        "side": "other"
      },
      {
        "role": "交易紀錄",
        "text": "已有先前付款的證明。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "現在優先處理什麼？",
    "options": [
      "先停止追加付款、保存紀錄並聯絡銀行及165",
      "先在平台內等待回覆",
      "只在投資群組詢問其他成員"
    ],
    "optionIds": [
      "f9-1",
      "f9-2",
      "f9-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "可降低追加損失並及早尋求協助，不能保證追回款項。",
      "等待不會直接增加款項，但可能延誤金融機構協助。",
      "群組資訊不是獨立證據，應聯絡銀行及警方。"
    ],
    "answer": 0,
    "explain": "立即聯絡原付款銀行、165或警方，保存交易與聯絡紀錄。",
    "goal": "現在優先處理什麼？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f10",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "機關通知與公告",
    "context": "你收到一則自稱機關的通知，內容涉及個人事項。",
    "dialogue": [
      {
        "role": "訊息摘要",
        "text": "要求回覆，但來源尚未確認。",
        "side": "other"
      },
      {
        "role": "自行搜尋的官方公告",
        "text": "僅有一般作業說明，沒有個案結果。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "如何確認個案真偽？",
    "options": [
      "用已知官方網站查電話再詢問",
      "看通知的格式是否正式",
      "先不理會所有公務通知"
    ],
    "optionIds": [
      "f10-1",
      "f10-2",
      "f10-3"
    ],
    "levels": [
      "safe",
      "uncertain",
      "check"
    ],
    "reasons": [
      "一般公告無法確認個案，獨立聯絡可核實。",
      "版面只能當輔助，不能證明是官方。",
      "可避免可疑互動，但可能錯過需要處理的真實事項。"
    ],
    "answer": 0,
    "explain": "自行找官方總機或服務窗口確認，不提供非必要資料。",
    "goal": "如何確認個案真偽？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f11",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "校園帳號通知",
    "context": "下課後班群有人提到學校帳號異常。",
    "dialogue": [
      {
        "role": "同學",
        "text": "我也收到一則帳號通知。",
        "side": "other"
      },
      {
        "role": "通知摘要",
        "text": "要求重新確認帳號，來源及入口未核實。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "如何確認是不是全校系統問題？",
    "options": [
      "先問更多同學是否收到",
      "直接到校方已知入口或資訊中心查詢",
      "等到帳號真的不能用再說"
    ],
    "optionIds": [
      "f11-1",
      "f11-2",
      "f11-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "可了解影響範圍，但多個人收到也不證明官方來源。",
      "官方入口及資訊中心能提供獨立資訊。",
      "暫停可疑操作是好事，但可能延誤帳號保護。"
    ],
    "answer": 1,
    "explain": "從學校官網找資訊中心，勿使用陌生通知入口。",
    "goal": "如何確認是不是全校系統問題？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f12",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "compare",
    "risk": "normal",
    "difficulty": 2,
    "scene": "兩則配送資訊",
    "context": "你在購物平台買了課堂用品。",
    "dialogue": [
      {
        "role": "資料 A",
        "text": "自行開啟原訂單，顯示配送中。",
        "side": "other"
      },
      {
        "role": "資料 B",
        "text": "原平台內建通知顯示相同狀態，無額外付款要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "目前應如何看待這兩則資訊？",
    "options": [
      "兩者一致，可依原平台正常追蹤",
      "仍要到陌生網站比對更多資料",
      "因為配送狀態可能變動，先暫停所有訂單"
    ],
    "optionIds": [
      "f12-1",
      "f12-2",
      "f12-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "來源與預期一致且未要求額外資料，目前未見明顯警訊。",
      "新增未核實來源反而可能引入風險。",
      "狀態變動正常，沒有必要只因不確定而停止正常流程。"
    ],
    "answer": 0,
    "explain": "沿用原訂單追蹤；若出現額外要求，再自行查證。",
    "goal": "目前應如何看待這兩則資訊？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f13",
    "knowledge": "service",
    "kind": "假客服",
    "format": "decision",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "退款金額有疑問",
    "context": "你退了一件衣服，收到與預期金額不同的退款通知。",
    "dialogue": [
      {
        "role": "退款通知",
        "text": "金額有差異，聯絡人未確認。",
        "side": "other"
      },
      {
        "role": "原訂單",
        "text": "退貨已受理，退款明細尚待更新。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "如何釐清差額？",
    "options": [
      "等原訂單更新，再從平台查詢",
      "只比對通知的金額",
      "透過原平台客服查退款明細"
    ],
    "optionIds": [
      "f13-1",
      "f13-2",
      "f13-3"
    ],
    "levels": [
      "check",
      "uncertain",
      "safe"
    ],
    "reasons": [
      "等候合理，但若逾平台期限仍有差額，需主動聯絡。",
      "金額吻合與否不足以確認通知來源。",
      "直接核對原交易流程，不必依賴陌生通知。"
    ],
    "answer": 2,
    "explain": "從原訂單聯絡客服；退款不需將驗證碼交給陌生人。",
    "goal": "如何釐清差額？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f14",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "班群活動名單",
    "context": "社團正在統計活動參加人數。",
    "dialogue": [
      {
        "role": "群組新帳號摘要",
        "text": "名稱與幹部相同，要求填寫非必要身分資料。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "平常只需要暱稱和參加意願。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪個方法較能保護大家？",
    "options": [
      "透過原聯絡方式找幹部核對用途",
      "請群組其他人先確認是否已填",
      "只提供部分資料以免錯過報名"
    ],
    "optionIds": [
      "f14-1",
      "f14-2",
      "f14-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "可核實身分及必要欄位，避免多收資料。",
      "他人填過不證明用途合理，也不宜擴散要求。",
      "即使部分個資也可能不必要，應先核實目的。"
    ],
    "answer": 0,
    "explain": "向原幹部或校方確認資料用途，只提供必要資訊。",
    "goal": "哪個方法較能保護大家？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f15",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "一篇理財文章",
    "context": "你看到分享基金知識的文章，沒有付款要求。",
    "dialogue": [
      {
        "role": "文章摘要",
        "text": "有市場觀點及報酬數字，引用來源不完整。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "文章沒有賣東西，應該沒問題吧？",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "能合理下什麼結論？",
    "options": [
      "目前不足以認定詐騙或可信，先核對資料",
      "當一般閱讀即可，不必核對數字",
      "只看文章是否符合自己的想法"
    ],
    "optionIds": [
      "f15-1",
      "f15-2",
      "f15-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "未要求付款不表示數據正確，來源仍需確認。",
      "不交易可降低財務風險，但錯誤資訊仍會影響判斷。",
      "認同內容不代表證據充分。"
    ],
    "answer": 0,
    "explain": "核對原始資料及日期；金融決策不要只依單一文章。",
    "goal": "能合理下什麼結論？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f16",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "分享生活與隱私",
    "context": "網友最近想更了解你的生活。",
    "dialogue": [
      {
        "role": "聊天摘要",
        "text": "對方詢問與日常聊天無關的證件資料。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "不確定這些資料對聊天有什麼用途。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "如何維持界線？",
    "options": [
      "問用途並先不提供資料",
      "不交付敏感資料，必要時向可信的人求助",
      "只遮住部分欄位再分享"
    ],
    "optionIds": [
      "f16-1",
      "f16-2",
      "f16-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "暫停是合理的，但說明本身仍需查證。",
      "沒有合理必要性時可拒絕，不必以個資證明信任。",
      "其他可辨識資訊仍可能被濫用。"
    ],
    "answer": 1,
    "explain": "保護證件、住址及帳號資訊；感到壓力時停止互動。",
    "goal": "如何維持界線？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f17",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "登入位置提醒",
    "context": "你剛換過手機，晚上收到登入提醒。",
    "dialogue": [
      {
        "role": "通知摘要",
        "text": "顯示新的裝置，但來源不明。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "今天確實曾在新手機登入。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "怎麼區分自己的登入與異常？",
    "options": [
      "把通知直接刪掉",
      "先比對提醒中的裝置名稱",
      "自行開啟服務的安全設定核對活動"
    ],
    "optionIds": [
      "f17-1",
      "f17-2",
      "f17-3"
    ],
    "levels": [
      "check",
      "check",
      "safe"
    ],
    "reasons": [
      "避免誤點，但可能漏掉真正的異常登入。",
      "名稱有參考價值，但仍需從官方安全紀錄確認。",
      "可比較時間、裝置及登入紀錄，不依賴通知入口。"
    ],
    "answer": 2,
    "explain": "若有不認識的活動，從官方設定登出陌生裝置、改密碼及啟用多因素驗證。",
    "goal": "怎麼區分自己的登入與異常？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f18",
    "knowledge": "service",
    "kind": "假客服",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "交易通知不認得",
    "context": "晚上收到一筆不熟悉的刷卡提醒。",
    "dialogue": [
      {
        "role": "交易摘要",
        "text": "商家名稱不熟悉，尚未確定是否為自己消費。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "今天曾有訂閱服務自動續約。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "現在應優先怎麼做？",
    "options": [
      "從銀行官方 App 核對交易，必要時聯絡銀行",
      "等明天收到帳單再確認",
      "只比對通知的商家名稱"
    ],
    "optionIds": [
      "f18-1",
      "f18-2",
      "f18-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "先查正式紀錄；若仍不認得，立即請銀行協助。",
      "等待可能延誤異常交易處理。",
      "商家名稱可能與店名不同，也不能單靠提醒排除盜刷。"
    ],
    "answer": 0,
    "explain": "若確認或懷疑非本人交易，立即聯絡發卡銀行並保存紀錄。",
    "goal": "現在應優先怎麼做？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f19",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "打工職缺的資料來源",
    "context": "你準備找假日工讀，看見兩個職缺。",
    "dialogue": [
      {
        "role": "職缺 A",
        "text": "校方就業平台有公司名稱與工作內容。",
        "side": "other"
      },
      {
        "role": "職缺 B",
        "text": "社群轉貼，雇主與工作細節未核實。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "怎麼選擇下一步？",
    "options": [
      "先從校方或公司已知管道核實兩者",
      "只選時薪較高的一份",
      "把社群職缺都視為詐騙"
    ],
    "optionIds": [
      "f19-1",
      "f19-2",
      "f19-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "A 的資訊較完整，但平台刊登不等於已驗證全部內容。",
      "待遇是考量之一，不能代替雇主及工作內容查證。",
      "資訊不足不等同已證實詐騙。"
    ],
    "answer": 0,
    "explain": "查公司與職缺、工作地點和條件；遇不合理費用或敏感資料要求先停。",
    "goal": "怎麼選擇下一步？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f20",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "遊戲虛擬物品交易",
    "context": "朋友想與你討論遊戲內物品的交易。",
    "dialogue": [
      {
        "role": "交易摘要",
        "text": "對方提議遊戲外交易，保障及平台規範不清楚。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "不確定這項交易是否符合服務條款。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "要先確認哪件事？",
    "options": [
      "先看對方的交易評價",
      "先確認官方規則與帳號安全",
      "請朋友當中間人"
    ],
    "optionIds": [
      "f20-1",
      "f20-2",
      "f20-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "評價僅輔助，不能證明交易符合規則或有保障。",
      "部分交易可能違反條款，離開官方管道也可能失去保障。",
      "朋友無法替平台提供保障，也可能受到牽連。"
    ],
    "answer": 1,
    "explain": "遵守平台規則，不分享帳號或驗證碼，不使用未核實交易管道。",
    "goal": "要先確認哪件事？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f21",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "社群帳號被冒用",
    "context": "同學傳訊息說有人用你的照片建立新帳號。",
    "dialogue": [
      {
        "role": "同學",
        "text": "那個帳號不是你嗎？",
        "side": "other"
      },
      {
        "role": "你",
        "text": "原本帳號仍可登入，沒有建立第二個帳號。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "如何先處理？",
    "options": [
      "提醒聯絡人並向平台檢舉冒用",
      "只更換自己頭像",
      "只請一位同學私下詢問對方"
    ],
    "optionIds": [
      "f21-1",
      "f21-2",
      "f21-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "能降低他人受誤導的風險，並透過官方流程處理。",
      "可避免部分混淆，但冒用帳號仍存在。",
      "未必能確認身分，可能增加同學接觸可疑帳號的風險。"
    ],
    "answer": 0,
    "explain": "保存冒用證據，檢查自己的帳號安全，透過官方平台檢舉。",
    "goal": "如何先處理？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f22",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "熟悉的聲音",
    "context": "家人出門時，你收到一段聽起來像他的語音。",
    "dialogue": [
      {
        "role": "語音摘要",
        "text": "內容涉及緊急金錢請求，來源未核實。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "聲音很熟悉，但聯絡方式和平常不同。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "什麼證據最有幫助？",
    "options": [
      "仔細聽有沒有不自然的語調",
      "用平常保存的電話聯繫家人",
      "請另一位家人聽聽像不像"
    ],
    "optionIds": [
      "f22-1",
      "f22-2",
      "f22-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "可能有線索，但真實錄音也可能不清楚，AI 內容不一定有明顯異常。",
      "獨立聯繫比單靠聲音特徵可靠。",
      "他人印象是輔助，不是本人確認。"
    ],
    "answer": 1,
    "explain": "暫停金錢操作，獨立聯繫本人或身邊可信的人。",
    "goal": "什麼證據最有幫助？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f23",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "海報上的 QR Code",
    "context": "你在公共場所看見活動海報。",
    "dialogue": [
      {
        "role": "海報摘要",
        "text": "有一個未驗證的 QR Code；活動名稱看似熟悉。",
        "side": "other"
      },
      {
        "role": "校方公告",
        "text": "活動有官方報名入口。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪個資訊最值得優先確認？",
    "options": [
      "QR 圖案是否印刷清楚",
      "活動是否真的熱門",
      "從校方公告核對活動與報名入口"
    ],
    "optionIds": [
      "f23-1",
      "f23-2",
      "f23-3"
    ],
    "levels": [
      "uncertain",
      "check",
      "safe"
    ],
    "reasons": [
      "清晰度不能證明目的地可信。",
      "人氣不代表 QR Code 來源可信。",
      "不依賴公共海報上的未知入口即可確認活動。"
    ],
    "answer": 2,
    "explain": "自行開啟校方或主辦單位官方入口，勿透過不明 QR Code 輸入資料。",
    "goal": "哪個資訊最值得優先確認？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f24",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "曾輸入重複密碼",
    "context": "你回想起昨天在不明頁面輸入過一組常用密碼。",
    "dialogue": [
      {
        "role": "目前",
        "text": "原帳號仍可登入。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "這組密碼也在其他服務使用。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "優先處理什麼？",
    "options": [
      "從各官方服務改成不同密碼並檢查登入",
      "只改最常使用的帳號",
      "等到收到異常登入通知再改"
    ],
    "optionIds": [
      "f24-1",
      "f24-2",
      "f24-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "原帳號尚可使用不代表密碼未外洩，重複密碼會擴大影響。",
      "可保護一個帳號，但其他使用同密碼的服務仍有風險。",
      "可能失去及早阻止未授權登入的機會。"
    ],
    "answer": 0,
    "explain": "用可信裝置改密碼、登出陌生工作階段、啟用多因素驗證並聯絡官方客服。",
    "goal": "優先處理什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f25",
    "knowledge": "service",
    "kind": "假客服",
    "format": "compare",
    "risk": "normal",
    "difficulty": 2,
    "scene": "訂閱續約提醒",
    "context": "你有一項每月續約的服務。",
    "dialogue": [
      {
        "role": "銀行官方 App",
        "text": "自行開啟後看到與預期一致的金額。",
        "side": "other"
      },
      {
        "role": "服務官方設定",
        "text": "續約日期與交易相符，無額外要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪項判斷較恰當？",
    "options": [
      "目前可按正常續約處理，繼續留意",
      "仍要聯絡陌生客服確認",
      "僅因自動扣款就認為一定有問題"
    ],
    "optionIds": [
      "f25-1",
      "f25-2",
      "f25-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "獨立來源一致，未見異常要求。",
      "沒有必要依賴未核實的客服。",
      "自動續約本身不是詐騙證據。"
    ],
    "answer": 0,
    "explain": "確認續約設定及帳務；不認得交易時才向銀行查詢。",
    "goal": "哪項判斷較恰當？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f26",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "decision",
    "risk": "potential",
    "difficulty": 3,
    "scene": "工讀資料與必要性",
    "context": "你找到一家商店的工讀機會，尚未完成面試。",
    "dialogue": [
      {
        "role": "通知摘要",
        "text": "在身分與工作內容未核實前，提出多項敏感資料要求。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "仍不清楚雇主、工作地點及資料用途。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "如何繼續求職？",
    "options": [
      "只先提交部分證件資料",
      "確認雇主及工作內容，再詢問資料用途",
      "請同學也去應徵看看"
    ],
    "optionIds": [
      "f26-1",
      "f26-2",
      "f26-3"
    ],
    "levels": [
      "risk",
      "safe",
      "check"
    ],
    "reasons": [
      "部分證件資訊仍可能被濫用，應先核實必要性。",
      "先了解真正的雇用關係與必要資料，避免過早交付。",
      "他人應徵不是查證，可能讓更多人接觸風險。"
    ],
    "answer": 1,
    "explain": "從已知公司或校方就業窗口查核；拒絕不明款項及不必要的資料要求。",
    "goal": "如何繼續求職？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f27",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "商品遲遲未收到",
    "context": "你在交易平台付款後，商品超過預期配送時間。",
    "dialogue": [
      {
        "role": "原訂單",
        "text": "尚未出貨，平台仍有申訴入口。",
        "side": "other"
      },
      {
        "role": "賣家訊息摘要",
        "text": "延遲原因未經確認。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "如何保護自己的權益？",
    "options": [
      "先在平台內留下詢問紀錄並確認申訴期限",
      "只繼續等待賣家回覆",
      "立即公開對方所有個人資料"
    ],
    "optionIds": [
      "f27-1",
      "f27-2",
      "f27-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "延遲不一定是詐騙，但應保留保障及證據。",
      "等待可能合理，但要注意平台申訴期限。",
      "未確認事實前公開個資可能侵害隱私，也無助於正式申訴。"
    ],
    "answer": 0,
    "explain": "保留訂單與付款紀錄，依平台申訴；疑似受騙時聯絡銀行及165。",
    "goal": "如何保護自己的權益？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f28",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "網路朋友的投資建議",
    "context": "你在興趣社群認識了一位常聊天的網友。",
    "dialogue": [
      {
        "role": "網友訊息摘要",
        "text": "分享投資經驗，並有未核實平台的推薦。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "目前沒有足夠資料確認平台資格。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "應注意什麼？",
    "options": [
      "對方是否經常與你聊天",
      "平台資格及風險揭露是否可獨立核實",
      "只看對方分享的獲利畫面"
    ],
    "optionIds": [
      "f28-1",
      "f28-2",
      "f28-3"
    ],
    "levels": [
      "uncertain",
      "safe",
      "check"
    ],
    "reasons": [
      "聊天頻率不能證明金融資訊可靠。",
      "關係與投資可信度需要分開判斷。",
      "畫面不能驗證交易真實性或機構資格。"
    ],
    "answer": 1,
    "explain": "不因人際信任而付款，從金融主管機關或已知金融機構查證。",
    "goal": "應注意什麼？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f29",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "decision",
    "risk": "normal",
    "difficulty": 2,
    "scene": "校方正常公告",
    "context": "你自行開啟學校官網，查看教室異動。",
    "dialogue": [
      {
        "role": "官方課務公告",
        "text": "課程名稱、時間與你選課資料相符。",
        "side": "other"
      },
      {
        "role": "系統",
        "text": "只顯示資訊，沒有額外登入或付款要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "目前怎麼做較合理？",
    "options": [
      "依公告調整上課地點，留意後續更新",
      "因所有線上公告都可能有風險而不理會",
      "認定以後所有班群轉傳的公告都是真的"
    ],
    "optionIds": [
      "f29-1",
      "f29-2",
      "f29-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "入口由自己開啟，資訊相符且無額外要求，目前未見明顯警訊。",
      "警覺不代表應忽略正常資訊。",
      "班群轉傳的來源與本次自行查詢不同。"
    ],
    "answer": 0,
    "explain": "以校方正式公告為準；遇到有疑問的變更時向系辦核對。",
    "goal": "目前怎麼做較合理？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f30",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "親友已匯出款項",
    "context": "家人告訴你，剛才依未核實訊息匯款，現在聯絡不到對方。",
    "dialogue": [
      {
        "role": "目前",
        "text": "有銀行交易紀錄及訊息摘要。",
        "side": "other"
      },
      {
        "role": "家人",
        "text": "想知道是否能把款項追回。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "最需要先做什麼？",
    "options": [
      "等待對方自行退款",
      "立即聯絡匯款銀行、警方並保留證據",
      "只刪除訊息避免再次接觸"
    ],
    "optionIds": [
      "f30-1",
      "f30-2",
      "f30-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "等待可能延誤處理，無法確認會退款。",
      "及早求助有利於後續處理，但不能保證追回款項。",
      "刪除可能失去重要證據，應先保存並停止接觸。"
    ],
    "answer": 1,
    "explain": "聯絡銀行及警方，必要時撥165諮詢；避免向聲稱可代追回款項的陌生人付款。",
    "goal": "最需要先做什麼？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  }
];

// V2.6.2：白話情境，保留全部穩定 ID、題型、選項順序。
const CHALLENGES = [
  {
    "id": "f1",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "收到包裹異常簡訊",
    "context": "你在等網購包裹，突然收到一則陌生簡訊。",
    "dialogue": [
      {
        "role": "簡訊通知",
        "text": "包裹配送有問題，附有陌生連結。",
        "side": "other"
      },
      {
        "role": "購物 App",
        "text": "你上次查看時，包裹還在配送中。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想知道包裹是否真的出了問題，你應該先做什麼？",
    "options": [
      "等到明天再確認",
      "自己打開購物 App 查看訂單",
      "只看簡訊上的物流公司名稱"
    ],
    "optionIds": [
      "f1-1",
      "f1-2",
      "f1-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "等待可避免立即操作，但仍未釐清是否真的有配送問題。",
      "原訂單是獨立資訊來源，可核對包裹是否對得上。",
      "配送名稱可能正確也可能被冒用，無法單獨證明來源。"
    ],
    "answer": 1,
    "explain": "從原購物平台或已知物流客服查詢，不使用通知入口。",
    "goal": "想知道包裹是否真的出了問題，你應該先做什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f2",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "compare",
    "risk": "alert",
    "difficulty": 2,
    "scene": "兩份投資介紹",
    "context": "朋友轉傳兩份投資介紹，你還沒投入任何資金。",
    "dialogue": [
      {
        "role": "介紹 A",
        "text": "宣稱投資不會虧錢，沒有清楚的公司資料。",
        "side": "other"
      },
      {
        "role": "介紹 B",
        "text": "有寫明可能虧損和手續費，但公司是否合法仍不清楚。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "只看這兩份資料，哪個判斷最合理？",
    "options": [
      "兩份都要查證，A 宣稱不會虧錢尤其可疑",
      "B 有寫投資風險，所以一定合法",
      "哪份介紹支持的人多，就相信哪份"
    ],
    "optionIds": [
      "f2-1",
      "f2-2",
      "f2-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "B 揭露風險不等於合法，但 A 的無風險宣稱值得警覺。",
      "風險揭露不能取代機構資格查核。",
      "支持人數不能證明投資合法或可靠，仍需要查證公司與投資內容。"
    ],
    "answer": 0,
    "explain": "從金管會或已知金融機構查核資格；不匯款給未核實對象。",
    "goal": "只看這兩份資料，哪個判斷最合理？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f3",
    "knowledge": "service",
    "kind": "假客服",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "客服索取驗證碼",
    "context": "昨天你在網路購物，今天接到一通自稱客服的電話。",
    "dialogue": [
      {
        "role": "來電者",
        "text": "知道你買過的商品，要求你提供手機收到的驗證碼。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "手上剛好收到一則驗證碼簡訊。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "接到這通電話，你應該怎麼處理驗證碼？",
    "options": [
      "先請對方說出完整訂單資料",
      "不給驗證碼，自己到購物 App 聯絡客服",
      "先掛電話，但不檢查帳號是否異常"
    ],
    "optionIds": [
      "f3-1",
      "f3-2",
      "f3-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "知道更多訂單細節仍不能驗證客服身分。",
      "驗證碼涉及授權，獨立查證可降低冒用風險。",
      "保存有用，但若帳號可能有異常，應確認狀態。"
    ],
    "answer": 1,
    "explain": "自行進入原平台客服與安全設定，勿分享驗證碼。",
    "goal": "接到這通電話，你應該怎麼處理驗證碼？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f4",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "購買二手耳機",
    "context": "你在二手購物平台找到想買的耳機。",
    "dialogue": [
      {
        "role": "賣家",
        "text": "希望改到購物平台以外付款。",
        "side": "other"
      },
      {
        "role": "平台規則",
        "text": "只有符合平台規定的交易才有保障。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "付款之前，哪種做法最能保障你的交易？",
    "options": [
      "請賣家多拍幾張商品照片",
      "先比較其他賣家的價格",
      "確認平台規則，使用受保障的付款方式"
    ],
    "optionIds": [
      "f4-1",
      "f4-2",
      "f4-3"
    ],
    "levels": [
      "check",
      "check",
      "safe"
    ],
    "reasons": [
      "照片可看外觀，不能確定付款後是否有保障。",
      "比價有幫助，但未解決交易保障問題。",
      "交易保障與付款流程有關，不只取決於商品價格。"
    ],
    "answer": 2,
    "explain": "保留平台內的交易紀錄及合規流程；無法確認時先停止。",
    "goal": "付款之前，哪種做法最能保障你的交易？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f5",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "網友突然開口借錢",
    "context": "你和一位網友聊了幾週，還沒有見過面。",
    "dialogue": [
      {
        "role": "網友",
        "text": "說最近缺錢，希望你借錢給他，而且不要告訴別人。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "對方的實際情況還不清楚。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "面對這個借錢要求，你會怎麼做比較安全？",
    "options": [
      "先不借錢，找信任的親友討論",
      "先聽對方說明，但暫時不給錢",
      "因為聊得很熟，就直接借錢"
    ],
    "optionIds": [
      "f5-1",
      "f5-2",
      "f5-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "保持支持並不需要承擔未核實的財務要求。",
      "理解情況可以保留溝通，仍需獨立查證且注意壓力。",
      "即使聊得很熟，也不代表對方身分或借款原因是真的，直接借錢可能造成損失。"
    ],
    "answer": 0,
    "explain": "不交付款項或敏感資料；必要時找可信親友或165討論。",
    "goal": "面對這個借錢要求，你會怎麼做比較安全？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f6",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "朋友用新帳號借錢",
    "context": "突然有一個新帳號傳訊息給你，使用朋友的名字和照片。",
    "dialogue": [
      {
        "role": "新帳號",
        "text": "自稱是你的朋友，開口借錢。",
        "side": "other"
      },
      {
        "role": "你的通訊錄",
        "text": "還有這位朋友平常使用的電話號碼。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "哪個方法最能確認借錢的人真的是你的朋友？",
    "options": [
      "請新帳號再傳一張生活照",
      "打電話給原本通訊錄裡的朋友",
      "請共同朋友看看頭像像不像"
    ],
    "optionIds": [
      "f6-1",
      "f6-2",
      "f6-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "照片可能來自舊貼文，仍屬同一資訊來源。",
      "不使用新帳號提供的聯絡方式，可獨立核實。",
      "共同朋友的印象不是身分確認。"
    ],
    "answer": 1,
    "explain": "以原本保存的電話或當面核實，未確認前不付款。",
    "goal": "哪個方法最能確認借錢的人真的是你的朋友？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f7",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "normal",
    "difficulty": 1,
    "scene": "正常的包裹查詢",
    "context": "你想知道包裹什麼時候送到家。",
    "dialogue": [
      {
        "role": "操作方式",
        "text": "你自己打開平常使用的購物 App。",
        "side": "other"
      },
      {
        "role": "訂單畫面",
        "text": "商品和配送資訊都符合預期，沒有要求額外付款。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "就目前看到的情況，哪個判斷最合理？",
    "options": [
      "目前沒有明顯警訊，照常追蹤訂單",
      "只要是網路服務，就先停止使用",
      "以後任何自稱這個 App 的通知都能相信"
    ],
    "optionIds": [
      "f7-1",
      "f7-2",
      "f7-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "入口由自己開啟且資訊一致，但不是永久安全保證。",
      "暫停無害，但目前沒有足夠證據認定異常。",
      "此次正常不代表未來所有訊息來源相同。"
    ],
    "answer": 0,
    "explain": "繼續使用熟悉的官方入口；有異常要求時再查證。",
    "goal": "就目前看到的情況，哪個判斷最合理？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f8",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "社群上的超低價商品",
    "context": "你在社群平台看到一件比其他店家便宜很多的商品。",
    "dialogue": [
      {
        "role": "促銷資訊",
        "text": "價格很低，優惠時間很短。",
        "side": "other"
      },
      {
        "role": "商品頁面",
        "text": "還不清楚賣家是誰、能不能退貨。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "決定是否付款前，最需要確認哪一項資訊？",
    "options": [
      "商品的顏色和規格",
      "賣家身分、退貨方式與交易保障",
      "貼文有多少人按讚和分享"
    ],
    "optionIds": [
      "f8-1",
      "f8-2",
      "f8-3"
    ],
    "levels": [
      "check",
      "safe",
      "uncertain"
    ],
    "reasons": [
      "規格影響是否適用，但不能解決商家可信度問題。",
      "這些資訊直接影響付款及售後風險，應從獨立來源確認。",
      "互動數量不能證明交易可靠。"
    ],
    "answer": 1,
    "explain": "先比價、查證商家及平台保障，不因期限縮短查證時間。",
    "goal": "決定是否付款前，最需要確認哪一項資訊？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f9",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "投資的錢領不出來",
    "context": "有人先前在一個陌生投資平台投入資金，現在無法把錢領出來。",
    "dialogue": [
      {
        "role": "平台通知",
        "text": "提款失敗，要求再支付一筆費用。",
        "side": "other"
      },
      {
        "role": "付款紀錄",
        "text": "還保存著之前的轉帳資料。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "現在最重要的是先做什麼？",
    "options": [
      "停止再付款，保留紀錄並聯絡銀行及165",
      "先等平台客服回覆",
      "只問投資群組裡的其他成員"
    ],
    "optionIds": [
      "f9-1",
      "f9-2",
      "f9-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "可降低追加損失並及早尋求協助，不能保證追回款項。",
      "等待不會直接增加款項，但可能延誤金融機構協助。",
      "群組資訊不是獨立證據，應聯絡銀行及警方。"
    ],
    "answer": 0,
    "explain": "立即聯絡原付款銀行、165或警方，保存交易與聯絡紀錄。",
    "goal": "現在最重要的是先做什麼？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f10",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "收到自稱政府機關的通知",
    "context": "你收到一則自稱政府機關的訊息，要求你回覆個人事項。",
    "dialogue": [
      {
        "role": "陌生訊息",
        "text": "無法確定發送者是不是真的公務機關。",
        "side": "other"
      },
      {
        "role": "官方網站",
        "text": "只有一般業務說明，沒有你這件事的資料。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想知道這則通知是否真的來自政府機關，你該怎麼查？",
    "options": [
      "自己從官方網站找電話，再打電話詢問",
      "看通知的格式和用字是否正式",
      "以後收到任何政府通知都不理會"
    ],
    "optionIds": [
      "f10-1",
      "f10-2",
      "f10-3"
    ],
    "levels": [
      "safe",
      "uncertain",
      "check"
    ],
    "reasons": [
      "一般公告無法確認個案，獨立聯絡可核實。",
      "版面只能當輔助，不能證明是官方。",
      "可避免可疑互動，但可能錯過需要處理的真實事項。"
    ],
    "answer": 0,
    "explain": "自行找官方總機或服務窗口確認，不提供非必要資料。",
    "goal": "想知道這則通知是否真的來自政府機關，你該怎麼查？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f11",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "學校帳號異常通知",
    "context": "班級群組裡有同學說收到一則學校帳號異常的通知。",
    "dialogue": [
      {
        "role": "同學",
        "text": "我也有收到類似通知。",
        "side": "other"
      },
      {
        "role": "通知內容",
        "text": "要求重新確認帳號，但發送者和連結來源不明。",
        "side": "other"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "要知道學校帳號是否真的有問題，你應該去哪裡查詢？",
    "options": [
      "再問更多同學有沒有收到",
      "自己打開學校官方網站或詢問資訊中心",
      "等帳號真的不能登入再處理"
    ],
    "optionIds": [
      "f11-1",
      "f11-2",
      "f11-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "可了解影響範圍，但多個人收到也不證明官方來源。",
      "官方入口及資訊中心能提供獨立資訊。",
      "暫停可疑操作是好事，但可能延誤帳號保護。"
    ],
    "answer": 1,
    "explain": "從學校官網找資訊中心，勿使用陌生通知入口。",
    "goal": "要知道學校帳號是否真的有問題，你應該去哪裡查詢？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f12",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "compare",
    "risk": "normal",
    "difficulty": 2,
    "scene": "兩則正常的配送資訊",
    "context": "你網購了一些日用品，想知道配送進度。",
    "dialogue": [
      {
        "role": "購物 App 的訂單",
        "text": "你自己打開 App，看到商品正在配送。",
        "side": "other"
      },
      {
        "role": "App 內的通知",
        "text": "同樣顯示配送中，沒有要求另外付錢。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "看到兩則資訊一致，你現在怎麼做比較合理？",
    "options": [
      "繼續在原購物 App 追蹤配送",
      "找陌生網站再確認一次",
      "先取消或暫停所有網購訂單"
    ],
    "optionIds": [
      "f12-1",
      "f12-2",
      "f12-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "來源與預期一致且未要求額外資料，目前未見明顯警訊。",
      "新增未核實來源反而可能引入風險。",
      "狀態變動正常，沒有必要只因不確定而停止正常流程。"
    ],
    "answer": 0,
    "explain": "沿用原訂單追蹤；若出現額外要求，再自行查證。",
    "goal": "看到兩則資訊一致，你現在怎麼做比較合理？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f13",
    "knowledge": "service",
    "kind": "假客服",
    "format": "decision",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "退款金額不一致",
    "context": "你退了一件衣服，收到一則退款通知，金額和預期不同。",
    "dialogue": [
      {
        "role": "陌生通知",
        "text": "顯示退款金額，但不知道發送者是誰。",
        "side": "other"
      },
      {
        "role": "原購物 App",
        "text": "已受理退貨，還沒更新退款明細。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想確認實際會退多少錢，哪個方法最直接可靠？",
    "options": [
      "先等訂單更新，再從原平台查看",
      "只看陌生通知上的金額",
      "自己到原購物 App 聯絡官方客服"
    ],
    "optionIds": [
      "f13-1",
      "f13-2",
      "f13-3"
    ],
    "levels": [
      "check",
      "uncertain",
      "safe"
    ],
    "reasons": [
      "等候合理，但若逾平台期限仍有差額，需主動聯絡。",
      "金額吻合與否不足以確認通知來源。",
      "直接核對原交易流程，不必依賴陌生通知。"
    ],
    "answer": 2,
    "explain": "從原訂單聯絡客服；退款不需將驗證碼交給陌生人。",
    "goal": "想確認實際會退多少錢，哪個方法最直接可靠？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f14",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "群組有人要求填個資",
    "context": "社團群組正在統計活動參加人數。",
    "dialogue": [
      {
        "role": "新帳號",
        "text": "名字和社團幹部一樣，要求大家填寫額外的身分資料。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "以前報名只需要暱稱和參加意願。",
        "side": "other"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "你不確定這是幹部本人，應該怎麼確認？",
    "options": [
      "用原本的聯絡方式向幹部確認",
      "先問群組裡有沒有人已經填寫",
      "怕錯過報名，先填一部分個人資料"
    ],
    "optionIds": [
      "f14-1",
      "f14-2",
      "f14-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "可核實身分及必要欄位，避免多收資料。",
      "他人填過不證明用途合理，也不宜擴散要求。",
      "即使部分個資也可能不必要，應先核實目的。"
    ],
    "answer": 0,
    "explain": "向原幹部或校方確認資料用途，只提供必要資訊。",
    "goal": "你不確定這是幹部本人，應該怎麼確認？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f15",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "沒有來源的理財文章",
    "context": "你在網路看到一篇介紹基金的文章，沒有要求你付錢。",
    "dialogue": [
      {
        "role": "文章內容",
        "text": "提到報酬數字，但沒有完整的資料來源。",
        "side": "other"
      },
      {
        "role": "同學",
        "text": "覺得沒有賣東西就不會有問題。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "只靠這些資訊，能不能確定這篇文章可信？",
    "options": [
      "還不能確定，應先查數據和資料來源",
      "只是閱讀，不需要查證報酬數字",
      "只要文章符合自己的想法就相信"
    ],
    "optionIds": [
      "f15-1",
      "f15-2",
      "f15-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "未要求付款不表示數據正確，來源仍需確認。",
      "不交易可降低財務風險，但錯誤資訊仍會影響判斷。",
      "認同內容不代表證據充分。"
    ],
    "answer": 0,
    "explain": "核對原始資料及日期；金融決策不要只依單一文章。",
    "goal": "只靠這些資訊，能不能確定這篇文章可信？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "f16",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "網友想看你的證件",
    "context": "你和網友聊天時，對方突然詢問你的證件資料。",
    "dialogue": [
      {
        "role": "網友",
        "text": "想知道與平常聊天無關的證件資訊。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "不知道對方為什麼需要這些資料。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "哪種做法最能保護你的個人資料？",
    "options": [
      "先問清楚用途，暫時不給資料",
      "不提供敏感資料，有需要就找信任的人求助",
      "遮掉幾個欄位後把證件傳給對方"
    ],
    "optionIds": [
      "f16-1",
      "f16-2",
      "f16-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "暫停是合理的，但說明本身仍需查證。",
      "沒有合理必要性時可拒絕，不必以個資證明信任。",
      "其他可辨識資訊仍可能被濫用。"
    ],
    "answer": 1,
    "explain": "保護證件、住址及帳號資訊；感到壓力時停止互動。",
    "goal": "哪種做法最能保護你的個人資料？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f17",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "新手機登入提醒",
    "context": "你今天換了新手機，晚上收到一則新的裝置登入提醒。",
    "dialogue": [
      {
        "role": "陌生通知",
        "text": "寫著有新裝置登入，但不知道通知是否是真的。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "今天確實曾用新手機登入帳號。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "怎麼確認這次登入是不是自己操作的？",
    "options": [
      "直接刪掉通知",
      "只比對通知上寫的裝置名稱",
      "自己打開官方 App 的安全設定，查看登入紀錄"
    ],
    "optionIds": [
      "f17-1",
      "f17-2",
      "f17-3"
    ],
    "levels": [
      "check",
      "check",
      "safe"
    ],
    "reasons": [
      "避免誤點，但可能漏掉真正的異常登入。",
      "名稱有參考價值，但仍需從官方安全紀錄確認。",
      "可比較時間、裝置及登入紀錄，不依賴通知入口。"
    ],
    "answer": 2,
    "explain": "若有不認識的活動，從官方設定登出陌生裝置、改密碼及啟用多因素驗證。",
    "goal": "怎麼確認這次登入是不是自己操作的？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f18",
    "knowledge": "service",
    "kind": "假客服",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "不認識的信用卡消費",
    "context": "晚上收到一筆信用卡消費提醒，商家名稱你不認識。",
    "dialogue": [
      {
        "role": "消費通知",
        "text": "還不確定是不是自己的交易。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "今天可能有訂閱服務自動續約。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "為了及早發現可能的盜刷，你應該先做什麼？",
    "options": [
      "自己打開銀行 App 核對交易，有疑問就聯絡銀行",
      "等明天再看帳單",
      "只看通知上的商家名稱"
    ],
    "optionIds": [
      "f18-1",
      "f18-2",
      "f18-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "由自己開啟銀行官方 App 核對交易，有疑問立即聯絡銀行，避免延誤處理。",
      "等待可能延誤異常交易處理。",
      "商家名稱可能與店名不同，也不能單靠提醒排除盜刷。"
    ],
    "answer": 0,
    "explain": "若確認或懷疑非本人交易，立即聯絡發卡銀行並保存紀錄。",
    "goal": "為了及早發現可能的盜刷，你應該先做什麼？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f19",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "兩個網路打工職缺",
    "context": "你想找一份假日工讀，看到兩則徵才資訊。",
    "dialogue": [
      {
        "role": "職缺 A",
        "text": "學校就業平台刊登，有公司名稱和工作內容。",
        "side": "other"
      },
      {
        "role": "職缺 B",
        "text": "社群轉貼，公司和工作細節還不清楚。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想確定職缺是真的，下一步該怎麼做？",
    "options": [
      "透過學校或公司官方聯絡方式查證",
      "只選時薪比較高的工作",
      "直接認定所有社群職缺都是詐騙"
    ],
    "optionIds": [
      "f19-1",
      "f19-2",
      "f19-3"
    ],
    "levels": [
      "safe",
      "check",
      "uncertain"
    ],
    "reasons": [
      "A 的資訊較完整，但平台刊登不等於已驗證全部內容。",
      "待遇是考量之一，不能代替雇主及工作內容查證。",
      "資訊不足不等同已證實詐騙。"
    ],
    "answer": 0,
    "explain": "查公司與職缺、工作地點和條件；遇不合理費用或敏感資料要求先停。",
    "goal": "想確定職缺是真的，下一步該怎麼做？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f20",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "遊戲道具交易",
    "context": "你想交易遊戲裡的道具，有人建議不要透過遊戲原本的交易方式。",
    "dialogue": [
      {
        "role": "交易提議",
        "text": "在遊戲平台外交易，沒有清楚的保障。",
        "side": "other"
      },
      {
        "role": "你的疑問",
        "text": "不知道這種交易是否符合遊戲規則。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "交易之前，最重要的是確認什麼？",
    "options": [
      "先看對方的交易評價",
      "確認遊戲官方交易規則及帳號安全",
      "找朋友當中間人就進行交易"
    ],
    "optionIds": [
      "f20-1",
      "f20-2",
      "f20-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "評價僅輔助，不能證明交易符合規則或有保障。",
      "部分交易可能違反條款，離開官方管道也可能失去保障。",
      "朋友無法替平台提供保障，也可能受到牽連。"
    ],
    "answer": 1,
    "explain": "遵守平台規則，不分享帳號或驗證碼，不使用未核實交易管道。",
    "goal": "交易之前，最重要的是確認什麼？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f21",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "有人冒用你的照片",
    "context": "同學發現有人使用你的照片和名字建立社群帳號。",
    "dialogue": [
      {
        "role": "同學",
        "text": "看到另一個長得像你的帳號。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "沒有開新帳號，原本的帳號還能正常登入。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "要避免親友被冒名帳號騙到，應該先做什麼？",
    "options": [
      "提醒親友，並向社群平台檢舉冒用帳號",
      "只更換自己帳號的頭像",
      "只請一位同學私下詢問冒名帳號"
    ],
    "optionIds": [
      "f21-1",
      "f21-2",
      "f21-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "能降低他人受誤導的風險，並透過官方流程處理。",
      "可避免部分混淆，但冒用帳號仍存在。",
      "未必能確認身分，可能增加同學接觸可疑帳號的風險。"
    ],
    "answer": 0,
    "explain": "保存冒用證據，檢查自己的帳號安全，透過官方平台檢舉。",
    "goal": "要避免親友被冒名帳號騙到，應該先做什麼？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f22",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "像家人聲音的借錢語音",
    "context": "家人出門時，你收到一段聽起來很像他的語音訊息。",
    "dialogue": [
      {
        "role": "語音內容",
        "text": "提到緊急用錢，但不是從家人平常的帳號傳來。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "聲音很熟悉，還沒聯絡到本人。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "要確認這段語音是不是真的家人傳的，你該怎麼做？",
    "options": [
      "仔細聽聲音有沒有不自然",
      "打給家人平常使用的電話號碼",
      "請另一位家人聽聽聲音像不像"
    ],
    "optionIds": [
      "f22-1",
      "f22-2",
      "f22-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "可能有線索，但真實錄音也可能不清楚，AI 內容不一定有明顯異常。",
      "獨立聯繫比單靠聲音特徵可靠。",
      "他人印象是輔助，不是本人確認。"
    ],
    "answer": 1,
    "explain": "暫停金錢操作，獨立聯繫本人或身邊可信的人。",
    "goal": "要確認這段語音是不是真的家人傳的，你該怎麼做？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f23",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "海報上的 QR Code",
    "context": "你在公共場所看到一張活動報名海報。",
    "dialogue": [
      {
        "role": "海報",
        "text": "印有 QR Code，活動名稱看起來熟悉。",
        "side": "other"
      },
      {
        "role": "校方公告",
        "text": "學校網站有正式的活動報名入口。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想安全報名，你應該先確認什麼？",
    "options": [
      "QR Code 印得清不清楚",
      "這場活動受不受歡迎",
      "從學校官方公告確認活動及報名入口"
    ],
    "optionIds": [
      "f23-1",
      "f23-2",
      "f23-3"
    ],
    "levels": [
      "uncertain",
      "check",
      "safe"
    ],
    "reasons": [
      "清晰度不能證明目的地可信。",
      "人氣不代表 QR Code 來源可信。",
      "不依賴公共海報上的未知入口即可確認活動。"
    ],
    "answer": 2,
    "explain": "自行開啟校方或主辦單位官方入口，勿透過不明 QR Code 輸入資料。",
    "goal": "想安全報名，你應該先確認什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f24",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "在陌生網頁輸入密碼",
    "context": "你昨天在來源不明的網頁輸入了常用密碼。",
    "dialogue": [
      {
        "role": "目前狀況",
        "text": "原本的帳號還能登入。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "其他幾個帳號也用了相同密碼。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "為了保護可能受影響的帳號，現在先做什麼？",
    "options": [
      "到各服務的官方網站更換不同密碼並檢查登入紀錄",
      "只改最常用的那個帳號",
      "等收到異常登入通知再改密碼"
    ],
    "optionIds": [
      "f24-1",
      "f24-2",
      "f24-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "原帳號尚可使用不代表密碼未外洩，重複密碼會擴大影響。",
      "可保護一個帳號，但其他使用同密碼的服務仍有風險。",
      "可能失去及早阻止未授權登入的機會。"
    ],
    "answer": 0,
    "explain": "用可信裝置改密碼、登出陌生工作階段、啟用多因素驗證並聯絡官方客服。",
    "goal": "為了保護可能受影響的帳號，現在先做什麼？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f25",
    "knowledge": "service",
    "kind": "假客服",
    "format": "compare",
    "risk": "normal",
    "difficulty": 2,
    "scene": "正常的訂閱扣款",
    "context": "你有一項每個月自動續約的訂閱服務。",
    "dialogue": [
      {
        "role": "銀行 App",
        "text": "你自行開啟後，看到扣款金額符合預期。",
        "side": "other"
      },
      {
        "role": "訂閱服務設定",
        "text": "續約日期和扣款一致，沒有額外要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "依目前的資訊，怎麼處理這筆扣款比較合理？",
    "options": [
      "照常使用訂閱，持續留意交易紀錄",
      "找陌生客服再確認",
      "只要是自動扣款，就一定有問題"
    ],
    "optionIds": [
      "f25-1",
      "f25-2",
      "f25-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "獨立來源一致，未見異常要求。",
      "沒有必要依賴未核實的客服。",
      "自動續約本身不是詐騙證據。"
    ],
    "answer": 0,
    "explain": "確認續約設定及帳務；不認得交易時才向銀行查詢。",
    "goal": "依目前的資訊，怎麼處理這筆扣款比較合理？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "f26",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "decision",
    "risk": "potential",
    "difficulty": 3,
    "scene": "應徵打工被要求交個資",
    "context": "你想應徵一間商店的工讀工作，還沒面試。",
    "dialogue": [
      {
        "role": "徵才訊息",
        "text": "要求先提交敏感個人資料。",
        "side": "other"
      },
      {
        "role": "你的疑問",
        "text": "還不知道雇主是誰、在哪裡工作或資料用途。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "在交出資料前，你應該怎麼做？",
    "options": [
      "先交一部分證件資料",
      "確認雇主、工作內容及資料用途",
      "請同學也應徵看看"
    ],
    "optionIds": [
      "f26-1",
      "f26-2",
      "f26-3"
    ],
    "levels": [
      "risk",
      "safe",
      "check"
    ],
    "reasons": [
      "部分證件資訊仍可能被濫用，應先核實必要性。",
      "先了解真正的雇用關係與必要資料，避免過早交付。",
      "他人應徵不是查證，可能讓更多人接觸風險。"
    ],
    "answer": 1,
    "explain": "從已知公司或校方就業窗口查核；拒絕不明款項及不必要的資料要求。",
    "goal": "在交出資料前，你應該怎麼做？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "f27",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "網購商品一直沒收到",
    "context": "你在購物平台付了錢，但商品已經超過預計送達時間。",
    "dialogue": [
      {
        "role": "訂單畫面",
        "text": "還沒出貨，平台有申訴功能。",
        "side": "other"
      },
      {
        "role": "賣家訊息",
        "text": "有解釋延遲原因，但還不能確認真假。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "為了保護自己的退款或申訴權益，先做什麼？",
    "options": [
      "在平台內詢問並留下紀錄，確認申訴期限",
      "只繼續等賣家回覆",
      "立刻公開賣家的所有個人資料"
    ],
    "optionIds": [
      "f27-1",
      "f27-2",
      "f27-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "延遲不一定是詐騙，但應保留保障及證據。",
      "等待可能合理，但要注意平台申訴期限。",
      "未確認事實前公開個資可能侵害隱私，也無助於正式申訴。"
    ],
    "answer": 0,
    "explain": "保留訂單與付款紀錄，依平台申訴；疑似受騙時聯絡銀行及165。",
    "goal": "為了保護自己的退款或申訴權益，先做什麼？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "f28",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "網友介紹投資平台",
    "context": "你在興趣社群認識一位常聊天的網友，最近他開始介紹投資。",
    "dialogue": [
      {
        "role": "網友",
        "text": "分享獲利經驗，推薦一個你不熟悉的平台。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "還不知道這個平台是否有合法資格。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "決定是否投入資金前，哪項資訊最重要？",
    "options": [
      "網友是否每天都和你聊天",
      "能否從獨立管道確認平台資格及投資風險",
      "只看網友分享的獲利畫面"
    ],
    "optionIds": [
      "f28-1",
      "f28-2",
      "f28-3"
    ],
    "levels": [
      "uncertain",
      "safe",
      "check"
    ],
    "reasons": [
      "聊天頻率不能證明金融資訊可靠。",
      "關係與投資可信度需要分開判斷。",
      "畫面不能驗證交易真實性或機構資格。"
    ],
    "answer": 1,
    "explain": "不因人際信任而付款，從金融主管機關或已知金融機構查證。",
    "goal": "決定是否投入資金前，哪項資訊最重要？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "f29",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "decision",
    "risk": "normal",
    "difficulty": 2,
    "scene": "正常的教室異動公告",
    "context": "你自己打開學校官方網站，看到教室換了。",
    "dialogue": [
      {
        "role": "課務公告",
        "text": "課程名稱和時間都符合你的選課資料。",
        "side": "other"
      },
      {
        "role": "公告內容",
        "text": "只提供教室資訊，沒有要求另外付款或登入。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "根據目前的資訊，哪種做法比較合理？",
    "options": [
      "依公告到新教室，留意後續更新",
      "所有網路公告都可能有問題，所以不理會",
      "以後班群轉傳的任何公告都相信"
    ],
    "optionIds": [
      "f29-1",
      "f29-2",
      "f29-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "入口由自己開啟，資訊相符且無額外要求，目前未見明顯警訊。",
      "警覺不代表應忽略正常資訊。",
      "班群轉傳的來源與本次自行查詢不同。"
    ],
    "answer": 0,
    "explain": "以校方正式公告為準；遇到有疑問的變更時向系辦核對。",
    "goal": "根據目前的資訊，哪種做法比較合理？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "f30",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "家人已經匯款給陌生帳號",
    "context": "家人告訴你，剛才依一則訊息匯款，現在聯絡不到收款的人。",
    "dialogue": [
      {
        "role": "目前狀況",
        "text": "手上有轉帳紀錄及對話內容。",
        "side": "other"
      },
      {
        "role": "家人",
        "text": "想知道能不能追回匯出去的錢。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "發現可能受騙後，最需要立刻做什麼？",
    "options": [
      "等對方自己把錢退回來",
      "聯絡匯款銀行和警方，保留轉帳及對話紀錄",
      "直接刪除所有對話"
    ],
    "optionIds": [
      "f30-1",
      "f30-2",
      "f30-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "等待可能延誤處理，無法確認會退款。",
      "及早求助有利於後續處理，但不能保證追回款項。",
      "刪除可能失去重要證據，應先保存並停止接觸。"
    ],
    "answer": 1,
    "explain": "聯絡銀行及警方，必要時撥165諮詢；避免向聲稱可代追回款項的陌生人付款。",
    "goal": "發現可能受騙後，最需要立刻做什麼？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  }
];
// 2.6.3：保留原題庫給歷史紀錄與進行中的體驗，新體驗採用修正版。
const V26_3_CHALLENGES = CHALLENGES.map(q => q.id !== 'f12' ? q : {
  ...q,
  scene: '包裹配送通知不一致',
  context: '你網購了一件衣服，正在等包裹送到家。今天收到一封簡訊，但內容和購物 App 顯示的不一樣。',
  dialogue: [
    {role:'原購物 App 的訂單',text:'商品正在配送，預計明天送達，運費已付清。',side:'other'},
    {role:'手機收到的簡訊',text:'聲稱包裹配送失敗，需要另外支付費用才能重新配送。',side:'other'}
  ],
  title: '收到這封簡訊後，哪個做法比較安全？',
  goal: '遇到配送資訊不一致時，先確認訊息來源。',
  options: ['自己打開原購物 App 查詢訂單，必要時聯絡平台客服','相信簡訊的通知，依照簡訊要求支付費用','先不付錢，等看看包裹明天會不會送到'],
  levels: ['safe','risk','check'],
  reasons: ['原購物 App 是你主動開啟的交易管道，可以獨立確認配送及費用資訊。','簡訊來源未確認，且額外付款要求與訂單資訊不一致，直接付款可能造成損失。','先不付款有助避免立即損失，但仍未釐清簡訊真偽；可主動回原平台查證。'],
  explain: '先不要依照陌生簡訊付款或提供資料。自己開啟原購物 App 確認配送進度，必要時從 App 內聯絡客服；若仍有疑問，可撥 165 諮詢。',
  risk: 'potential',
  illustration: 'parcel'
});
// V2.6.4：逐題教育審查；各版本保持原樣，避免舊紀錄被重新判定。
const V26_4_CHALLENGES = [
  {
    "id": "f1",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "陌生包裹簡訊",
    "context": "你最近有網購，今天收到一封不熟悉的配送簡訊。",
    "dialogue": [
      {
        "role": "簡訊",
        "text": "聲稱包裹需要重新確認收件資料。",
        "side": "other"
      },
      {
        "role": "原購物 App",
        "text": "你還沒查看這筆訂單的最新狀態。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想知道這是不是自己的包裹通知，第一步怎麼做？",
    "options": [
      "先等包裹送到，不處理簡訊",
      "自己打開購物 App 查詢訂單",
      "從簡訊的入口填寫收件資料"
    ],
    "optionIds": [
      "f1-1",
      "f1-2",
      "f1-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "先不操作能避免立即風險，但仍未確認配送狀態。",
      "由原交易管道確認，不依賴陌生簡訊。",
      "來源尚未核實，個資可能外洩。"
    ],
    "answer": 1,
    "explain": "自行開啟購物 App 或物流官方網站查詢；不在未確認的頁面填資料。",
    "goal": "想知道這是不是自己的包裹通知，第一步怎麼做？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-parcel"
  },
  {
    "id": "f2",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "compare",
    "risk": "alert",
    "difficulty": 2,
    "scene": "兩份投資介紹",
    "context": "朋友傳來兩份投資介紹，你正在考慮要不要了解。",
    "dialogue": [
      {
        "role": "介紹 A",
        "text": "宣稱本金不會虧損，但未列出可查證的公司資料。",
        "side": "other"
      },
      {
        "role": "介紹 B",
        "text": "有列出可能虧損及費用，但公司資格尚未確認。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "單看這些資料，哪個判斷最合理？",
    "options": [
      "A 的保證值得警覺；B 也需要查證",
      "B 有風險說明，可以先投入少量資金",
      "先看其他人的評價，再決定是否深入了解"
    ],
    "optionIds": [
      "f2-1",
      "f2-2",
      "f2-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "B 有風險說明不代表合法，兩者都須查證。",
      "風險揭露不能取代機構資格查證，小額仍可能損失。",
      "評價可供參考，但可能不可靠，不能取代官方查證。"
    ],
    "answer": 0,
    "explain": "從金管會及官方金融機構管道確認業者資格、商品與風險，未確認前不付款。",
    "goal": "單看這些資料，哪個判斷最合理？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true,
    "illustration": "quick-invest"
  },
  {
    "id": "f3",
    "knowledge": "service",
    "kind": "假客服",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "客服索取驗證碼",
    "context": "你昨天網購，今天接到一通自稱購物平台客服的電話。",
    "dialogue": [
      {
        "role": "來電者",
        "text": "知道你買的商品，要求你提供剛收到的驗證碼。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "手機確實收到一則驗證碼簡訊。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "你應該如何處理這個驗證碼？",
    "options": [
      "核對訂單內容後，把驗證碼告訴對方",
      "不給驗證碼，自己到購物 App 聯絡客服",
      "不給驗證碼，先掛電話"
    ],
    "optionIds": [
      "f3-1",
      "f3-2",
      "f3-3"
    ],
    "levels": [
      "risk",
      "safe",
      "check"
    ],
    "reasons": [
      "知道訂單內容不能證明身分，驗證碼可能授權登入或交易。",
      "停止分享敏感資料並獨立核實。",
      "拒絕提供是正確的第一步；仍建議檢查帳號及交易是否異常。"
    ],
    "answer": 1,
    "explain": "不要把一次性驗證碼交給他人；自行開啟官方 App 核對帳號及交易，必要時聯絡客服。",
    "goal": "你應該如何處理這個驗證碼？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true,
    "illustration": "quick-headset"
  },
  {
    "id": "f4",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "買二手耳機",
    "context": "你在二手購物平台看中一副耳機，賣家願意給你折扣。",
    "dialogue": [
      {
        "role": "賣家",
        "text": "希望取消平台訂單，改用私下付款。",
        "side": "other"
      },
      {
        "role": "平台說明",
        "text": "平台外交易不適用原有交易保障。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "想保留交易保障，哪種付款方式較合適？",
    "options": [
      "接受折扣，改用私下轉帳",
      "先向賣家索取購買證明，再決定",
      "確認平台規則，使用受保障的付款流程"
    ],
    "optionIds": [
      "f4-1",
      "f4-2",
      "f4-3"
    ],
    "levels": [
      "risk",
      "check",
      "safe"
    ],
    "reasons": [
      "離開平台可能失去交易保障。",
      "可了解商品來源，但不能補足付款保障。",
      "保留原有交易保障及申訴管道。"
    ],
    "answer": 2,
    "explain": "優先使用符合平台規定的交易方式；保留商品、付款與對話紀錄。",
    "goal": "想保留交易保障，哪種付款方式較合適？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true,
    "illustration": "quick-shopping"
  },
  {
    "id": "f5",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "chat",
    "risk": "alert",
    "difficulty": 2,
    "scene": "網友突然借錢",
    "context": "你和一位網友聊了幾週，還沒有見過面。",
    "dialogue": [
      {
        "role": "網友",
        "text": "說家裡突然需要用錢，希望你借一筆錢，並請你保密。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "覺得對方似乎很著急，但不了解實際情況。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "你想關心對方，又不希望自己受騙，怎麼做？",
    "options": [
      "先不借錢，鼓勵對方尋找可信的協助",
      "先聽對方說明，暫時不借錢",
      "先借一筆自己能負擔的小額款項"
    ],
    "optionIds": [
      "f5-1",
      "f5-2",
      "f5-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "關心他人不需要承擔無法核實的財務要求。",
      "暫停付款是合理的，但不要只依對方的說法判斷。",
      "即使金額較小，也可能受騙或遇到追加要求。"
    ],
    "answer": 0,
    "explain": "不因關係或保密要求而付款；必要時向信任的親友或165諮詢。",
    "goal": "你想關心對方，又不希望自己受騙，怎麼做？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true,
    "illustration": "quick-friend"
  },
  {
    "id": "f6",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "朋友換帳號後借錢",
    "context": "一個新帳號使用你朋友的姓名和照片，主動傳訊息給你。",
    "dialogue": [
      {
        "role": "新帳號",
        "text": "說原帳號不能用了，想借錢應急。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "通訊錄仍有朋友平常使用的電話。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "匯款前，哪種方法最能確認是朋友本人？",
    "options": [
      "請新帳號傳最近的生活照",
      "打給通訊錄原本的電話確認",
      "對方知道我們的共同朋友，就先借錢"
    ],
    "optionIds": [
      "f6-1",
      "f6-2",
      "f6-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "照片可以被取得或冒用，不能單獨證明身分。",
      "使用事先保存的管道向本人核實。",
      "公開或外洩資訊可能被冒用，不能證明身分。"
    ],
    "answer": 1,
    "explain": "先透過原有電話、見面或可信親友核實；未確認前不付款。",
    "goal": "匯款前，哪種方法最能確認是朋友本人？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-family"
  },
  {
    "id": "f7",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "normal",
    "difficulty": 1,
    "scene": "正常的包裹查詢",
    "context": "你想知道包裹何時送到，自己打開平常使用的購物 App。",
    "dialogue": [
      {
        "role": "訂單畫面",
        "text": "商品、收件資訊與訂單一致，顯示明天送達。",
        "side": "other"
      },
      {
        "role": "費用資訊",
        "text": "運費已付清，沒有額外要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "依目前看到的配送資訊，你會怎麼追蹤包裹？",
    "options": [
      "照常在原 App 追蹤包裹",
      "若仍有疑慮，再向 App 內客服確認",
      "先關掉 App，之後只等簡訊更新"
    ],
    "optionIds": [
      "f7-1",
      "f7-2",
      "f7-3"
    ],
    "levels": [
      "safe",
      "safe",
      "check"
    ],
    "reasons": [
      "已自行開啟熟悉平台且資訊相符，目前未見異常。",
      "從原 App 聯絡客服也是合理做法；目前未見必須停止配送的警訊。",
      "暫不操作沒有問題，但後續簡訊仍須個別確認來源；原 App 可直接提供進度。"
    ],
    "answer": 0,
    "explain": "正常交易可以照常進行；新的陌生通知仍需個別判斷。",
    "goal": "依目前看到的配送資訊，你會怎麼追蹤包裹？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-parcel"
  },
  {
    "id": "f8",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "社群超低價商品",
    "context": "你在社群看到一件比其他店家便宜很多的商品。",
    "dialogue": [
      {
        "role": "促銷貼文",
        "text": "優惠今晚截止，價格只有一般售價的一半。",
        "side": "other"
      },
      {
        "role": "賣家資訊",
        "text": "沒有清楚的商家資料、退貨方式或交易保障。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "以下哪個警訊最值得在付款前查清楚？",
    "options": [
      "優惠時間很短",
      "無法確認賣家身分及交易保障",
      "商品比別家便宜很多"
    ],
    "optionIds": [
      "f8-1",
      "f8-2",
      "f8-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "時間壓力值得注意，但還需了解商家與付款保障。",
      "這直接影響款項與退款權益，應優先查明。",
      "低價值得比價，但低價本身不等於詐騙。"
    ],
    "answer": 1,
    "explain": "查證商家、退貨與付款保障，不因低價或倒數時間而倉促付款。",
    "goal": "以下哪個警訊最值得在付款前查清楚？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true,
    "illustration": "quick-shopping"
  },
  {
    "id": "f9",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "投資款項領不出來",
    "context": "你曾在一個陌生投資平台投入資金，現在無法提款。",
    "dialogue": [
      {
        "role": "平台通知",
        "text": "要求再付一筆費用才可提款。",
        "side": "other"
      },
      {
        "role": "目前狀況",
        "text": "你仍保存先前的匯款紀錄和對話。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "遇到這種情況，哪個做法最能減少進一步損失？",
    "options": [
      "停止付款，立即聯絡銀行與警方，保留紀錄",
      "先支付費用，試著把原本金領回",
      "先暫停付款，等平台回覆"
    ],
    "optionIds": [
      "f9-1",
      "f9-2",
      "f9-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "及早處理有助避免追加損失，但不保證追回款項。",
      "追加付款可能擴大損失，且不能保證提款。",
      "暫停付款是對的，但不宜延誤銀行與警方協助。"
    ],
    "answer": 0,
    "explain": "立即聯絡原付款銀行與警方，可撥165諮詢；保存交易紀錄，不再付款。",
    "goal": "遇到這種情況，哪個做法最能減少進一步損失？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true,
    "illustration": "quick-invest"
  },
  {
    "id": "f10",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "自稱政府機關的通知",
    "context": "你收到一則自稱政府機關的通知，要求確認個人事項。",
    "dialogue": [
      {
        "role": "手機通知",
        "text": "沒有足夠資訊確認發送者。",
        "side": "other"
      },
      {
        "role": "官方網站",
        "text": "有該機關的業務說明和服務電話，未顯示你的個案。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪種查詢方式最能確認這則通知是真是假？",
    "options": [
      "自己從官方網站找電話，詢問承辦窗口",
      "先比對通知的機關名稱和版面",
      "直接回覆通知並提供身分資料以便核對"
    ],
    "optionIds": [
      "f10-1",
      "f10-2",
      "f10-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "官方一般公告不能確認個案，獨立詢問可核實。",
      "可當作線索，但名稱和版面可能被冒用。",
      "尚未核實對方身分，個資可能被濫用。"
    ],
    "answer": 0,
    "explain": "自行查找官方服務窗口，只在確認身分及必要性後提供所需資料。",
    "goal": "哪種查詢方式最能確認這則通知是真是假？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-notice"
  },
  {
    "id": "f11",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "學校帳號異常通知",
    "context": "同學在班級群組提到收到學校帳號異常通知，你也收到類似訊息。",
    "dialogue": [
      {
        "role": "同學",
        "text": "不知道是不是真的學校通知。",
        "side": "other"
      },
      {
        "role": "通知摘要",
        "text": "要求確認帳號，發送者及入口來源不明。",
        "side": "other"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "你想確認帳號是否異常，應該去哪裡查？",
    "options": [
      "詢問其他同學是否收到",
      "自己開啟學校官網或詢問資訊中心",
      "從通知內的入口登入查看帳號"
    ],
    "optionIds": [
      "f11-1",
      "f11-2",
      "f11-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "可了解情況，但多人收到也不證明來源。",
      "透過正式入口確認帳號安全。",
      "入口尚未核實，可能使帳密外洩。"
    ],
    "answer": 1,
    "explain": "自行使用學校官網的登入及資訊中心管道，不從不明通知登入。",
    "goal": "你想確認帳號是否異常，應該去哪裡查？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-account"
  },
  {
    "id": "f12",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "compare",
    "risk": "potential",
    "difficulty": 2,
    "scene": "包裹配送通知不一致",
    "context": "你網購一件衣服，今天收到一封簡訊，內容和購物 App 顯示的不一樣。",
    "dialogue": [
      {
        "role": "原購物 App",
        "text": "商品配送中，預計明天送達，運費已付清。",
        "side": "other"
      },
      {
        "role": "手機簡訊",
        "text": "聲稱配送失敗，須另付費才能重新配送。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "面對兩則不一致的通知，哪個做法比較安全？",
    "options": [
      "自行打開原購物 App 核對，必要時聯絡客服",
      "相信較新的簡訊，依通知支付額外費用",
      "先不付款，等明天看包裹會不會到"
    ],
    "optionIds": [
      "f12-1",
      "f12-2",
      "f12-3"
    ],
    "levels": [
      "safe",
      "risk",
      "check"
    ],
    "reasons": [
      "從原交易管道獨立核對配送及費用。",
      "時間較新不代表來源可信，額外付款可能造成損失。",
      "可避免立即損失，但主動核對更能釐清差異。"
    ],
    "answer": 0,
    "explain": "先不付款或提供資料；自行開啟原購物 App 查詢配送，必要時聯絡客服。",
    "goal": "面對兩則不一致的通知，哪個做法比較安全？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true,
    "illustration": "quick-parcel"
  },
  {
    "id": "f13",
    "knowledge": "service",
    "kind": "假客服",
    "format": "decision",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "退貨後收到退款通知",
    "context": "你退了一件衣服，正在等待退款。",
    "dialogue": [
      {
        "role": "手機通知",
        "text": "顯示的退款金額與你預期不同，來源未確認。",
        "side": "other"
      },
      {
        "role": "原購物 App",
        "text": "已受理退貨，退款明細尚未更新。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "在退款明細尚未更新的情況下，怎麼核對金額比較妥當？",
    "options": [
      "在平台期限內等明細更新，再從原 App 核對",
      "透過陌生通知入口查詢並填寫退款資料",
      "自己在原 App 聯絡客服確認"
    ],
    "optionIds": [
      "f13-1",
      "f13-2",
      "f13-3"
    ],
    "levels": [
      "safe",
      "risk",
      "safe"
    ],
    "reasons": [
      "若無緊急付款要求，合理等待官方明細也是安全做法。",
      "未核實的入口可能取得個資或金融資訊。",
      "原交易管道可查明退款狀態與金額。"
    ],
    "answer": 0,
    "explain": "從原交易平台核對退款；若逾期或金額有疑義，聯絡官方客服。不把驗證碼交給陌生人。",
    "goal": "在退款明細尚未更新的情況下，怎麼核對金額比較妥當？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true,
    "illustration": "quick-headset"
  },
  {
    "id": "f14",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "群組突然要求填個資",
    "context": "社團群組正在統計聚餐人數。",
    "dialogue": [
      {
        "role": "新帳號",
        "text": "名字和幹部一樣，卻要求額外填寫證件資料。",
        "side": "other"
      },
      {
        "role": "過往報名",
        "text": "通常只需要姓名或暱稱及參加意願。",
        "side": "other"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "在填資料前，哪種做法最能確認要求是真的？",
    "options": [
      "用原本的聯絡方式向幹部確認資料用途",
      "先問群組其他人有沒有收到相同要求",
      "怕錯過報名，先填證件資料"
    ],
    "optionIds": [
      "f14-1",
      "f14-2",
      "f14-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "可核實身分以及資料是否必要。",
      "能了解情況，不能證明要求是幹部發出。",
      "未確認用途及身分可能使個資外洩。"
    ],
    "answer": 0,
    "explain": "先向原幹部或主辦方查證；僅提供活動必要資料。",
    "goal": "在填資料前，哪種做法最能確認要求是真的？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-social"
  },
  {
    "id": "f15",
    "knowledge": "investment",
    "kind": "假投資",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "投資文章的報酬數字",
    "context": "你看到一篇介紹基金的文章，想知道報酬資訊是否可靠。",
    "dialogue": [
      {
        "role": "文章",
        "text": "列出很高的歷史報酬，但沒寫統計期間或資料來源。",
        "side": "other"
      },
      {
        "role": "朋友",
        "text": "覺得文章沒有賣商品，應該可以相信。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪項問題最影響這些報酬數字的可信度？",
    "options": [
      "不知道資料來源與統計期間",
      "文章沒有要求讀者付款",
      "文章分享次數不多"
    ],
    "optionIds": [
      "f15-1",
      "f15-2",
      "f15-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "缺少來源及期間，無法核實數字或比較風險。",
      "未收費不代表內容正確，仍須查證。",
      "分享次數不是報酬資料是否正確的證據。"
    ],
    "answer": 0,
    "explain": "查核原始資料、日期及計算口徑；歷史報酬不代表未來結果。",
    "goal": "哪項問題最影響這些報酬數字的可信度？",
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true,
    "illustration": "quick-invest"
  },
  {
    "id": "f16",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "網友要求傳證件照片",
    "context": "你和網友聊天時，對方突然希望你傳身分證照片。",
    "dialogue": [
      {
        "role": "網友",
        "text": "說這樣才能證明你是真人。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "平常只是在聊天，沒有需要查驗證件的正式服務。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "你不想讓證件照片外流，怎麼回應比較妥當？",
    "options": [
      "拒絕傳證件，必要時結束對話",
      "先拒絕提供，再向可信親友或平台求助",
      "遮住證號後，把剩下的證件照片傳給對方"
    ],
    "optionIds": [
      "f16-1",
      "f16-2",
      "f16-3"
    ],
    "levels": [
      "safe",
      "safe",
      "risk"
    ],
    "reasons": [
      "沒有合理必要性時可以拒絕，不須用證件換取信任。",
      "暫停分享資料並尋求可靠協助也是安全行動。",
      "姓名、照片等仍可能被濫用。"
    ],
    "answer": 0,
    "explain": "不向未核實的網友提供證件、地址或帳號資訊；遇到壓力可停止互動。",
    "goal": "你不想讓證件照片外流，怎麼回應比較妥當？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true,
    "illustration": "quick-social"
  },
  {
    "id": "f17",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "新手機登入提醒",
    "context": "你今天換手機，晚上收到新裝置登入通知。",
    "dialogue": [
      {
        "role": "通知摘要",
        "text": "聲稱帳號有新裝置登入，來源尚未確認。",
        "side": "other"
      },
      {
        "role": "你的操作",
        "text": "今天確實曾用新手機登入。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪個方法能確認這次登入是否是自己操作的？",
    "options": [
      "先不理會通知，因為今天剛換手機",
      "直接從通知內的入口登入核對",
      "自己打開官方 App，核對登入時間與裝置"
    ],
    "optionIds": [
      "f17-1",
      "f17-2",
      "f17-3"
    ],
    "levels": [
      "check",
      "risk",
      "safe"
    ],
    "reasons": [
      "可避免誤點，但新登入可能與你無關。",
      "未確認入口可能危及帳號。",
      "從官方安全紀錄確認是否為本人操作。"
    ],
    "answer": 2,
    "explain": "若發現陌生裝置，從官方設定登出、改密碼並啟用多因素驗證。",
    "goal": "哪個方法能確認這次登入是否是自己操作的？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-account"
  },
  {
    "id": "f18",
    "knowledge": "service",
    "kind": "假客服",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "不認識的信用卡扣款",
    "context": "晚上收到信用卡扣款提醒，商家名稱你不熟悉。",
    "dialogue": [
      {
        "role": "扣款提醒",
        "text": "金額不大，但你想不起是哪一筆交易。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "今天可能有訂閱自動續約。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "怎麼做才能及早排除非本人交易？",
    "options": [
      "自行開啟銀行 App 核對，若仍可疑立即聯絡銀行",
      "先看自己的訂閱紀錄，但暫不查銀行",
      "金額不大，先等下期帳單再處理"
    ],
    "optionIds": [
      "f18-1",
      "f18-2",
      "f18-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "從官方交易資料查詢，不因金額小而忽略。",
      "可協助辨認交易，但仍應核對銀行紀錄。",
      "可能延誤疑似盜刷的通報。"
    ],
    "answer": 0,
    "explain": "若仍懷疑非本人交易，立即聯絡發卡銀行並保存紀錄。",
    "goal": "怎麼做才能及早排除非本人交易？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true,
    "illustration": "quick-payment"
  },
  {
    "id": "f19",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "compare",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "兩則假日工讀資訊",
    "context": "你想找假日工讀，看到兩則徵才資訊。",
    "dialogue": [
      {
        "role": "職缺 A",
        "text": "就業平台刊登，列出公司名稱、地點和工作內容。",
        "side": "other"
      },
      {
        "role": "職缺 B",
        "text": "社群貼文，待遇較高，但公司名稱和工作內容尚不清楚。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "在決定要不要應徵前，哪個判斷較合理？",
    "options": [
      "A 資訊較完整，但兩則仍要查證雇主及工作內容",
      "先詢問 B 的公司名稱與工作地點",
      "B 的待遇較好，先交資料保留面試名額"
    ],
    "optionIds": [
      "f19-1",
      "f19-2",
      "f19-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "資訊完整可供核對，不等於一定合法可靠。",
      "這是合理的第一步，但應獨立核實對方提供的資訊。",
      "未確認雇主及用途前交個資可能有風險。"
    ],
    "answer": 0,
    "explain": "查公司、工作地點、工作條件；遇不合理費用或敏感資料要求先停止。",
    "goal": "在決定要不要應徵前，哪個判斷較合理？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-work"
  },
  {
    "id": "f20",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "decision",
    "risk": "potential",
    "difficulty": 2,
    "scene": "遊戲道具交易",
    "context": "你想購買遊戲道具，賣家建議改到遊戲平台外交易。",
    "dialogue": [
      {
        "role": "賣家",
        "text": "稱平台外付款比較便宜。",
        "side": "other"
      },
      {
        "role": "你的疑問",
        "text": "還不知道遊戲是否允許這種交易，也沒有明確保障。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "付款前，哪個做法最能保護自己的帳號與款項？",
    "options": [
      "先查賣家的交易評價",
      "確認官方交易規則，只使用允許且有保障的流程",
      "相信對方評價，直接在平台外付款"
    ],
    "optionIds": [
      "f20-1",
      "f20-2",
      "f20-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "評價可供參考，但不能替代平台規則及交易保障。",
      "可避免違反規則及失去保障。",
      "評價不足以排除款項或帳號風險。"
    ],
    "answer": 1,
    "explain": "遵守平台規則；不分享帳號、密碼或驗證碼。",
    "goal": "付款前，哪個做法最能保護自己的帳號與款項？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true,
    "illustration": "quick-game"
  },
  {
    "id": "f21",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "chat",
    "risk": "potential",
    "difficulty": 2,
    "scene": "有人冒用你的照片",
    "context": "同學發現有另一個社群帳號使用你的照片和姓名。",
    "dialogue": [
      {
        "role": "同學",
        "text": "新帳號正在向共同朋友傳訊息。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "沒有開新帳號，原帳號仍可登入。",
        "side": "me"
      }
    ],
    "contact": "生活對話 · 虛構情境",
    "title": "為了避免親友被冒名帳號誤導，怎麼做最有效？",
    "options": [
      "提醒親友、保存證據並向平台檢舉",
      "先更換自己帳號的照片",
      "只請發現的同學封鎖對方"
    ],
    "optionIds": [
      "f21-1",
      "f21-2",
      "f21-3"
    ],
    "levels": [
      "safe",
      "check",
      "check"
    ],
    "reasons": [
      "可減少他人受誤導，並透過正式流程處理。",
      "可能減少混淆，但無法阻止冒名帳號聯絡其他人。",
      "能保護一人，但其他親友仍可能收到訊息。"
    ],
    "answer": 0,
    "explain": "保存證據、檢查自己的帳號安全並向平台檢舉，提醒可能受影響的人。",
    "goal": "為了避免親友被冒名帳號誤導，怎麼做最有效？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-social"
  },
  {
    "id": "f22",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "notice",
    "risk": "uncertain",
    "difficulty": 3,
    "scene": "像家人聲音的借錢語音",
    "context": "家人出門後，你收到一段很像他聲音的語音訊息。",
    "dialogue": [
      {
        "role": "語音摘要",
        "text": "聲稱有緊急用錢需求，但不是從家人原本的帳號傳來。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "聽起來很熟悉，但尚未聯絡到本人。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "匯款前，怎麼確認是不是真的家人？",
    "options": [
      "仔細聽聲音有沒有不自然",
      "打給家人原本的電話，或聯絡身邊可信的人",
      "聲音很像本人，先匯款應急"
    ],
    "optionIds": [
      "f22-1",
      "f22-2",
      "f22-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "聲音可能被模仿或重製，聽感不能證明身分。",
      "透過獨立管道核實本人。",
      "熟悉的聲音不等於身分已確認。"
    ],
    "answer": 1,
    "explain": "先暫停付款，獨立聯繫本人或身邊可信的人。",
    "goal": "匯款前，怎麼確認是不是真的家人？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-family"
  },
  {
    "id": "f23",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "warning",
    "risk": "potential",
    "difficulty": 2,
    "scene": "公共場所的報名海報",
    "context": "你在公共場所看到一張活動報名海報，想參加這場活動。",
    "dialogue": [
      {
        "role": "海報",
        "text": "有報名 QR Code，但無法確認是否由主辦單位張貼。",
        "side": "other"
      },
      {
        "role": "校方公告",
        "text": "學校網站有同一活動的正式報名入口。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "哪項資訊最值得優先查證？",
    "options": [
      "海報上活動時間是否正確",
      "海報上是否有主辦單位標誌",
      "報名入口是否與主辦單位官方公告一致"
    ],
    "optionIds": [
      "f23-1",
      "f23-2",
      "f23-3"
    ],
    "levels": [
      "check",
      "check",
      "safe"
    ],
    "reasons": [
      "時間相符不代表報名入口正確。",
      "標誌可能被複製，不能單獨證明來源。",
      "核對正式入口可避免在陌生頁面提供資料。"
    ],
    "answer": 2,
    "explain": "自行開啟主辦方官方網站報名；不要從未核實的 QR Code 輸入個資。",
    "goal": "哪項資訊最值得優先查證？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-poster"
  },
  {
    "id": "f24",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "在陌生網頁輸入密碼",
    "context": "你昨天在來源不明的網頁輸入了常用密碼。",
    "dialogue": [
      {
        "role": "目前",
        "text": "原帳號仍可正常登入。",
        "side": "other"
      },
      {
        "role": "你的記憶",
        "text": "其他幾個服務也使用相同密碼。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "現在應該如何保護可能受影響的帳號？",
    "options": [
      "從各服務官方入口更換不同密碼並檢查登入紀錄",
      "只先更換原帳號的密碼",
      "等到帳號真的被登入再修改"
    ],
    "optionIds": [
      "f24-1",
      "f24-2",
      "f24-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "同一密碼可能使其他帳號也受影響。",
      "可降低一個帳號的風險，但其他使用相同密碼的服務仍有風險。",
      "可能延誤保護，原帳號仍能登入不代表安全。"
    ],
    "answer": 0,
    "explain": "用可信裝置修改受影響密碼、登出陌生裝置、啟用多因素驗證。",
    "goal": "現在應該如何保護可能受影響的帳號？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-account"
  },
  {
    "id": "f25",
    "knowledge": "service",
    "kind": "假客服",
    "format": "compare",
    "risk": "normal",
    "difficulty": 2,
    "scene": "正常的訂閱扣款",
    "context": "你有一項每月自動續約的影音訂閱服務。",
    "dialogue": [
      {
        "role": "銀行 App",
        "text": "你自行核對，扣款金額符合平常的訂閱費。",
        "side": "other"
      },
      {
        "role": "訂閱設定",
        "text": "續約日期與扣款一致，沒有其他要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "根據目前資訊，你會怎麼處理這筆訂閱扣款？",
    "options": [
      "照常使用訂閱，留意後續帳務",
      "另外從網路搜尋的陌生客服入口輸入卡片資料查詢",
      "若不再需要訂閱，從官方設定取消續約"
    ],
    "optionIds": [
      "f25-1",
      "f25-2",
      "f25-3"
    ],
    "levels": [
      "safe",
      "risk",
      "safe"
    ],
    "reasons": [
      "官方紀錄相符，目前沒有明顯異常。",
      "官方紀錄已相符，沒有必要將敏感資料交給未核實的客服。",
      "正常取消是合理選擇，並非因扣款本身就是詐騙。"
    ],
    "answer": 0,
    "explain": "正常扣款可照常處理；遇不認識的交易，再從官方管道確認。",
    "goal": "根據目前資訊，你會怎麼處理這筆訂閱扣款？",
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true,
    "illustration": "quick-payment"
  },
  {
    "id": "f26",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "decision",
    "risk": "potential",
    "difficulty": 3,
    "scene": "工讀面試前被要求傳證件",
    "context": "你想應徵商店工讀，對方在安排面試之前要求傳證件照片。",
    "dialogue": [
      {
        "role": "徵才聯絡人",
        "text": "希望先收到證件才安排面試。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "尚未確認店名、工作地點和資料用途。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "在提供證件前，哪個做法較安全？",
    "options": [
      "先傳一部分證件，保留應徵機會",
      "獨立確認雇主與職缺，問清資料用途及必要性",
      "先詢問其他應徵者是否也被要求"
    ],
    "optionIds": [
      "f26-1",
      "f26-2",
      "f26-3"
    ],
    "levels": [
      "risk",
      "safe",
      "check"
    ],
    "reasons": [
      "部分個資仍可能被濫用。",
      "先核實身分及必要資料，再決定是否提供。",
      "可提供線索，但不能證明雇主可信或資料必要。"
    ],
    "answer": 1,
    "explain": "透過公司官方管道或就業窗口查核，不交付不必要資料或不明款項。",
    "goal": "在提供證件前，哪個做法較安全？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-work"
  },
  {
    "id": "f27",
    "knowledge": "shopping",
    "kind": "假網購",
    "format": "after",
    "risk": "potential",
    "difficulty": 3,
    "scene": "網購商品遲遲未出貨",
    "context": "你在購物平台付了錢，商品已超過預計送達時間，你剛提出申訴。",
    "dialogue": [
      {
        "role": "訂單畫面",
        "text": "還未出貨，平台有申訴及退款流程。",
        "side": "other"
      },
      {
        "role": "賣家",
        "text": "解釋出貨延遲，並希望你先撤回已提出的申訴，改為私下協商。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "怎麼做能保護退款或申訴權益？",
    "options": [
      "在平台內詢問並保存紀錄，確認申訴期限",
      "先同意再等幾天",
      "依賣家建議先取消申訴，改為私下協商"
    ],
    "optionIds": [
      "f27-1",
      "f27-2",
      "f27-3"
    ],
    "levels": [
      "safe",
      "check",
      "risk"
    ],
    "reasons": [
      "延遲不一定是詐騙，但要保留正式救濟機會。",
      "等待可能合理，但須確認不會錯過申訴期限。",
      "可能失去平台的交易保障或申訴權益。"
    ],
    "answer": 0,
    "explain": "保留訂單與付款證據，依平台申訴；疑似受騙可聯絡銀行及165。",
    "goal": "怎麼做能保護退款或申訴權益？",
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true,
    "illustration": "quick-parcel"
  },
  {
    "id": "f28",
    "knowledge": "romance",
    "kind": "假交友",
    "format": "warning",
    "risk": "uncertain",
    "difficulty": 2,
    "scene": "網友推薦投資平台",
    "context": "你在興趣社群認識一位常聊天的網友，最近他開始介紹投資。",
    "dialogue": [
      {
        "role": "網友",
        "text": "分享自己的獲利經驗，推薦你不熟悉的平台。",
        "side": "other"
      },
      {
        "role": "你",
        "text": "還不知道平台業者及商品是否可靠。",
        "side": "me"
      }
    ],
    "contact": "情境資訊",
    "title": "哪項資訊最值得在投入資金前查證？",
    "options": [
      "網友平常的職業及投資經驗",
      "業者是否合法、商品風險與官方查證結果",
      "網友分享的獲利紀錄"
    ],
    "optionIds": [
      "f28-1",
      "f28-2",
      "f28-3"
    ],
    "levels": [
      "check",
      "safe",
      "check"
    ],
    "reasons": [
      "可了解背景，不能證明平台合法或商品可靠。",
      "人際信任與金融資格須分開判斷。",
      "畫面可作參考，但不能證明真實獲利或平台資格。"
    ],
    "answer": 1,
    "explain": "從金融主管機關及可信金融機構查核，不因網友推薦而付款。",
    "goal": "哪項資訊最值得在投入資金前查證？",
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true,
    "illustration": "quick-invest"
  },
  {
    "id": "f29",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "format": "decision",
    "risk": "normal",
    "difficulty": 2,
    "scene": "正常的教室異動公告",
    "context": "你自行開啟學校官方課務網站，看到明天上課教室異動。",
    "dialogue": [
      {
        "role": "課務公告",
        "text": "課程名稱、班級與上課時間都符合選課資料。",
        "side": "other"
      },
      {
        "role": "內容",
        "text": "班群有人轉傳上週的舊教室截圖；官網新公告沒有額外登入或付款要求。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "根據目前資訊，哪種做法合理？",
    "options": [
      "依公告前往新教室，留意後續更新",
      "若擔心公告變更，再向系辦確認",
      "照班群裡的舊截圖去原本的教室"
    ],
    "optionIds": [
      "f29-1",
      "f29-2",
      "f29-3"
    ],
    "levels": [
      "safe",
      "safe",
      "check"
    ],
    "reasons": [
      "官方入口及課程資訊相符，目前未見明顯警訊。",
      "從另一個官方窗口查證也是合理做法。",
      "轉傳截圖可能過期，這不代表詐騙，但應優先核對最新正式公告。"
    ],
    "answer": 0,
    "explain": "以校方正式公告為準；對有疑問的異動可向系辦核對。",
    "goal": "根據目前資訊，哪種做法合理？",
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true,
    "illustration": "quick-school"
  },
  {
    "id": "f30",
    "knowledge": "identity",
    "kind": "冒用身分",
    "format": "after",
    "risk": "alert",
    "difficulty": 3,
    "scene": "家人疑似受騙匯款",
    "context": "家人說剛才依一則訊息匯款，現在聯絡不到收款人。",
    "dialogue": [
      {
        "role": "目前",
        "text": "仍保存轉帳紀錄及對話內容。",
        "side": "other"
      },
      {
        "role": "家人",
        "text": "想知道能否追回款項。",
        "side": "other"
      }
    ],
    "contact": "情境資訊",
    "title": "發現疑似受騙後，最需要立刻做什麼？",
    "options": [
      "先暫停匯款，等對方回覆",
      "立即聯絡匯款銀行與警方，保留交易及對話證據",
      "相信陌生人聲稱能代追回款項，再支付費用"
    ],
    "optionIds": [
      "f30-1",
      "f30-2",
      "f30-3"
    ],
    "levels": [
      "check",
      "safe",
      "risk"
    ],
    "reasons": [
      "停止付款正確，但等待可能延誤處理。",
      "及早求助可利於處理，但不能保證追回款項。",
      "可能遭受追加損失，應透過官方管道求助。"
    ],
    "answer": 1,
    "explain": "立即聯絡原付款銀行及警方，可撥165諮詢；不要再付款或刪除證據。",
    "goal": "發現疑似受騙後，最需要立刻做什麼？",
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true,
    "illustration": "quick-family"
  }
];
function challengeBank(version){return version===264?V26_4_CHALLENGES:version===263?V26_3_CHALLENGES:version===26?CHALLENGES:version===25?V25_CHALLENGES:LEGACY_CHALLENGES;}
