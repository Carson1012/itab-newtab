// iTab 新标签页 - 主逻辑

// 组件定义
const WIDGET_TYPES = {
  clock: { name: '时钟', icon: '🕐', size: '1x1' },
  weather: { name: '天气', icon: '🌤️', size: '1x1' },
  bookmarks: { name: '常用网站', icon: '🔗', size: '2x1' },
  todo: { name: '待办', icon: '✅', size: '1x1' },
  notes: { name: '备忘录', icon: '📝', size: '2x2' },
  calendar: { name: '日历', icon: '📅', size: '1x1' },
  hot: { name: '热搜', icon: '🔥', size: '1x1' },
  pomodoro: { name: '番茄钟', icon: '⏱️', size: '1x1' },
  calculator: { name: '计算器', icon: '🧮', size: '1x1' },
  clipboard: { name: '剪贴板', icon: '📋', size: '1x1' },
  quote: { name: '一言', icon: '💬', size: '1x1' }
};

// 默认布局
const DEFAULT_LAYOUT = [
  { type: 'clock', w: 1, h: 1 },
  { type: 'weather', w: 1, h: 1 },
  { type: 'bookmarks', w: 2, h: 1 },
  { type: 'todo', w: 1, h: 1 },
  { type: 'calendar', w: 1, h: 1 },
  { type: 'hot', w: 1, h: 1 },
  { type: 'quote', w: 1, h: 1 },
  { type: 'notes', w: 2, h: 2 },
  { type: 'pomodoro', w: 1, h: 1 },
  { type: 'calculator', w: 1, h: 1 },
  { type: 'clipboard', w: 2, h: 1 }
];

// 全局状态
let state = {
  currentTab: 0,
  tabs: [],
  settings: {}
};

// 初始化
document.addEventListener('DOMContentLoaded', async () => {
  console.log('iTab 初始化中...');
  
  try {
    // 加载配置
    const data = await chrome.storage.local.get(['tabs', 'currentTab', 'wallpaper', 'searchEngine', 'weatherCity']);
    
    state.tabs = data.tabs;
    state.currentTab = data.currentTab || 0;
    state.settings = {
      wallpaper: data.wallpaper || { source: 'bing', blur: 0, brightness: 70 },
      searchEngine: data.searchEngine || 'bing',
      weatherCity: data.weatherCity || '北京'
    };
    
    // 如果没有tabs，初始化默认
    if (!state.tabs || state.tabs.length === 0) {
      state.tabs = [{ id: 1, name: '主页', widgets: DEFAULT_LAYOUT }];
      await chrome.storage.local.set({ tabs: state.tabs, currentTab: 0 });
    }
    
    console.log('配置加载完成:', state);
    
    // 设置壁纸
    Wallpaper.set(state.settings.wallpaper.source);
    
    // 加载组件数据
    TodoWidget.load();
    NotesWidget.load();
    
    // 渲染
    renderTabs();
    renderWidgets();
    setupEvents();
    
    console.log('iTab 渲染完成');
  } catch (e) {
    console.error('初始化错误:', e);
  }
});

// 渲染标签页
function renderTabs() {
  const tabs = state.tabs || [{ id: 1, name: '主页' }];
  const html = tabs.map((tab, i) => `
    <div class="tab-item ${i === state.currentTab ? 'active' : ''}" onclick="switchTab(${i})">
      ${tab.name}
    </div>
  `).join('');
  
  document.getElementById('tabTabs').innerHTML = html + '<div class="tab-add" onclick="addTab()">+</div>';
}

// 渲染小组件
function renderWidgets() {
  const grid = document.getElementById('mainGrid');
  if (!grid) {
    console.error('找不到mainGrid');
    return;
  }
  
  const widgets = state.tabs?.[state.currentTab]?.widgets || DEFAULT_LAYOUT;
  console.log('渲染组件:', widgets.length);
  
  grid.innerHTML = widgets.map((w, i) => {
    const type = WIDGET_TYPES[w.type];
    if (!type) return '';
    
    const sizeClass = w.w === 2 && w.h === 2 ? 'widget-2x2' : w.w === 2 ? 'widget-2x1' : 'widget-1x1';
    
    let content = '';
    try {
      switch(w.type) {
        case 'clock':
          content = ClockWidget.render();
          break;
        case 'weather':
          content = WeatherWidget.render(state.settings.weatherCity);
          break;
        case 'bookmarks':
          content = BookmarksWidget.render();
          break;
        case 'todo':
          content = TodoWidget.render();
          break;
        case 'notes':
          content = NotesWidget.render();
          break;
        case 'calendar':
          content = CalendarWidget.render();
          break;
        case 'hot':
          content = HotWidget.render();
          break;
        case 'pomodoro':
          content = PomodoroWidget.render(`pomo-${i}`);
          break;
        case 'calculator':
          content = CalculatorWidget.render();
          break;
        case 'clipboard':
          content = ClipboardWidget.render();
          break;
        case 'quote':
          content = QuoteWidget.render();
          break;
      }
    } catch (e) {
      console.error('渲染组件错误:', w.type, e);
      content = '加载失败';
    }
    
    return `
      <div class="widget-card ${sizeClass}">
        <div class="widget-header">
          <span class="widget-title">${type.icon} ${type.name}</span>
          <span class="widget-more" onclick="removeWidget(${i})">···</span>
        </div>
        <div id="widget-content-${i}">${content}</div>
      </div>
    `;
  }).join('');
  
  // 启动需要实时更新的组件
  widgets.forEach((w, i) => {
    try {
      if (w.type === 'clock') ClockWidget.start(`widget-content-${i}`);
      if (w.type === 'hot') HotWidget.start(`widget-content-${i}`);
      if (w.type === 'pomodoro') PomodoroWidget.start(`pomo-${i}`);
      if (w.type === 'calculator') CalculatorWidget.start(`widget-content-${i}`);
      if (w.type === 'clipboard') ClipboardWidget.start(`widget-content-${i}`);
      if (w.type === 'quote') QuoteWidget.start(`widget-content-${i}`);
    } catch (e) {
      console.error('启动组件错误:', w.type, e);
    }
  });
}

// 切换标签页
async function switchTab(index) {
  state.currentTab = index;
  await chrome.storage.local.set({ currentTab: index });
  renderTabs();
  renderWidgets();
}

// 添加标签页
async function addTab() {
  const newId = state.tabs.length + 1;
  state.tabs.push({ id: newId, name: `标签${newId}`, widgets: DEFAULT_LAYOUT });
  state.currentTab = state.tabs.length - 1;
  await chrome.storage.local.set({ tabs: state.tabs, currentTab: state.currentTab });
  renderTabs();
  renderWidgets();
}

// 移除小组件
async function removeWidget(index) {
  state.tabs[state.currentTab].widgets.splice(index, 1);
  await chrome.storage.local.set({ tabs: state.tabs });
  renderWidgets();
}

// 搜索
function doSearch() {
  const engine = state.settings.searchEngine || 'bing';
  const q = document.getElementById('searchInput')?.value?.trim();
  if (q) {
    const urls = {
      bing: 'https://www.bing.com/search?q=',
      baidu: 'https://www.baidu.com/s?wd=',
      google: 'https://www.google.com/search?q='
    };
    window.location.href = (urls[engine] || urls.bing) + encodeURIComponent(q);
  }
}

// 设置面板
function openSettings() {
  document.getElementById('wallpaperSource').value = state.settings.wallpaper?.source || 'bing';
  document.getElementById('searchEngine').value = state.settings.searchEngine || 'bing';
  document.getElementById('weatherCity').value = state.settings.weatherCity || '北京';
  document.getElementById('settingsPanel').classList.add('active');
}

function closeSettings() {
  document.getElementById('settingsPanel').classList.remove('active');
}

async function saveSettings() {
  state.settings.wallpaper = {
    source: document.getElementById('wallpaperSource').value,
    blur: 0,
    brightness: 70
  };
  state.settings.searchEngine = document.getElementById('searchEngine').value;
  state.settings.weatherCity = document.getElementById('weatherCity').value;
  
  await chrome.storage.local.set({
    wallpaper: state.settings.wallpaper,
    searchEngine: state.settings.searchEngine,
    weatherCity: state.settings.weatherCity
  });
  
  Wallpaper.set(state.settings.wallpaper.source);
  closeSettings();
  renderWidgets();
}

// 添加组件面板
function openAddWidget() {
  const list = document.getElementById('widgetList');
  list.innerHTML = Object.entries(WIDGET_TYPES).map(([key, val]) => `
    <div class="widget-option" onclick="addWidget('${key}')">
      <div class="widget-option-icon">${val.icon}</div>
      <div class="widget-option-name">${val.name}</div>
    </div>
  `).join('');
  
  document.getElementById('addWidgetPanel').classList.add('active');
}

function closeAddWidget() {
  document.getElementById('addWidgetPanel').classList.remove('active');
}

async function addWidget(type) {
  const widgets = state.tabs[state.currentTab].widgets;
  const w = WIDGET_TYPES[type];
  widgets.push({
    type: type,
    w: w.size === '2x2' ? 2 : w.size === '2x1' ? 2 : 1,
    h: w.size === '2x2' ? 2 : 1
  });
  
  await chrome.storage.local.set({ tabs: state.tabs });
  closeAddWidget();
  renderWidgets();
}

// 事件绑定
function setupEvents() {
  document.getElementById('settingsBtn')?.addEventListener('click', openSettings);
  document.getElementById('addWidgetBtn')?.addEventListener('click', openAddWidget);
  document.getElementById('addTabBtn')?.addEventListener('click', addTab);
}
