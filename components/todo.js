// 待办组件
const TodoWidget = {
  // 状态
  todos: [],

  // 加载
  load() {
    const saved = localStorage.getItem('itab_todos');
    this.todos = saved ? JSON.parse(saved) : [];
  },

  // 保存
  save() {
    localStorage.setItem('itab_todos', JSON.stringify(this.todos));
  },

  // 添加
  add(text) {
    if (!text.trim()) return;
    this.todos.push({ text: text.trim(), done: false });
    this.save();
  },

  // 切换完成状态
  toggle(index) {
    this.todos[index].done = !this.todos[index].done;
    this.save();
  },

  // 删除
  delete(index) {
    this.todos.splice(index, 1);
    this.save();
  },

  // 渲染
  render() {
    const items = this.todos.map((todo, i) => `
      <div class="todo-item ${todo.done ? 'done' : ''}">
        <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="TodoWidget.toggle(${i})">
        <span>${todo.text}</span>
        <button onclick="TodoWidget.delete(${i})" style="background:none;border:none;color:#fff;cursor:pointer;opacity:0.5;">×</button>
      </div>
    `).join('');
    
    return `
      <div class="todo-list">${items}</div>
      <input type="text" class="todo-input" placeholder="添加待办..." onkeydown="if(event.key==='Enter'){TodoWidget.add(this.value);this.value='';renderWidgets()}">
    `;
  }
};
