# iTab 新标签页

> 美观的新标签页插件，支持小组件、壁纸、分类标签页

<p align="center">
  <img src="https://img.shields.io/badge/Chrome-Extension-green?style=flat-square" alt="Chrome Extension">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="License">
</p>

---

## ✨ 功能特性

### 📌 小组件
| 组件 | 功能 |
|------|------|
| 🕐 时钟 | 实时时间显示 |
| 🌤️ 天气 | 本地天气信息 |
| 📅 日历 | 月历视图 |
| ✅ 待办 | 待办事项管理 |
| 📝 备忘录 | 快捷笔记 |
| 🔥 热搜 | 实时热搜榜 |
| ⏱️ 番茄钟 | 专注计时器 |
| 🧮 计算器 | 快捷计算 |
| 📋 剪贴板 | 剪贴板历史 |
| 💬 一言 | 经典语录 |
| 🔗 常用网站 | 书签快速访问 |

### 🎨 主题
- 玻璃拟态 UI 设计
- 毛玻璃效果
- 简洁紧凑布局

---

## 📥 安装方法

### 开发者模式安装

1. 打开 Chrome，访问 `chrome://extensions/`
2. 开启右上角的「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择 `itab-newtab` 文件夹

---

## 📁 项目结构

```
itab-newtab/
├── manifest.json      # 插件配置
├── newtab.html       # 新标签页结构
├── newtab.js         # 主逻辑
├── newtab.css        # 样式
├── assets/           # 图标资源
├── components/       # 小组件
│   ├── clock.js
│   ├── weather.js
│   ├── calendar.js
│   ├── todo.js
│   ├── notes.js
│   ├── pomodoro.js
│   ├── calculator.js
│   ├── clipboard.js
│   ├── bookmarks.js
│   ├── hot.js
│   ├── quote.js
│   └── search.js
└── utils/            # 工具函数
```

---

## 🔧 技术栈

- Vanilla JavaScript（原生 JS）
- Chrome Extension API
- Chrome Storage API

---

## 📝 License

MIT License

---

Made with 🐸 by Carson1012
