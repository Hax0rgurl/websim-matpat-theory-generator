import { settingsManager } from './js/settings.js';
import { versionHistoryManager } from './js/version-history.js';
import { audioManager } from './js/audio-manager.js';
import { animationManager } from './js/animations.js';
import { theoryGenerator } from './js/theory-generator.js';
import { launchCelebration } from './js/ui-effects.js';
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
  CHANNEL_LABELS
} from './js/config.js';

document.addEventListener('DOMContentLoaded', () => {
  // apply tweakable CSS vars for settings dialog and backdrop
  document.documentElement.style.setProperty('--settings-dialog-max-height', `${SETTINGS_DIALOG_MAX_HEIGHT_VH}vh`);
  document.documentElement.style.setProperty('--settings-window-background-color', SETTINGS_WINDOW_BACKGROUND_COLOR);
  document.documentElement.style.setProperty('--settings-window-backdrop-opacity', `${SETTINGS_WINDOW_BACKDROP_OPACITY}`);

  // apply tweakable CSS vars for version history dialog
  document.documentElement.style.setProperty('--version-history-width', `${VERSION_HISTORY_WIDTH_PERCENT}%`);
  document.documentElement.style.setProperty('--version-history-max-width', `${VERSION_HISTORY_MAX_WIDTH_PX}px`);
  document.documentElement.style.setProperty('--version-history-background-color', VERSION_HISTORY_BACKGROUND_COLOR);
  document.documentElement.style.setProperty('--version-history-backdrop-opacity', `${VERSION_HISTORY_BACKDROP_OPACITY}`);

  // initialize managers
  settingsManager.initialize();
  versionHistoryManager.initialize();
  audioManager; // ensures music controls hooked
  // celebration popup...
  launchCelebration();
  setTimeout(() => document.getElementById('celebrationPopup').style.display = 'none',
             CELEBRATION_POPUP_DURATION);

  // theory button
  document.getElementById('generateBtn').addEventListener('click', () => theoryGenerator.generateTheory());
  document.getElementById('generateNew').addEventListener('click', () => theoryGenerator.resetAndGenerateNew());

  // Channel selector: switch between Game/Food/Film/Style theories
  const channelButtons = document.querySelectorAll('.channel-btn');
  channelButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.channel;
      if (!THEORY_CHANNELS.includes(selected)) return;
      // update generator and UI
      theoryGenerator.currentChannel = selected;
      channelButtons.forEach(b => b.classList.toggle('active', b === btn));
      const logo = document.querySelector('.logo');
      const label = CHANNEL_LABELS[selected] || selected;
      logo.textContent = `${label} Generator!`;
      logo.className = `logo ${selected}-theory`;
    });
  });

  // open/close the new <dialog> settings window
  const settingsDialog = document.getElementById('settingsDialog');
  document.getElementById('openSettings').addEventListener('click', () => {
    if (settingsDialog && !settingsDialog.open) settingsDialog.showModal();
  });

  window.closeSettings = () => {
    if (settingsDialog && settingsDialog.open) settingsDialog.close();
  };

  // version history stays in its own modal as before
});

// other globals…
window.closeCelebration = () => document.getElementById('celebrationPopup').style.display = 'none';
window.closeVersionHistory = () => versionHistoryManager.closeVersionHistory();