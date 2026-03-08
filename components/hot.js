// 热搜组件
const HotWidget = {
  // 获取热搜数据
  async getData() {
    try {
      const res = await fetch('https://api.xingzhige.com/API/weibohot/');
      const data = await res.json();
      return data.data || [];
    } catch (e) {
      return [
        { title: '获取热搜失败', hot: '--' },
        { title: '请检查网络连接', hot: '--' }
      ];
    }
  },

  // 渲染
  async render() {
    const list = await this.getData();
    const items = list.slice(0, 10).map((item, i) => `
      <div class="hot-item" onclick="window.open('https://weibo.com/hot/search')">
        <span class="hot-rank">${i + 1}</span>
        <span class="hot-title">${item.title}</span>
      </div>
    `).join('');
    
    return `<div class="hot-list">${items}</div>`;
  },

  // 启动
  async start(elementId) {
    const el = document.getElementById(elementId);
    el.innerHTML = await this.render();
  }
};
