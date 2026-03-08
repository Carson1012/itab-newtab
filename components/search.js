// 搜索组件
const SearchWidget = {
  // 搜索引擎
  engines: {
    bing: 'https://www.bing.com/search?q=',
    baidu: 'https://www.baidu.com/s?wd=',
    google: 'https://www.google.com/search?q='
  },

  // 搜索
  doSearch(engine = 'bing') {
    const input = document.getElementById('searchInput');
    const q = input.value.trim();
    if (q) {
      window.location.href = (this.engines[engine] || this.engines.bing) + encodeURIComponent(q);
    }
  }
};
