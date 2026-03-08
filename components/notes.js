// 备忘录组件
const NotesWidget = {
  // 内容
  content: '',

  // 加载
  load() {
    this.content = localStorage.getItem('itab_notes') || '';
  },

  // 保存
  save() {
    localStorage.setItem('itab_notes', this.content);
  },

  // 渲染
  render() {
    return `
      <textarea class="notes-textarea" placeholder="写下你的想法..." oninput="NotesWidget.content=this.value;NotesWidget.save()">${this.content}</textarea>
    `;
  }
};
