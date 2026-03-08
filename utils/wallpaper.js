// 壁纸管理
const Wallpaper = {
  // 壁纸库
  unsplash: [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920',
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1920',
    'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1920',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920'
  ],

  // 设置背景
  async set(source = 'bing') {
    let url = '';
    
    switch(source) {
      case 'unsplash':
        url = this.unsplash[Math.floor(Math.random() * this.unsplash.length)];
        break;
      case 'bing':
        try {
          const res = await fetch('https://api.xingzhige.com/API/bing今日图片/');
          const data = await res.json();
          url = data.imgurl;
        } catch {
          url = this.unsplash[0];
        }
        break;
      case 'color':
        const colors = ['#1a1a2e', '#16213e', '#0f3460', '#533483', '#e94560'];
        document.getElementById('bgLayer').style.background = colors[Math.floor(Math.random() * colors.length)];
        document.getElementById('bgLayer').style.backgroundSize = 'cover';
        return;
    }
    
    if (url) {
      document.getElementById('bgLayer').style.backgroundImage = `url(${url})`;
    }
  },

  // 应用滤镜
  applyFilters(blur, brightness) {
    const overlay = document.getElementById('bgOverlay');
    overlay.style.backdropFilter = `blur(${blur}px)`;
    overlay.style.background = `rgba(0,0,0,${1 - brightness / 100})`;
  }
};
