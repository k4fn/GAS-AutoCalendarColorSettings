// カレンダーの色自動設定-GAS

// 色 https://developers.google.com/apps-script/reference/calendar/event-color?hl=ja
const eventColorSettings = {
  "A": 1,
  "B": 2,
  "C": 3,
};

function autoCalendarColorSettings() {

  let myCalendar = CalendarApp.getCalendarById("xxxxxx@gmail.com");

  //検索期間が約1年を超えるとエラーが起きるぽい？
  // 検索開始日（1ヶ月前）
  const searchStartDate = new Date();
  searchStartDate.setMonth(searchStartDate.getMonth() - 1);

  // 検索終了日（9ヶ月後）
  const searchEndDate = new Date();
  searchEndDate.setMonth(searchEndDate.getMonth() + 9);

  // 指定の検索期間の予定を取得
  const events = myCalendar.getEvents(searchStartDate, searchEndDate);

  for (let i = 0; i < events.length; i++) {
    const title = events[i].getTitle();

    for (const keyword in eventColorSettings) {
      // タイトルにキーワードが含まれているか
      if (title.includes(keyword)) {
        
        // 元の色と設定したい色が違う場合、色を設定
        if(events[i].getColor() != eventColorSettings[keyword]){
          events[i].setColor(eventColorSettings[keyword]);
        }
        
        break;
      }
    }
  }
}
