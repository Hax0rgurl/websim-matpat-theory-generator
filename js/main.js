import { settingsManager } from './js/settings.js';
import { versionHistoryManager } from './js/version-history.js';
import { audioManager } from './js/audio-manager.js';
import { animationManager } from './js/animations.js';
import { theoryGenerator } from './js/theory-generator.js';
import { launchCelebration } from './js/ui-effects.js';
import { helpManager } from './js/help.js';
import {
  CELEBRATION_POPUP_DURATION,
  SETTINGS_DIALOG_MAX_HEIGHT_VH,
  SETTINGS_WINDOW_BACKGROUND_COLOR,
  SETTINGS_WINDOW_BACKDROP_OPACITY,
  VERSION_HISTORY_WIDTH_PERCENT,
  VERSION_HISTORY_MAX_WIDTH_PX,
  VERSION_HISTORY_BACKGROUND_COLOR,
  VERSION_HISTORY_BACKDROP_OPACITY,
  THEORY_CHANNELS,
  CHANNEL_LABELS,
  SETTINGS_MODAL_WIDTH_PERCENT,
  SETTINGS_MODAL_MAX_WIDTH_PX,
  SETTINGS_MODAL_TOP_OFFSET
} from './js/config.js';

document.addEventListener('DOMContentLoaded', () => {
  // Apply tweakable CSS variables for settings modal dimensions
  const root = document.documentElement;
  root.style.setProperty('--settings-modal-width', `${SETTINGS_MODAL_WIDTH_PERCENT}%`);
  root.style.setProperty('--settings-modal-max-width', `${SETTINGS_MODAL_MAX_WIDTH_PX}px`);
  root.style.setProperty('--settings-modal-top-offset', `${SETTINGS_MODAL_TOP_OFFSET}px');
  
  // Apply tweakable CSS vars for version history dialog
  root.style.setProperty('--version-history-width', `${VERSION_HISTORY_WIDTH_PERCENT}%`);
  root.style.setProperty('--version-history-max-width', `${VERSION_HISTORY_MAX_WIDTH_PX}px`);
  root.style.setProperty('--version-history-background-color', VERSION_HISTORY_BACKGROUND_COLOR);
  root.style.setProperty('--version-history-backdrop-opacity', `${VERSION_HISTORY_BACKDROP_OPACITY}`);

  root.style.setProperty('--settings-dialog-max-height', `${SETTINGS_DIALOG_MAX_HEIGHT_VH}vh`);
  root.style.setProperty('--settings-window-background-color', SETTINGS_WINDOW_BACKGROUND_COLOR);
  root.style.setProperty('--settings-window-backdrop-opacity', `${SETTINGS_WINDOW_BACKDROP_OPACITY}`);

  // Initialize managers
  settingsManager.initialize();
  versionHistoryManager.initialize();
  helpManager.initialize();
  audioManager; // music controls

  // Show celebration popup
  launchCelebration();
  setTimeout(() => {
    document.getElementById('celebrationPopup').style.display = 'none';
  }, CELEBRATION_POPUP_DURATION);

  // Main "Generate Theory" button
  const generateBtn = document.getElementById('generateBtn');
  if (generateBtn) {
    generateBtn.addEventListener('click', () => theoryGenerator.generateTheory());
  }

  // Init "Generate New" button
  const generateNewBtn = document.getElementById('generateNew');
  if (generateNewBtn) {
    generateNewBtn.addEventListener('click', () => theoryGenerator.resetAndGenerateNew());
  }

  // Channel selector: switch between Game/Food/Film/Style theories
  const channelButtons = document.querySelectorAll('.channel-btn');
  channelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.channel;
      if (!THEORY_CHANNELS.includes(selected)) return;
      theoryGenerator.currentChannel = selected;
      channelButtons.forEach(b => b.classList.toggle('active', b === btn));
      const logo = document.querySelector('.logo');
      const label = CHANNEL_LABELS[selected] || selected;
      logo.textContent = `${label} Generator!`;
      logo.className = `logo ${selected}-theory`;
    });
  });

  // Settings dialog - open/close logic
  const settingsDialog = document.getElementById('settingsDialog');
  const openSettingsBtn = document.getElementById('openSettings');
  if (settingsDialog && openSettingsBtn) {
    openSettingsBtn.addEventListener('click', () => {
      if (!settingsDialog.open) settingsDialog.showModal();
    });
  }

  window.closeSettings = () => {
    if (settingsDialog && settingsDialog.open) settingsDialog.close();
  };

  // Version History dialog - close logic
  window.closeVersionHistory = () => {
    versionHistoryManager.closeVersionHistory();
  };

  // Celebration popup - close logic
  window.closeCelebration = () => {
    document.getElementById('celebrationPopup').style.display = 'none';
  };
});