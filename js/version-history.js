import { MODAL_FADE_DURATION, MODAL_SCALE } from './config.js';

class VersionHistoryManager {
  constructor() {
    this.modal = null;
    this.button = null;
  }

  initialize() {
    this.modal = document.getElementById('versionHistoryModal');
    this.button = document.getElementById('openVersionHistory');
    if (!this.modal || !this.button) {
      console.warn('VersionHistoryManager: modal or button not found.');
      return;
    }
    this.button.addEventListener('click', () => this.openVersionHistory());
    // ensure it's closed on init
    if (typeof this.modal.close === 'function') {
      this.modal.close();
    } else {
      this.modal.style.display = 'none';
    }
  }

  openVersionHistory() {
    if (!this.modal) return;
    // use native dialog if available
    if (typeof this.modal.showModal === 'function') {
      this.modal.showModal();
    } else {
      this.modal.style.display = 'block';
      this.modal.style.opacity = '0';
      this.modal.style.transform = 'scale(0.95)';
      
      // Trigger animation
      setTimeout(() => {
        this.modal.style.opacity = '1';
        this.modal.style.transform = `scale(${MODAL_SCALE})`;
      }, 10);
    }
  }

  closeVersionHistory() {
    if (!this.modal) return;
    if (typeof this.modal.close === 'function') {
      this.modal.close();
    } else {
      this.modal.style.opacity = '0';
      this.modal.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.modal.style.display = 'none';
      }, MODAL_FADE_DURATION);
    }
  }
}

export const versionHistoryManager = new VersionHistoryManager();