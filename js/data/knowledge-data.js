// 教學資料：與畫面及互動邏輯分離。answer 為從 0 開始的索引。
const KNOWLEDGE = [
  {
    "title": "假投資詐騙",
    "desc": "以不實投資資訊或虛假的獲利畫面吸引民眾。",
    "warning": "保證獲利、陌生投資平台、無法正常提領。",
    "protect": "從官方管道核實機構資格，不因陌生推薦而匯款。",
    "source": [
      "國家資通安全研究院：投資與假客服防護",
      "https://www.nics.nat.gov.tw/core_business/information_security_information_sharing/cybersecuritynews/b2ebf586-9356-4eb2-9b4d-42cfee698776//"
    ],
    "id": "investment",
    "kind": "假投資",
    "action": "停止付款，向金管會或合法機構查證，必要時撥165。",
    "sim": "invest",
    "case": "c1"
  },
  {
    "title": "假網購詐騙",
    "desc": "商品或交易資訊不實，可能造成付款後無法取得商品。",
    "warning": "價格異常、要求離開原平台付款。",
    "protect": "使用可信交易平台，保留交易紀錄。",
    "source": [
      "刑事局防詐宣導",
      "https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&module=news&serno=4013b87e-3866-4677-9d80-cc62f93bdcd4"
    ],
    "id": "shopping",
    "kind": "假網購",
    "action": "停止交易，從平台訂單頁聯繫客服；保留紀錄。",
    "sim": "shop",
    "case": "c2"
  },
  {
    "title": "假客服詐騙",
    "desc": "冒充購物平台或銀行客服，要求處理不存在的交易問題。",
    "warning": "要求操作 ATM、匯款或提供驗證碼。",
    "protect": "結束通話，自行聯絡官方客服。",
    "source": [
      "法務部反詐宣導",
      "https://www.moj.gov.tw/2204/2473/2492/131009/post"
    ],
    "id": "service",
    "kind": "假客服",
    "action": "掛斷來電，自己查找官方客服，勿交付驗證碼。",
    "sim": "shop",
    "case": "c3"
  },
  {
    "title": "網路釣魚",
    "desc": "以可疑訊息誘使使用者交付帳號或其他敏感資料。",
    "warning": "不明連結、異常登入要求、急迫通知。",
    "protect": "不要點擊不明連結，從已知官方入口確認。",
    "source": [
      "165 釣魚簡訊辨識",
      "https://165.npa.gov.tw/article/A/1514"
    ],
    "id": "phishing",
    "kind": "網路釣魚",
    "action": "不開啟陌生連結；從官方入口確認，若已輸入資料立即聯絡相關機構。",
    "sim": "parcel",
    "case": "c4"
  },
  {
    "title": "假交友詐騙",
    "desc": "利用網路交友建立信任，之後提出金錢或投資要求。",
    "warning": "尚未核實身分便要求匯款或投資。",
    "protect": "不因情感壓力交付款項，與可信親友討論。",
    "source": [
      "165 全民防騙網：防詐宣導",
      "https://165.npa.gov.tw/"
    ],
    "id": "romance",
    "kind": "假交友",
    "action": "暫停金錢往來，與可信親友討論，必要時撥165。",
    "sim": "friend",
    "case": "c5"
  },
  {
    "title": "冒用身分詐騙",
    "desc": "假冒熟人、機構或其他可信身分取得信任。",
    "warning": "突然借錢、變更收款帳戶、阻止查證。",
    "protect": "用原本熟悉的聯絡方式向本人確認。",
    "source": [
      "國家資通安全研究院：獨立查證",
      "https://www.nics.nat.gov.tw/core_business/information_security_information_sharing/cybersecuritynews/d106bf34-af1e-4782-8204-c493e7024ca3//"
    ],
    "id": "identity",
    "kind": "冒用身分",
    "action": "用原先儲存的電話聯繫本人；未確認前不匯款。",
    "sim": "family",
    "case": "c6"
  }
];

// 延伸主題沿用原知識 ID 與來源。
const V25_EXTENSIONS={phishing:'校園帳號、QR Code、密碼外洩：從官方入口核對，使用不同密碼與多因素驗證。',identity:'求職、社群冒用、AI 深偽：熟悉聲音與照片不等於本人，透過原聯絡管道核實；確認資料必要性。',shopping:'遊戲物品與二手交易：確認平台規範與保障，不分享帳號或驗證碼。',service:'金融交易通知：自行核對銀行正式紀錄，不熟悉的交易立即聯絡銀行。',investment:'理財文章：核對原始來源、日期及機構資格，區分資訊不足與明確風險。',romance:'隱私界線：可保持關心而不交付非必要資料或未核實款項。'};

KNOWLEDGE.forEach(k=>{k.extension=V25_EXTENSIONS[k.id];});
