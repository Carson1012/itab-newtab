// 剪贴板组件
const ClipboardWidget = {
  // 剪贴板历史
  history: [],

  // 加载
  load() {
    try {
      const saved = localStorage.getItem('itab_clipboard');
      this.history = saved ? JSON.parse(saved) : [];
    } catch (e) {
      this.history = [];
    }
  },

  // 保存
  save() {
    try {
      localStorage.setItem('itab_clipboard', JSON.stringify(this.history));
    } catch (e) {}
  },

  // 监听剪贴板
  init() {
    document.addEventListener('copy', () => {
      setTimeout(() => {
        try {
          const text = window.getSelection().toString().trim();
          if (text && !this.history.includes(text)) {
            this.history.unshift(text);
            if (this.history.length > 10) this.history.pop();
            this.save();
          }
        } catch (e) {}
      }, 100);
    });
  },

  // 渲染
  render() {
    if (this.history.length === 0) {
      return '<div style="color:var(--text-secondary);font-size:12px;">复制内容自动保存</div>';
    }
    
    return this.history.map((text) => {
      const displayText = text.length > 30 ? text.slice(0, 30) + '...' : text;
      return `<div class="clip-item" onclick="navigator.clipboard.writeText('${text.replace(/'/g, "\\'")}')"><span>${displayText}</span></div>`;
    }).join('');
  },

  // 启动
  start(elementId) {
    this.load();
    this.init();
    const el = document.getElementById(elementId);
    if (el) el.innerHTML = this.render();
  }
};
