// 教學資料：與畫面及互動邏輯分離。answer 為從 0 開始的索引。
const SIMULATIONS = [
  {
    "id": "parcel",
    "title": "陌生包裹通知",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "steps": [
      {
        "message": "你收到來源不明的配送通知，附有未驗證連結。",
        "prompt": "先做什麼？",
        "options": [
          "開啟通知連結",
          "自行查看原訂單",
          "回覆個人資料"
        ],
        "answer": 1,
        "explain": "從原訂單查詢可避免接觸不明網站。"
      },
      {
        "message": "原訂單沒有異常，但陌生通知仍要求你確認資料。",
        "prompt": "接下來怎麼做？",
        "options": [
          "忽略疑似釣魚通知並保留必要紀錄",
          "依通知操作",
          "轉傳連結"
        ],
        "answer": 0,
        "explain": "訂單狀態與通知不符，應停止接觸可疑連結。"
      }
    ]
  },
  {
    "id": "shop",
    "title": "假購物客服",
    "knowledge": "service",
    "kind": "假客服",
    "steps": [
      {
        "message": "一個未確認身分的客服聲稱你的交易有問題。",
        "prompt": "你會？",
        "options": [
          "依對方要求處理付款",
          "只憑對方知道訂單就相信",
          "結束聯繫並查詢官方客服"
        ],
        "answer": 2,
        "explain": "掌握訂單資訊並不能證明客服身分。"
      },
      {
        "message": "官方客服未查到交易異常。",
        "prompt": "下一步？",
        "options": [
          "交付驗證碼",
          "停止操作並保留紀錄",
          "再聯絡陌生帳號"
        ],
        "answer": 1,
        "explain": "不交付驗證碼，避免帳戶被他人使用。"
      }
    ]
  },
  {
    "id": "invest",
    "title": "可疑投資邀請",
    "knowledge": "investment",
    "kind": "假投資",
    "steps": [
      {
        "message": "陌生帳號推薦聲稱沒有虧損風險的投資。",
        "prompt": "怎麼判斷？",
        "options": [
          "先付款試試",
          "獨立查核合法機構",
          "依群組評價決定"
        ],
        "answer": 1,
        "explain": "投資皆有風險，獲利宣稱不能取代查證。"
      },
      {
        "message": "你無法核實機構資格。",
        "prompt": "如何應對？",
        "options": [
          "不付款，必要時向165諮詢",
          "先借錢投資",
          "相信陌生人的保證"
        ],
        "answer": 0,
        "explain": "無法確認資格時不要交付款項。"
      }
    ]
  },
  {
    "id": "friend",
    "title": "陌生交友訊息",
    "knowledge": "romance",
    "kind": "假交友",
    "steps": [
      {
        "message": "新認識的網友提出金錢要求，你還未核實對方身分。",
        "prompt": "如何應對？",
        "options": [
          "立即匯款",
          "暫停金錢往來並與可信的人討論",
          "只看照片決定"
        ],
        "answer": 1,
        "explain": "信任感不能代替獨立查證。"
      },
      {
        "message": "對方催促你不要向他人詢問。",
        "prompt": "你的選擇？",
        "options": [
          "保持沉默並付款",
          "改用其他付款方式",
          "拒絕金錢要求並尋求協助"
        ],
        "answer": 2,
        "explain": "阻止查證是重要警訊。"
      }
    ]
  },
  {
    "id": "family",
    "title": "冒用親友身分",
    "knowledge": "identity",
    "kind": "冒用身分",
    "steps": [
      {
        "message": "陌生帳號聲稱是你的親友，提出緊急借款。",
        "prompt": "先做什麼？",
        "options": [
          "透過原有電話核實",
          "依頭像決定",
          "先匯款"
        ],
        "answer": 0,
        "explain": "熟悉的名稱與照片可能被冒用。"
      },
      {
        "message": "你聯絡本人，確認其未提出借款。",
        "prompt": "接下來？",
        "options": [
          "繼續與陌生帳號交易",
          "保存必要紀錄並通知本人",
          "提供銀行資料"
        ],
        "answer": 1,
        "explain": "提醒本人確認帳號安全，必要時向平台與警方求助。"
      }
    ]
  },
  {
    "id": "account",
    "title": "可疑帳號安全通知",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "steps": [
      {
        "message": "收到一則來源不明的帳號安全通知。",
        "prompt": "如何確認？",
        "options": [
          "回覆密碼",
          "從通知入口登入",
          "自行開啟官方服務"
        ],
        "answer": 2,
        "explain": "從自己信任的入口確認登入紀錄。"
      },
      {
        "message": "官方服務顯示不熟悉的登入紀錄。",
        "prompt": "如何保護帳號？",
        "options": [
          "從官方設定變更密碼、登出陌生裝置並啟用多因素驗證",
          "將驗證碼傳給陌生人",
          "忽略不明登入"
        ],
        "answer": 0,
        "explain": "從官方設定保護帳號，必要時聯絡官方客服。"
      }
    ]
  }
];
