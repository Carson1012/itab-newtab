// 书签组件
const BookmarksWidget = {
  // 默认书签
  defaultBookmarks: [
    { title: '百度', url: 'https://www.baidu.com' },
    { title: 'B站', url: 'https://www.bilibili.com' },
    { title: '知乎', url: 'https://www.zhihu.com' },
    { title: '微博', url: 'https://weibo.com' },
    { title: '淘宝', url: 'https://taobao.com' },
    { title: '京东', url: 'https://jd.com' },
    { title: 'GitHub', url: 'https://github.com' },
    { title: '掘金', url: 'https://juejin.cn' }
  ],

  // 获取图标
  getIcon(url) {
    try {
      const domain = new URL(url).hostname;
      return `https://${domain}/favicon.ico`;
    } catch {
      return '';
    }
  },

  // 渲染
  render(bookmarks = this.defaultBookmarks) {
    const items = bookmarks.map(bm => `
      <div class="bookmark-item" onclick="window.open('${bm.url}')">
        <img src="${this.getIcon(bm.url)}" onerror="this.style.display='none'" alt="">
        <span>${bm.title}</span>
      </div>
    `).join('');
    
    return `<div class="bookmarks-grid">${items}</div>`;
  }
};
