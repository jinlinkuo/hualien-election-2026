// 重新計票結果（全縣合計），手動維護；build_data.py 不會覆寫這個檔案。
// 法院只公布全縣合計，沒有投開票所、村里或鄉鎮市明細，所以地圖仍使用 data.js 的 11/28 原始開票資料。
// 公報號次：1 魏嘉賢、2 張峻、3 游淑貞、4 羅佩秦
window.RECOUNT = {
  votes: { wei: 41006, chang: 62548, you: 62786, lo: 621 },
  invalid: 2993,
  stations: 344,
  caseNo: '115 年度選聲字第 1 號',
  url: 'https://www.judicial.gov.tw/tw/cp-1888-1667962-d4251-1.html',
};
