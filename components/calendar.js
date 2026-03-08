// 日历组件
const CalendarWidget = {
  // 渲染
  render() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = now.getDate();
    
    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    const dayNames = ['日', '一', '二', '三', '四', '五', '六'];
    
    let daysHtml = '';
    
    // 空白填充
    for (let i = 0; i < firstDay; i++) {
      daysHtml += '<div class="calendar-day other"></div>';
    }
    
    // 日期
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = d === today ? 'today' : '';
      daysHtml += `<div class="calendar-day ${isToday}">${d}</div>`;
    }
    
    return `
      <div class="calendar-widget">
        <div class="calendar-header">${year}年 ${monthNames[month]}</div>
        <div class="calendar-days">
          ${dayNames.map(d => `<div style="font-weight:600;">${d}</div>`).join('')}
          ${daysHtml}
        </div>
      </div>
    `;
  }
};
