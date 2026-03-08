// 一言组件
const QuoteWidget = {
  // 获取一言
  async getQuote() {
    try {
      const res = await fetch('https://v1.hitokoto.cn/');
      const data = await res.json();
      return { text: data.hitokoto, from: data.from };
    } catch (e) {
      return { text: '今天也要加油鸭！', from: '心灵鸡汤' };
    }
  },

  // 刷新
  async refresh(elementId) {
    const quote = await this.getQuote();
    const el = document.getElementById(elementId);
    if (el) {
      el.innerHTML = `
        <div class="quote-text">"${quote.text}"</div>
        <div class="quote-from">—— ${quote.from}</div>
      `;
    }
  },

  // 渲染
  async render() {
    const quote = await this.getQuote();
    return `
      <div class="quote-widget">
        <div class="quote-text">"${quote.text}"</div>
        <div class="quote-from">—— ${quote.from}</div>
        <button class="quote-refresh" onclick="QuoteWidget.refresh('quote-content')">🔄</button>
      </div>
    `;
  },

  // 启动
  async start(elementId) {
    const el = document.getElementById(elementId);
    el.innerHTML = await this.render();
  }
};
