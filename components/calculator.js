// 计算器组件
const CalculatorWidget = {
  display: '',

  // 计算
  calculate(action) {
    if (action === 'C') {
      this.display = '';
    } else if (action === '←') {
      this.display = this.display.slice(0, -1);
    } else if (action === '=') {
      try {
        this.display = eval(this.display.replace(/×/g, '*').replace(/÷/g, '/'));
      } catch {
        this.display = 'Error';
      }
    } else {
      this.display += action;
    }
    this.updateDisplay();
  },

  // 更新显示
  updateDisplay() {
    const el = document.getElementById('calc-display');
    if (el) el.value = this.display;
  },

  // 渲染
  render() {
    const buttons = [
      'C', '←', '÷', '×',
      '7', '8', '9', '-',
      '4', '5', '6', '+',
      '1', '2', '3', '='
    ];
    
    const btns = buttons.map(btn => `
      <button class="calc-btn ${btn === '=' ? 'eq' : ''}" onclick="CalculatorWidget.calculate('${btn}')">${btn}</button>
    `).join('');
    
    return `
      <div class="calc-widget">
        <input type="text" id="calc-display" class="calc-display" value="${this.display}" readonly>
        <div class="calc-btns">${btns}</div>
      </div>
    `;
  },

  // 启动
  start(elementId) {
    document.getElementById(elementId).innerHTML = this.render();
  }
};
