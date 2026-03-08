// 番茄钟组件
const PomodoroWidget = {
  time: 25 * 60,
  running: false,
  count: 0,
  interval: null,

  // 加载
  load() {
    const saved = localStorage.getItem('itab_pomodoro');
    if (saved) {
      const data = JSON.parse(saved);
      this.count = data.count || 0;
    }
  },

  // 保存
  save() {
    localStorage.setItem('itab_pomodoro', JSON.stringify({ count: this.count }));
  },

  // 切换
  toggle(elementId) {
    const btn = document.getElementById(elementId + '-btn');
    
    if (this.running) {
      clearInterval(this.interval);
      this.running = false;
      btn.textContent = '继续';
    } else {
      this.running = true;
      btn.textContent = '暂停';
      
      this.interval = setInterval(() => {
        this.time--;
        
        if (this.time <= 0) {
          clearInterval(this.interval);
          this.running = false;
          this.count++;
          this.time = 25 * 60;
          btn.textContent = '开始';
          document.getElementById(elementId + '-count').textContent = this.count;
          this.save();
        }
        
        this.updateDisplay(elementId);
      }, 1000);
    }
  },

  // 更新显示
  updateDisplay(elementId) {
    const min = Math.floor(this.time / 60).toString().padStart(2, '0');
    const sec = (this.time % 60).toString().padStart(2, '0');
    document.getElementById(elementId + '-time').textContent = `${min}:${sec}`;
  },

  // 重置
  reset(elementId) {
    clearInterval(this.interval);
    this.running = false;
    this.time = 25 * 60;
    document.getElementById(elementId + '-btn').textContent = '开始';
    this.updateDisplay(elementId);
  },

  // 渲染
  render(elementId) {
    const min = Math.floor(this.time / 60).toString().padStart(2, '0');
    const sec = (this.time % 60).toString().padStart(2, '0');
    
    return `
      <div class="pomo-widget">
        <div class="pomo-time" id="${elementId}-time">${min}:${sec}</div>
        <div class="pomo-controls">
          <button class="pomo-btn" id="${elementId}-btn" onclick="PomodoroWidget.toggle('${elementId}')">开始</button>
          <button class="pomo-btn" onclick="PomodoroWidget.reset('${elementId}')" style="background:rgba(255,255,255,0.2);margin-left:8px;">重置</button>
        </div>
        <div class="pomo-count">今日: <span id="${elementId}-count">${this.count}</span> 个</div>
      </div>
    `;
  },

  // 启动
  start(elementId) {
    this.load();
    document.getElementById(elementId).innerHTML = this.render(elementId);
  }
};
