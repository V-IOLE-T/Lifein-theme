'use strict';

const { Plugin, Notice, setIcon, setTooltip } = require('obsidian');

const BODY_CLASS = 'lifein-glass-global';

/**
 * Lifein Glass Toggle
 *
 * 在「护眼模式」与「全局玻璃」之间切换：
 *   护眼模式（默认）：玻璃只作用于侧栏、弹窗与浮层，正文区保持不透明。
 *   全局玻璃：给 <body> 加上 lifein-glass-global，主题 CSS 让主区也变成玻璃。
 *
 * 入口：
 *   · 左侧 ribbon 图标按钮
 *   · 右下角状态栏按钮（玻璃 · 护眼 / 玻璃 · 全局）
 *   · 命令面板：Lifein: 切换玻璃模式（护眼 / 全局）
 */
module.exports = class LifeinGlassTogglePlugin extends Plugin {
  async onload() {
    const data = await this.loadData();
    this.globalGlass = !!(data && data.globalGlass);

    // 恢复上次选择（默认护眼模式）
    this.applyMode();

    // 入口 1：左侧 ribbon 图标按钮
    this.ribbonEl = this.addRibbonIcon(this.modeIcon(), this.tooltipText(), () => {
      this.toggle();
    });
    this.ribbonEl.addClass('lifein-glass-toggle-ribbon');

    // 入口 2：右下角状态栏文字按钮
    this.statusEl = this.addStatusBarItem();
    this.statusEl.addClass('lifein-glass-toggle-status');
    this.statusEl.addClass('mod-clickable');
    this.statusEl.setAttribute('role', 'button');
    this.statusEl.setAttribute('tabindex', '0');
    this.statusEl.addEventListener('click', () => this.toggle());
    this.statusEl.addEventListener('keydown', (evt) => {
      if (evt.key === 'Enter' || evt.key === ' ') {
        evt.preventDefault();
        this.toggle();
      }
    });

    // 入口 3：命令面板（可自行绑定快捷键）
    this.addCommand({
      id: 'toggle-glass-mode',
      name: '切换玻璃模式（护眼 / 全局）',
      callback: () => this.toggle(),
    });

    this.render();
  }

  onunload() {
    document.body.classList.remove(BODY_CLASS);
  }

  applyMode() {
    document.body.classList.toggle(BODY_CLASS, this.globalGlass);
  }

  modeIcon() {
    return this.globalGlass ? 'sparkles' : 'book-open';
  }

  tooltipText() {
    return this.globalGlass
      ? 'Lifein 玻璃模式：全局玻璃（点击切回护眼模式）'
      : 'Lifein 玻璃模式：护眼 · 仅侧栏/弹窗玻璃（点击切换为全局玻璃）';
  }

  render() {
    const label = this.globalGlass ? '玻璃 · 全局' : '玻璃 · 护眼';

    if (this.ribbonEl) {
      setIcon(this.ribbonEl, this.modeIcon());
      this.ribbonEl.setAttribute('aria-label', this.tooltipText());
      this.ribbonEl.toggleClass('is-global', this.globalGlass);
      if (typeof setTooltip === 'function') {
        setTooltip(this.ribbonEl, this.tooltipText());
      }
    }

    if (this.statusEl) {
      this.statusEl.empty();
      this.statusEl.createSpan({ cls: 'lifein-glass-toggle-dot' });
      this.statusEl.createSpan({ cls: 'lifein-glass-toggle-label', text: label });
      this.statusEl.setAttribute('aria-label', this.tooltipText());
      this.statusEl.toggleClass('is-global', this.globalGlass);
      if (typeof setTooltip === 'function') {
        setTooltip(this.statusEl, this.tooltipText());
      }
    }
  }

  async toggle() {
    this.globalGlass = !this.globalGlass;
    this.applyMode();
    this.render();
    await this.saveData({ globalGlass: this.globalGlass });
    new Notice(
      this.globalGlass
        ? 'Lifein：已切换为全局玻璃'
        : 'Lifein：已切回护眼模式（玻璃仅作用于侧栏、弹窗与浮层）',
      1800
    );
  }
};
