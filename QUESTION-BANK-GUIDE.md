# 快速體驗資料維護 V2.5
`js/data/challenge-data.js` 的 `CHALLENGES` 是新版題庫，`LEGACY_CHALLENGES` 是原18題快照，只用於舊進行中的體驗。不要刪除快照或重用 ID。

- id: f1–f30；knowledge: investment/shopping/service/phishing/romance/identity；kind 為原六類中文名稱。
- format: chat、notice、compare、decision、warning、after；risk: alert、potential、uncertain、normal；difficulty 1–3 僅供抽題，不顯示為評分。
- scene、context、dialogue (role/text/side)、title、goal：生活背景、資訊與決策。
- options、optionIds、levels、reasons 依同一原始索引對應；每個 optionId 唯一，levels 為 safe/check/uncertain/risk。answer 為內部建議索引，非正式成績。explain 是防護行動；related.case 是既有案例 ID，related.knowledge 為分類，fictional: true。
- `orderFor` 依體驗 ID 與題目 ID 決定順序，按鈕事件傳回原始索引並儲存對應 ID。修改既有選項語意時需要版本快照，不要將已保存索引直接重新解釋。
- 新增題時先確定分類與原案例關聯、風險、證據、獨立查證方式；每個選項必有獨立解析。案例僅為相關主題，並非與虛構情境相同事件。

完整清單見 QUESTION-BANK-LIST.md，完整內容在 JS 資料檔。測試每題所有選項及隨機抽題，不新增分數或排行榜。

## V2.6
題庫版本 25 不變；穩定 optionIds 及 levels、reasons 驅動回顧，不依顯示位置。修改題庫時需保留原 ID 及歷史版本快照。參閱 LEARNING-REVIEW-GUIDE.md。
