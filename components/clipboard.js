// 剪贴板组件
const ClipboardWidget = {
  // 剪贴板历史
  history: [],

  // 加载
  load() {
    const saved = localStorage.getItem('itab_clipboard');
    this.history = saved ? JSON.parse(saved) : [];
  },

  // 保存
  save() {
    localStorage.setItem('itab_clipboard', JSON.stringify(this.history));
  },

  // 监听剪贴板
  init() {
    document.addEventListener('copy', () => {
      setTimeout(() => {
        const text = window.getSelection().toString().trim();
        if (text && !this.history.includes(text)) {
          this.history.unshift(text);
          if (this.history.length > 10) this.history.pop();
          this.save();
          this.renderTo('clipboard-content');
        }
      }, 100);
    });
  },

  // 渲染到指定元素
  renderTo(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    if (this.history.length === 0) {
      el.innerHTML = '<div style="color:var(--text-secondary);font-size:12px;">复制内容自动保存</div>';
      return;
    }
    
    el.innerHTML = this.history.map((text, i) => `
      <div class="clip-item" onclick="navigator.clipboard.writeText('${text.replace(/'/g, "\\'")}')">
        <span>${text.length > 30 ? text.slice(0, 30) + '...' : text}</span>
      </div>
    `).join('');
  },

  // 渲染
  render() {
    return `
      <div class="clip-list">
        ${this.history.length === 0 ? '<div style="color:var(--text-secondary);font-size:12px;">复制内容自动保存</div>' : 
          this.history.map((text, i) => `
            <div class="clip-item" onclick="navigator.clipboard.writeText('${text.replace(/'/g, "\\'")}')">
              <span>${text.length > 30 ? text.slice(0, 30) + '...' : text}</span>
            </div>
          `).join('')
        }
      </div>
    `;
  },

  // 启动
  start(elementId) {
    this.load();
    this.init();
    document.getElementById(elementId).innerHTML = this.render();
  }
};
