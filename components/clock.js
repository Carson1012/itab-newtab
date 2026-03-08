// 时钟组件
const ClockWidget = {
  // 农历数据
  lunarMonths: ['', '正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'],
  lunarDays: ['', '初一','初二','初三','初四','初五','初六','初七','初八','初九','初十',
    '十一','十二','十三','十四','十五','十六','十七','十八','十九','二十',
    '廿一','廿二','廿三','廿四','廿五','廿六','廿七','廿八','廿九','三十'],
  
  // 2026年春节
  springFestival: new Date(2026, 1, 17),

  // 获取农历日期
  getLunarDate(date) {
    const daysFromNewYear = Math.floor((date - this.springFestival) / 86400000) + 1;
    if (daysFromNewYear <= 0) return '腊月';
    
    const monthDays = [0, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30];
    let remaining = daysFromNewYear;
    let month = 1;
    
    for (let i = 1; i <= 12; i++) {
      const m = monthDays[i] || 29;
      if (remaining <= m) break;
      remaining -= m;
      month++;
    }
    
    return this.lunarMonths[month] + this.lunarDays[remaining];
  },

  // 渲染
  render() {
    const now = new Date();
    const hour = now.getHours();
    const min = now.getMinutes().toString().padStart(2, '0');
    const sec = now.getSeconds().toString().padStart(2, '0');
    
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const dateStr = now.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' });
    const weekStr = weekDays[now.getDay()];
    const lunarStr = this.getLunarDate(now);
    
    return `
      <div class="clock-widget">
        <div class="clock-time">${hour}:${min}</div>
        <div class="clock-date">${dateStr}</div>
        <div class="clock-lunar">${weekStr} · ${lunarStr}</div>
      </div>
    `;
  },

  // 启动时钟
  start(elementId) {
    const update = () => {
      document.getElementById(elementId).innerHTML = this.render();
    };
    update();
    setInterval(update, 1000);
  }
};
