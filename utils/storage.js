// 存储工具
const Storage = {
  // 默认配置
  defaults: {
    currentTab: 0,
    tabs: [
      { id: 1, name: '主页', widgets: [] }
    ],
    wallpaper: {
      source: 'bing',
      blur: 0,
      brightness: 70
    },
    searchEngine: 'bing',
    weatherCity: '北京'
  },

  // 加载数据
  async load() {
    const data = await chrome.storage.local.get([
      'tabs', 'currentTab', 'wallpaper', 'searchEngine', 'weatherCity'
    ]);
    
    return {
      tabs: data.tabs || this.defaults.tabs,
      currentTab: data.currentTab || 0,
      wallpaper: data.wallpaper || this.defaults.wallpaper,
      searchEngine: data.searchEngine || this.defaults.searchEngine,
      weatherCity: data.weatherCity || this.defaults.weatherCity
    };
  },

  // 保存数据
  async save(key, value) {
    const data = {};
    data[key] = value;
    await chrome.storage.local.set(data);
  },

  // 保存整个配置
  async saveAll(config) {
    await chrome.storage.local.set(config);
  }
};
