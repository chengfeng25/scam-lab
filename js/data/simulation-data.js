// V2.5 故事資料；既有進行中的舊版故事保留兩階段快照。
const LEGACY_SIMULATIONS = [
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
const SIMULATIONS = [
  {
    "id": "parcel",
    "title": "晚餐前的包裹通知",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "background": "你下課回家，明天要用的用品還在配送中。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "parcel-s1",
        "message": "室友：明天上課要帶的用品到了嗎？\n事件摘要：收到未知配送通知；原訂單仍顯示配送中。",
        "dialogue": [
          {
            "role": "室友",
            "text": "明天上課要帶的用品到了嗎？"
          },
          {
            "role": "事件摘要",
            "text": "收到未知配送通知；原訂單仍顯示配送中。"
          }
        ],
        "prompt": "目前先確認什麼？",
        "options": [
          "等到明天再看",
          "自行開啟原訂單查配送狀態",
          "只看通知上的配送名稱"
        ],
        "optionIds": [
          "parcel-s1-o1",
          "parcel-s1-o2",
          "parcel-s1-o3"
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
        "goal": "查訂單",
        "knowledge": "phishing",
        "next": "parcel-s2",
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      },
      {
        "id": "parcel-s2",
        "message": "室友：我們一起看你原本的訂單吧。\n共同資訊：你自行開啟購物 App，看到商品與配送紀錄吻合，沒有額外要求。",
        "dialogue": [
          {
            "role": "室友",
            "text": "我們一起看你原本的訂單吧。"
          },
          {
            "role": "共同資訊",
            "text": "你自行開啟購物 App，看到商品與配送紀錄吻合，沒有額外要求。"
          }
        ],
        "prompt": "目前可以合理判斷什麼？",
        "options": [
          "未見明顯警訊，照常留意訂單",
          "因為是網路服務就暫停使用",
          "只要 App 熟悉，以後任何通知都可信"
        ],
        "optionIds": [
          "parcel-s2-o1",
          "parcel-s2-o2",
          "parcel-s2-o3"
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
        "goal": "比對來源",
        "knowledge": "phishing",
        "next": "parcel-s3",
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      },
      {
        "id": "parcel-s3",
        "message": "假設後續：如果室友曾在未知頁面輸入常用密碼。\n室友：其他帳號也用了同一組密碼，現在要處理什麼？",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "如果室友曾在未知頁面輸入常用密碼。"
          },
          {
            "role": "室友",
            "text": "其他帳號也用了同一組密碼，現在要處理什麼？"
          }
        ],
        "prompt": "優先處理什麼？",
        "options": [
          "從各官方服務改成不同密碼並檢查登入",
          "只改最常使用的帳號",
          "等到收到異常登入通知再改"
        ],
        "optionIds": [
          "parcel-s3-o1",
          "parcel-s3-o2",
          "parcel-s3-o3"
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
        "goal": "處理疑似外洩",
        "knowledge": "phishing",
        "next": null,
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      }
    ],
    "summary": [
      "從原購物平台或已知物流客服查詢，不使用通知入口。",
      "繼續使用熟悉的官方入口；有異常要求時再查證。",
      "用可信裝置改密碼、登出陌生工作階段、啟用多因素驗證並聯絡官方客服。"
    ],
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "shop",
    "title": "賣出門票後的客服疑問",
    "knowledge": "service",
    "kind": "假客服",
    "background": "你在平台出售一張用不到的活動票，正在等交易結果。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "shop-s1",
        "message": "朋友：票賣出去了嗎？\n事件摘要：未核實客服知道部分交易資訊，要求提供一次性驗證碼。",
        "dialogue": [
          {
            "role": "朋友",
            "text": "票賣出去了嗎？"
          },
          {
            "role": "事件摘要",
            "text": "未核實客服知道部分交易資訊，要求提供一次性驗證碼。"
          }
        ],
        "prompt": "如何處理目前的要求？",
        "options": [
          "先確認對方能否說出完整訂單",
          "不交付驗證碼，從原平台查客服",
          "只把通知留著，不查帳號狀態"
        ],
        "optionIds": [
          "shop-s1-o1",
          "shop-s1-o2",
          "shop-s1-o3"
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
        "goal": "核實客服",
        "knowledge": "service",
        "next": "shop-s2",
        "related": {
          "knowledge": "service",
          "case": "c3"
        }
      },
      {
        "id": "shop-s2",
        "message": "共同資訊：原交易平台顯示退款明細待更新。\n朋友：另一則通知的金額不同，要相信哪邊？",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "原交易平台顯示退款明細待更新。"
          },
          {
            "role": "朋友",
            "text": "另一則通知的金額不同，要相信哪邊？"
          }
        ],
        "prompt": "如何釐清差額？",
        "options": [
          "等原訂單更新，再從平台查詢",
          "只比對通知的金額",
          "透過原平台客服查退款明細"
        ],
        "optionIds": [
          "shop-s2-o1",
          "shop-s2-o2",
          "shop-s2-o3"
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
        "goal": "確認交易",
        "knowledge": "service",
        "next": "shop-s3",
        "related": {
          "knowledge": "service",
          "case": "c3"
        }
      },
      {
        "id": "shop-s3",
        "message": "假設後續：你看到銀行發來一筆不熟悉的交易提醒。\n你：也可能是今天的訂閱扣款，需要確認。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "你看到銀行發來一筆不熟悉的交易提醒。"
          },
          {
            "role": "你",
            "text": "也可能是今天的訂閱扣款，需要確認。"
          }
        ],
        "prompt": "現在應優先怎麼做？",
        "options": [
          "從銀行官方 App 核對交易，必要時聯絡銀行",
          "等明天收到帳單再確認",
          "只比對通知的商家名稱"
        ],
        "optionIds": [
          "shop-s3-o1",
          "shop-s3-o2",
          "shop-s3-o3"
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
        "goal": "處理非本人交易",
        "knowledge": "service",
        "next": null,
        "related": {
          "knowledge": "service",
          "case": "c3"
        }
      }
    ],
    "summary": [
      "自行進入原平台客服與安全設定，勿分享驗證碼。",
      "從原訂單聯絡客服；退款不需將驗證碼交給陌生人。",
      "若確認或懷疑非本人交易，立即聯絡發卡銀行並保存紀錄。"
    ],
    "related": {
      "knowledge": "service",
      "case": "c3"
    },
    "fictional": true
  },
  {
    "id": "invest",
    "title": "朋友分享的投資資訊",
    "knowledge": "investment",
    "kind": "假投資",
    "background": "同學轉給你一份投資介紹，你想幫忙看看資訊是否可靠。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "invest-s1",
        "message": "同學：這兩份介紹看起來差不多。\n資料摘要：A 宣稱不會虧損；B 有風險揭露，但兩者機構資格均待查。",
        "dialogue": [
          {
            "role": "同學",
            "text": "這兩份介紹看起來差不多。"
          },
          {
            "role": "資料摘要",
            "text": "A 宣稱不會虧損；B 有風險揭露，但兩者機構資格均待查。"
          }
        ],
        "prompt": "哪一項判斷較有根據？",
        "options": [
          "兩份都需查證，A 另有不合理獲利警訊",
          "B 有說明風險，因此已確認合法",
          "只比較群組中支持兩份資料的人數"
        ],
        "optionIds": [
          "invest-s1-o1",
          "invest-s1-o2",
          "invest-s1-o3"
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
        "goal": "辨識宣稱",
        "knowledge": "investment",
        "next": "invest-s2",
        "related": {
          "knowledge": "investment",
          "case": "c1"
        }
      },
      {
        "id": "invest-s2",
        "message": "同學：另一篇文章沒有要求付款。\n共同資訊：文章有報酬數字，卻未提供完整來源。",
        "dialogue": [
          {
            "role": "同學",
            "text": "另一篇文章沒有要求付款。"
          },
          {
            "role": "共同資訊",
            "text": "文章有報酬數字，卻未提供完整來源。"
          }
        ],
        "prompt": "能合理下什麼結論？",
        "options": [
          "目前不足以認定詐騙或可信，先核對資料",
          "當一般閱讀即可，不必核對數字",
          "只看文章是否符合自己的想法"
        ],
        "optionIds": [
          "invest-s2-o1",
          "invest-s2-o2",
          "invest-s2-o3"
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
        "goal": "判斷資訊來源",
        "knowledge": "investment",
        "next": "invest-s3",
        "related": {
          "knowledge": "investment",
          "case": "c1"
        }
      },
      {
        "id": "invest-s3",
        "message": "假設後續：另一位同學已付款，提領失敗。\n同學：他保存了交易紀錄，平台又提出追加款項要求。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "另一位同學已付款，提領失敗。"
          },
          {
            "role": "同學",
            "text": "他保存了交易紀錄，平台又提出追加款項要求。"
          }
        ],
        "prompt": "現在優先處理什麼？",
        "options": [
          "先停止追加付款、保存紀錄並聯絡銀行及165",
          "先在平台內等待回覆",
          "只在投資群組詢問其他成員"
        ],
        "optionIds": [
          "invest-s3-o1",
          "invest-s3-o2",
          "invest-s3-o3"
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
        "goal": "認識事後處理",
        "knowledge": "investment",
        "next": null,
        "related": {
          "knowledge": "investment",
          "case": "c1"
        }
      }
    ],
    "summary": [
      "從金管會或已知金融機構查核資格；不匯款給未核實對象。",
      "核對原始資料及日期；金融決策不要只依單一文章。",
      "立即聯絡原付款銀行、165或警方，保存交易與聯絡紀錄。"
    ],
    "related": {
      "knowledge": "investment",
      "case": "c1"
    },
    "fictional": true
  },
  {
    "id": "friend",
    "title": "網路朋友的請求",
    "knowledge": "romance",
    "kind": "假交友",
    "background": "你與一位興趣社群的朋友聊天，最近開始談到私人事情。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "friend-s1",
        "message": "朋友：你最近還有跟社群那位網友聊天嗎？\n事件摘要：網友分享投資經驗，推薦的平台尚未核實。",
        "dialogue": [
          {
            "role": "朋友",
            "text": "你最近還有跟社群那位網友聊天嗎？"
          },
          {
            "role": "事件摘要",
            "text": "網友分享投資經驗，推薦的平台尚未核實。"
          }
        ],
        "prompt": "應注意什麼？",
        "options": [
          "對方是否經常與你聊天",
          "平台資格及風險揭露是否可獨立核實",
          "只看對方分享的獲利畫面"
        ],
        "optionIds": [
          "friend-s1-o1",
          "friend-s1-o2",
          "friend-s1-o3"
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
        "goal": "分辨信任與證據",
        "knowledge": "romance",
        "next": "friend-s2",
        "related": {
          "knowledge": "romance",
          "case": "c5"
        }
      },
      {
        "id": "friend-s2",
        "message": "共同資訊：聊天後又出現借款要求，希望不要讓他人知道。\n你：我可以關心他，但不確定財務狀況。",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "聊天後又出現借款要求，希望不要讓他人知道。"
          },
          {
            "role": "你",
            "text": "我可以關心他，但不確定財務狀況。"
          }
        ],
        "prompt": "你可以如何回應？",
        "options": [
          "暫停金錢往來，找可信任的人討論",
          "先聽對方完整說明，但暫不付款",
          "因關係熟悉而把借款當作一般請求"
        ],
        "optionIds": [
          "friend-s2-o1",
          "friend-s2-o2",
          "friend-s2-o3"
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
        "goal": "建立財務界線",
        "knowledge": "romance",
        "next": "friend-s3",
        "related": {
          "knowledge": "romance",
          "case": "c5"
        }
      },
      {
        "id": "friend-s3",
        "message": "共同資訊：對方詢問與聊天無關的證件資料。\n朋友：你可以先想想這些資料是否必要。",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "對方詢問與聊天無關的證件資料。"
          },
          {
            "role": "朋友",
            "text": "你可以先想想這些資料是否必要。"
          }
        ],
        "prompt": "如何維持界線？",
        "options": [
          "問用途並先不提供資料",
          "不交付敏感資料，必要時向可信的人求助",
          "只遮住部分欄位再分享"
        ],
        "optionIds": [
          "friend-s3-o1",
          "friend-s3-o2",
          "friend-s3-o3"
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
        "goal": "保護隱私",
        "knowledge": "romance",
        "next": null,
        "related": {
          "knowledge": "romance",
          "case": "c5"
        }
      }
    ],
    "summary": [
      "不因人際信任而付款，從金融主管機關或已知金融機構查證。",
      "不交付款項或敏感資料；必要時找可信親友或165討論。",
      "保護證件、住址及帳號資訊；感到壓力時停止互動。"
    ],
    "related": {
      "knowledge": "romance",
      "case": "c5"
    },
    "fictional": true
  },
  {
    "id": "family",
    "title": "家人突然來訊",
    "knowledge": "identity",
    "kind": "冒用身分",
    "background": "家人外出辦事，你收到不同帳號的訊息，想確認他是否需要幫忙。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "family-s1",
        "message": "事件摘要：新帳號使用家人的姓名及照片，提及借款。\n你：手機還有家人平常使用的電話。",
        "dialogue": [
          {
            "role": "事件摘要",
            "text": "新帳號使用家人的姓名及照片，提及借款。"
          },
          {
            "role": "你",
            "text": "手機還有家人平常使用的電話。"
          }
        ],
        "prompt": "如何辨認是不是本人？",
        "options": [
          "請新帳號再傳一張生活照片",
          "從既有電話聯繫朋友",
          "請共同朋友看看頭像像不像"
        ],
        "optionIds": [
          "family-s1-o1",
          "family-s1-o2",
          "family-s1-o3"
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
        "goal": "身分核實",
        "knowledge": "identity",
        "next": "family-s2",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "family-s2",
        "message": "共同資訊：另收到來源未確認、聲音熟悉的語音。\n你：聲音像本人，但不能確定來源。",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "另收到來源未確認、聲音熟悉的語音。"
          },
          {
            "role": "你",
            "text": "聲音像本人，但不能確定來源。"
          }
        ],
        "prompt": "什麼證據最有幫助？",
        "options": [
          "仔細聽有沒有不自然的語調",
          "用平常保存的電話聯繫家人",
          "請另一位家人聽聽像不像"
        ],
        "optionIds": [
          "family-s2-o1",
          "family-s2-o2",
          "family-s2-o3"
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
        "goal": "聲音證據限制",
        "knowledge": "identity",
        "next": "family-s3",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "family-s3",
        "message": "假設後續：另一名家人已依類似訊息匯款，聯繫不到對方。\n家人：交易紀錄還留著，現在想尋求協助。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "另一名家人已依類似訊息匯款，聯繫不到對方。"
          },
          {
            "role": "家人",
            "text": "交易紀錄還留著，現在想尋求協助。"
          }
        ],
        "prompt": "最需要先做什麼？",
        "options": [
          "等待對方自行退款",
          "立即聯絡匯款銀行、警方並保留證據",
          "只刪除訊息避免再次接觸"
        ],
        "optionIds": [
          "family-s3-o1",
          "family-s3-o2",
          "family-s3-o3"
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
        "goal": "疑似受騙後求助",
        "knowledge": "identity",
        "next": null,
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      }
    ],
    "summary": [
      "以原本保存的電話或當面核實，未確認前不付款。",
      "暫停金錢操作，獨立聯繫本人或身邊可信的人。",
      "聯絡銀行及警方，必要時撥165諮詢；避免向聲稱可代追回款項的陌生人付款。"
    ],
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "account",
    "title": "帳號安全提醒",
    "knowledge": "phishing",
    "kind": "網路釣魚",
    "background": "你換了手機，也曾收到校園系統的帳號通知。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "account-s1",
        "message": "同學：你收到學校的帳號通知了嗎？\n事件摘要：班群多人收到來源未核實的帳號確認通知。",
        "dialogue": [
          {
            "role": "同學",
            "text": "你收到學校的帳號通知了嗎？"
          },
          {
            "role": "事件摘要",
            "text": "班群多人收到來源未核實的帳號確認通知。"
          }
        ],
        "prompt": "如何確認是不是全校系統問題？",
        "options": [
          "先問更多同學是否收到",
          "直接到校方已知入口或資訊中心查詢",
          "等到帳號真的不能用再說"
        ],
        "optionIds": [
          "account-s1-o1",
          "account-s1-o2",
          "account-s1-o3"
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
        "goal": "核實通知",
        "knowledge": "phishing",
        "next": "account-s2",
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      },
      {
        "id": "account-s2",
        "message": "共同資訊：你另外收到新裝置登入提醒，今天剛換過手機。\n你：還不確定是否是自己的登入。",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "你另外收到新裝置登入提醒，今天剛換過手機。"
          },
          {
            "role": "你",
            "text": "還不確定是否是自己的登入。"
          }
        ],
        "prompt": "怎麼區分自己的登入與異常？",
        "options": [
          "把通知直接刪掉",
          "先比對提醒中的裝置名稱",
          "自行開啟服務的安全設定核對活動"
        ],
        "optionIds": [
          "account-s2-o1",
          "account-s2-o2",
          "account-s2-o3"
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
        "goal": "檢查登入",
        "knowledge": "phishing",
        "next": "account-s3",
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      },
      {
        "id": "account-s3",
        "message": "假設後續：你想起昨天曾在不明頁面輸入常用密碼。\n你：其他服務也用同一組密碼。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "你想起昨天曾在不明頁面輸入常用密碼。"
          },
          {
            "role": "你",
            "text": "其他服務也用同一組密碼。"
          }
        ],
        "prompt": "優先處理什麼？",
        "options": [
          "從各官方服務改成不同密碼並檢查登入",
          "只改最常使用的帳號",
          "等到收到異常登入通知再改"
        ],
        "optionIds": [
          "account-s3-o1",
          "account-s3-o2",
          "account-s3-o3"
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
        "goal": "處理密碼外洩",
        "knowledge": "phishing",
        "next": null,
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      }
    ],
    "summary": [
      "從學校官網找資訊中心，勿使用陌生通知入口。",
      "若有不認識的活動，從官方設定登出陌生裝置、改密碼及啟用多因素驗證。",
      "用可信裝置改密碼、登出陌生工作階段、啟用多因素驗證並聯絡官方客服。"
    ],
    "related": {
      "knowledge": "phishing",
      "case": "c4"
    },
    "fictional": true
  },
  {
    "id": "work",
    "title": "第一次找假日工讀",
    "knowledge": "identity",
    "kind": "冒用身分",
    "background": "你想利用週末累積工作經驗，正在比較兩份職缺。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "work-s1",
        "message": "同學：這兩個工讀職缺你會選哪個？\n資料摘要：A 有校方平台的職缺資料；B 是未核實的社群轉貼。",
        "dialogue": [
          {
            "role": "同學",
            "text": "這兩個工讀職缺你會選哪個？"
          },
          {
            "role": "資料摘要",
            "text": "A 有校方平台的職缺資料；B 是未核實的社群轉貼。"
          }
        ],
        "prompt": "怎麼選擇下一步？",
        "options": [
          "先從校方或公司已知管道核實兩者",
          "只選時薪較高的一份",
          "把社群職缺都視為詐騙"
        ],
        "optionIds": [
          "work-s1-o1",
          "work-s1-o2",
          "work-s1-o3"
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
        "goal": "核實雇主",
        "knowledge": "identity",
        "next": "work-s2",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "work-s2",
        "message": "共同資訊：其中一份職缺在面試前要求敏感資料。\n你：工作地點和雇主還沒有核實。",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "其中一份職缺在面試前要求敏感資料。"
          },
          {
            "role": "你",
            "text": "工作地點和雇主還沒有核實。"
          }
        ],
        "prompt": "如何繼續求職？",
        "options": [
          "只先提交部分證件資料",
          "確認雇主及工作內容，再詢問資料用途",
          "請同學也去應徵看看"
        ],
        "optionIds": [
          "work-s2-o1",
          "work-s2-o2",
          "work-s2-o3"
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
        "goal": "資料最小化",
        "knowledge": "identity",
        "next": "work-s3",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "work-s3",
        "message": "延伸情境：社團幹部也在群組收活動資料。\n事件摘要：新帳號名稱熟悉，要求的資料比過去多。",
        "dialogue": [
          {
            "role": "延伸情境",
            "text": "社團幹部也在群組收活動資料。"
          },
          {
            "role": "事件摘要",
            "text": "新帳號名稱熟悉，要求的資料比過去多。"
          }
        ],
        "prompt": "哪個方法較能保護大家？",
        "options": [
          "透過原聯絡方式找幹部核對用途",
          "請群組其他人先確認是否已填",
          "只提供部分資料以免錯過報名"
        ],
        "optionIds": [
          "work-s3-o1",
          "work-s3-o2",
          "work-s3-o3"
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
        "goal": "保護個資",
        "knowledge": "identity",
        "next": null,
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      }
    ],
    "summary": [
      "查公司與職缺、工作地點和條件；遇不合理費用或敏感資料要求先停。",
      "從已知公司或校方就業窗口查核；拒絕不明款項及不必要的資料要求。",
      "向原幹部或校方確認資料用途，只提供必要資訊。"
    ],
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  },
  {
    "id": "game",
    "title": "遊戲物品與交易保障",
    "knowledge": "shopping",
    "kind": "假網購",
    "background": "朋友想交易虛擬物品，你也在考慮購買二手周邊。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "game-s1",
        "message": "朋友：這件物品的交易流程你了解嗎？\n事件摘要：提議遊戲外交易，官方規範及保障尚未確認。",
        "dialogue": [
          {
            "role": "朋友",
            "text": "這件物品的交易流程你了解嗎？"
          },
          {
            "role": "事件摘要",
            "text": "提議遊戲外交易，官方規範及保障尚未確認。"
          }
        ],
        "prompt": "要先確認哪件事？",
        "options": [
          "先看對方的交易評價",
          "先確認官方規則與帳號安全",
          "請朋友當中間人"
        ],
        "optionIds": [
          "game-s1-o1",
          "game-s1-o2",
          "game-s1-o3"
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
        "goal": "平台規則",
        "knowledge": "shopping",
        "next": "game-s2",
        "related": {
          "knowledge": "shopping",
          "case": "c2"
        }
      },
      {
        "id": "game-s2",
        "message": "延伸情境：你看到二手周邊賣家提出平台外付款。\n朋友：商品圖片很多，但平台保障還沒確認。",
        "dialogue": [
          {
            "role": "延伸情境",
            "text": "你看到二手周邊賣家提出平台外付款。"
          },
          {
            "role": "朋友",
            "text": "商品圖片很多，但平台保障還沒確認。"
          }
        ],
        "prompt": "哪個考量最重要？",
        "options": [
          "請賣家提供更多商品照片",
          "先比較其他賣家的售價",
          "查平台規則並保留受保障的付款流程"
        ],
        "optionIds": [
          "game-s2-o1",
          "game-s2-o2",
          "game-s2-o3"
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
        "goal": "交易保障",
        "knowledge": "shopping",
        "next": "game-s3",
        "related": {
          "knowledge": "shopping",
          "case": "c2"
        }
      },
      {
        "id": "game-s3",
        "message": "假設後續：朋友在交易平台付款後，商品超過預期時間未出貨。\n共同資訊：原訂單仍有申訴入口，賣家說明尚未核實。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "朋友在交易平台付款後，商品超過預期時間未出貨。"
          },
          {
            "role": "共同資訊",
            "text": "原訂單仍有申訴入口，賣家說明尚未核實。"
          }
        ],
        "prompt": "如何保護自己的權益？",
        "options": [
          "先在平台內留下詢問紀錄並確認申訴期限",
          "只繼續等待賣家回覆",
          "立即公開對方所有個人資料"
        ],
        "optionIds": [
          "game-s3-o1",
          "game-s3-o2",
          "game-s3-o3"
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
        "goal": "保留申訴權益",
        "knowledge": "shopping",
        "next": null,
        "related": {
          "knowledge": "shopping",
          "case": "c2"
        }
      }
    ],
    "summary": [
      "遵守平台規則，不分享帳號或驗證碼，不使用未核實交易管道。",
      "保留平台內的交易紀錄及合規流程；無法確認時先停止。",
      "保留訂單與付款紀錄，依平台申訴；疑似受騙時聯絡銀行及165。"
    ],
    "related": {
      "knowledge": "shopping",
      "case": "c2"
    },
    "fictional": true
  },
  {
    "id": "social",
    "title": "社群上出現另一個我",
    "knowledge": "identity",
    "kind": "冒用身分",
    "background": "同學發現陌生帳號使用你的照片，大家想先弄清楚。",
    "roles": [
      "你",
      "同學／朋友／家人",
      "情境資訊來源"
    ],
    "steps": [
      {
        "id": "social-s1",
        "message": "同學：社群上有個用你照片的新帳號。\n你：原帳號仍可登入，沒有建立第二個帳號。",
        "dialogue": [
          {
            "role": "同學",
            "text": "社群上有個用你照片的新帳號。"
          },
          {
            "role": "你",
            "text": "原帳號仍可登入，沒有建立第二個帳號。"
          }
        ],
        "prompt": "如何先處理？",
        "options": [
          "提醒聯絡人並向平台檢舉冒用",
          "只更換自己頭像",
          "只請一位同學私下詢問對方"
        ],
        "optionIds": [
          "social-s1-o1",
          "social-s1-o2",
          "social-s1-o3"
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
        "goal": "檢舉冒用",
        "knowledge": "identity",
        "next": "social-s2",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "social-s2",
        "message": "共同資訊：那個新帳號向你的共同朋友提出借款。\n同學：我有你原本的電話，可以請你確認嗎？",
        "dialogue": [
          {
            "role": "共同資訊",
            "text": "那個新帳號向你的共同朋友提出借款。"
          },
          {
            "role": "同學",
            "text": "我有你原本的電話，可以請你確認嗎？"
          }
        ],
        "prompt": "如何辨認是不是本人？",
        "options": [
          "請新帳號再傳一張生活照片",
          "從既有電話聯繫朋友",
          "請共同朋友看看頭像像不像"
        ],
        "optionIds": [
          "social-s2-o1",
          "social-s2-o2",
          "social-s2-o3"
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
        "goal": "獨立核實",
        "knowledge": "identity",
        "next": "social-s3",
        "related": {
          "knowledge": "identity",
          "case": "c6"
        }
      },
      {
        "id": "social-s3",
        "message": "假設後續：共同朋友想起曾在不明頁面輸入重複使用的密碼。\n共同資訊：目前帳號仍可登入。",
        "dialogue": [
          {
            "role": "假設後續",
            "text": "共同朋友想起曾在不明頁面輸入重複使用的密碼。"
          },
          {
            "role": "共同資訊",
            "text": "目前帳號仍可登入。"
          }
        ],
        "prompt": "優先處理什麼？",
        "options": [
          "從各官方服務改成不同密碼並檢查登入",
          "只改最常使用的帳號",
          "等到收到異常登入通知再改"
        ],
        "optionIds": [
          "social-s3-o1",
          "social-s3-o2",
          "social-s3-o3"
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
        "goal": "保護帳號",
        "knowledge": "phishing",
        "next": null,
        "related": {
          "knowledge": "phishing",
          "case": "c4"
        }
      }
    ],
    "summary": [
      "保存冒用證據，檢查自己的帳號安全，透過官方平台檢舉。",
      "以原本保存的電話或當面核實，未確認前不付款。",
      "用可信裝置改密碼、登出陌生工作階段、啟用多因素驗證並聯絡官方客服。"
    ],
    "related": {
      "knowledge": "identity",
      "case": "c6"
    },
    "fictional": true
  }
];
