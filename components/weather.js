// 天气组件
const WeatherWidget = {
  // 天气图标
  weatherIcons: {
    '晴': '☀️',
    '多云': '⛅',
    '阴': '☁️',
    '雨': '🌧️',
    '雪': '❄️',
    '雷': '⛈️',
    '雾': '🌫️'
  },

  // 天气码映射
  weatherCodes: {
    '100': '晴', '101': '多云', '104': '阴',
    '200': '风', '300': '雨', '301': '雨',
    '302': '雷', '400': '雪', '500': '雾'
  },

  // 获取天气
  async getWeather(city = '北京') {
    try {
      const res = await fetch(`https://api.xingzhige.com/API/tianqitianqi/?city=${encodeURIComponent(city)}`);
      const data = await res.json();
      return data;
    } catch (e) {
      console.error('获取天气失败:', e);
      return null;
    }
  },

  // 渲染
  async render(city = '北京') {
    const data = await this.getWeather(city);
    
    if (!data) {
      return `<div class="weather-widget"><span>获取天气失败</span></div>`;
    }
    
    const code = data.code || '100';
    const icon = this.weatherIcons[this.weatherCodes[code]] || '☀️';
    const temp = data.temperature || '--';
    const text = data.weather || '未知';
    
    return `
      <div class="weather-widget">
        <div class="weather-icon">${icon}</div>
        <div class="weather-temp">${temp}°</div>
        <div class="weather-info">
          <div>${city}</div>
          <div>${text}</div>
        </div>
      </div>
    `;
  },

  // 启动
  async start(elementId, city = '北京') {
    const el = document.getElementById(elementId);
    el.innerHTML = await this.render(city);
  }
};
