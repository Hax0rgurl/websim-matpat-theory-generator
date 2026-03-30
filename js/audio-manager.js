import { TYPING_SOUND_VOLUME } from './config.js';

class AudioManager {
  constructor() {
    this.typeSounds = [
      new Audio('/type1.wav'),
      new Audio('/type2.wav'),
      new Audio('/type3.wav')
    ];
    
    this.backgroundMusic = document.getElementById('backgroundMusic');
    this.isPlaying = false;
    this.initializeControls();
    this.backgroundMusic.volume = 0.5; // Set initial volume
  }

  initializeControls() {
    const toggleMusicBtn = document.getElementById('toggleMusic');
    const volumeControl = document.getElementById('volumeControl');

    toggleMusicBtn.addEventListener('click', () => this.toggleMusic());
    volumeControl.addEventListener('input', (e) => {
      this.backgroundMusic.volume = e.target.value;
    });
  }

  playRandomTypeSound() {
    const sound = this.typeSounds[Math.floor(Math.random() * this.typeSounds.length)];
    sound.currentTime = 0;
    sound.volume = TYPING_SOUND_VOLUME;
    sound.play();
  }

  toggleMusic() {
    if (this.isPlaying) {
      this.backgroundMusic.pause();
      document.getElementById('toggleMusic').textContent = 'Play Music';
    } else {
      this.backgroundMusic.play();
      document.getElementById('toggleMusic').textContent = 'Pause Music';
    }
    this.isPlaying = !this.isPlaying;
  }
}

export const audioManager = new AudioManager();