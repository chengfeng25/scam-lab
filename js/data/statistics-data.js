// 統計來源獨立管理：兩種統計口徑不可混用。金額以新臺幣元儲存。
const STATS = {
 period:'2026 年 1–8 月', start:'2026-01-01', end:'2026-08-31', months:8,
 cases:12528, monthlyLoss:5250940000, priorCases:14687, priorLoss:7443750000,
 source:'https://www.cib.npa.gov.tw/ch/app/news/view?id=1886&module=news&serno=4ac8bfa8-2f83-4a7b-a81e-7ec026e6681c', updated:'2026-09-03',
 legislature:'https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=56691&pid=264281', legislativeDate:'2026-07-01',
 // 表 3-1-3：2025 年刑案紀錄財損占比，其他為差額。金額原始單位千元。
 shares:[['投資詐欺',67.88,'investment',70570771],['假冒機構（公務員）',8.78,'identity',9126463],['網路購物詐欺',6.40,'shopping',6655724],['假愛情交友',5.29,'romance',5504026],['借錢不還含票據詐欺（空頭）',1.62,null,1679192],['其餘類型（差額）',10.03,null,null]],
 // 表 3-1-2：2025 年發生數；假網拍與一般購物維持分列。
 counts:[['投資詐欺',66427,'investment'],['其他',37591,null],['假網路拍賣（購物）',34208,'shopping'],['一般購物詐欺',18031,'shopping'],['假愛情交友',13600,'romance'],['解除分期付款詐欺（ATM）',7861,'service'],['假冒機構（公務員）',5194,'identity'],['佯稱代辦貸款',5056,null],['遊戲點數詐欺',4385,null],['借錢不還含票據詐欺',2750,null],['猜猜我是誰',2349,'identity']]
};
const statDays=(Date.parse(STATS.end)-Date.parse(STATS.start))/86400000+1;
const averageLoss=unit=>STATS.monthlyLoss*STATS.months/({month:STATS.months,day:statDays,hour:statDays*24,minute:statDays*1440,second:statDays*86400}[unit]);
