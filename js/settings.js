import {
  /** @tweakable Default: Show MatPat image (true = on, false = off) */
  DEFAULT_SHOW_MATPAT,
  /** @tweakable Default: Enable GUI glow effects */
  DEFAULT_SHOW_GLOW,
  /** @tweakable Default: Let AI include emojis in theory text */
  DEFAULT_USE_EMOJIS
} from './config.js';

export class SettingsManager {
  constructor() {
    // start with tweakable defaults
    this.currentSettings = {
      showMatPat: DEFAULT_SHOW_MATPAT,
      showGlow: DEFAULT_SHOW_GLOW,
      useEmojis: DEFAULT_USE_EMOJIS
    };
  }

  initialize() {
    this.applySettings();
    this.initializeEventListeners();
    this.initializeTabSwitching();
    this.initializeSettingsChangeHandlers();
    this.initializeResetSettingsHandler();
  }
  
  // existing methods like applySettings(), initializeEventListeners(), etc...
  applySettings() {
    // existing implementation of applySettings
  }

  initializeEventListeners() {
    // existing implementation of initializeEventListeners
  }

  initializeTabSwitching() {
    // Tab switching logic for settings dialog
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // deactivate all tabs
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        // activate this tab and its content
        btn.classList.add('active');
        const tab = btn.dataset.tab;
        const content = document.getElementById(`${tab}Tab`);
        if (content) content.classList.add('active');
      });
    });
  }

  initializeSettingsChangeHandlers() {
    // existing implementation of initializeSettingsChangeHandlers
  }

  initializeResetSettingsHandler() {
    // existing implementation of initializeResetSettingsHandler
  }

}

// make a singleton for other modules to import
export const settingsManager = new SettingsManager();