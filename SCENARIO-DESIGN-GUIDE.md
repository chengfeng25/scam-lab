# 故事設計與維護 V2.5
`js/data/simulation-data.js`：SIMULATIONS 為新版，LEGACY_SIMULATIONS 為舊版；`simulation-feedback.js` 是舊版回饋。新故事保留六個原 ID，新增 work、game、social。

每組有 id、title、knowledge、kind、background、roles、steps、summary、related、fictional。每階段有 id、dialogue、prompt、goal、options、optionIds、levels、reasons、explain、next、related。新選項 ID 在故事階段內全域唯一；舊索引保留，不修改舊快照。

三階段流程：生活事件 → 選擇 → 即時三層解析 → 共同後續 → 學習摘要。next 表示下一階段 ID，最後為 null；目前控制器沿 steps 陣列前進，不使用複雜分支引擎。各選擇均可前進；共同資訊與假設後續以明確文字區分，不把使用者的選擇虛構成已發生的損失。沒有結局收藏或計分。

故事與快速體驗刻意共用部分判斷概念、選項與解析，角色對話及背景另寫，避免矛盾；尚未完全做到每一故事階段的選項與快速題庫完全獨立。後續應依首次使用者回饋優先深化差異，而非盲目增加篇數。

完整流程見 SCENARIO-FLOW.md；編輯時確認每個選項都有原因與行動、三階段可抵達、事件前後合理、ID 不衝突、沒有真實個資/登入/付款介面及可用釣魚網址。

## V2.6
九組故事使用相同 ID 對應 SVG 場景；回顧時重新從故事起點探索，以保存上下文。原完成記錄不被覆寫。詳見 ASSET-GUIDE.md。
