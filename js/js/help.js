import {
  HELP_BUTTON_SIZE_PX,
  HELP_BUTTON_TOP_OFFSET_PX,
  HELP_BUTTON_LEFT_OFFSET_PX,
  HELP_BUTTON_BG_COLOR,
  HELP_BUTTON_ICON_COLOR,
  HELP_MODAL_WIDTH_PERCENT,
  HELP_MODAL_MAX_WIDTH_PX,
  HELP_MODAL_BACKDROP_OPACITY,
  HELP_MODAL_BG_COLOR,
  HELP_MODAL_TEXT_COLOR,
  HELP_MODAL_PADDING_PX
} from './config.js';

export class HelpManager {
  constructor() {
    this.button = document.getElementById('helpBtn');
    this.dialog = document.getElementById('helpDialog');
  }
  initialize() {
    if (!this.button || !this.dialog) return;
    // apply tweakable CSS vars
    const root = document.documentElement;
    root.style.setProperty('--help-btn-size', `${HELP_BUTTON_SIZE_PX}px`);
    root.style.setProperty('--help-btn-top-offset', `${HELP_BUTTON_TOP_OFFSET_PX}px`);
    root.style.setProperty('--help-btn-left-offset', `${HELP_BUTTON_LEFT_OFFSET_PX}px`);
    root.style.setProperty('--help-button-bg-color', HELP_BUTTON_BG_COLOR);
    root.style.setProperty('--help-button-icon-color', HELP_BUTTON_ICON_COLOR);
    root.style.setProperty('--help-modal-width', `${HELP_MODAL_WIDTH_PERCENT}%`);
    root.style.setProperty('--help-modal-max-width', `${HELP_MODAL_MAX_WIDTH_PX}px`);
    root.style.setProperty('--help-modal-backdrop-opacity', HELP_MODAL_BACKDROP_OPACITY);
    root.style.setProperty('--help-modal-bg-color', HELP_MODAL_BG_COLOR);
    root.style.setProperty('--help-modal-text-color', HELP_MODAL_TEXT_COLOR);
    root.style.setProperty('--help-modal-padding', `${HELP_MODAL_PADDING_PX}px`);
    // event listeners
    this.button.addEventListener('click', () => {
      if (typeof this.dialog.showModal === 'function') this.dialog.showModal();
      else this.dialog.style.display = 'block';
    });
    const closeBtn = document.getElementById('helpCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (this.dialog.open) this.dialog.close();
        else this.dialog.style.display = 'none';
      });
    }
  }
}

export const helpManager = new HelpManager();

