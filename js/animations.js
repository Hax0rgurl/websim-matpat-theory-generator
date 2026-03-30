import { 
  ANIMATION_DURATION,
  HAMMER_SWING_DURATION,
  MATPAT_BOB_DURATION,
  MATPAT_BOB_DISTANCE,
  HAMMER_IMAGE_SIZE
} from './config.js';

export class AnimationManager {
  constructor() {
    this.hammer = document.getElementById('hammer');
    this.matpat = document.getElementById('matpat');
    this.setupHammerSize();
  }

  setupHammerSize() {
    if (this.hammer) {
      this.hammer.style.width = `${HAMMER_IMAGE_SIZE.width}px`;
      this.hammer.style.height = `${HAMMER_IMAGE_SIZE.height}px`;
    }
  }

  startTalkingAnimation() {
    this.matpat.classList.add('talking');
    this.matpat.style.transition = `transform ${MATPAT_BOB_DURATION}ms ease-in-out`;
    this.matpat.style.transform = `translateY(${MATPAT_BOB_DISTANCE}px)`;
  }

  stopTalkingAnimation() {
    this.matpat.classList.remove('talking');
    this.matpat.style.transform = 'translateY(0)';
  }

  async animateHammerSwing(targetElement) {
    const matpatRect = this.matpat.getBoundingClientRect();
    const targetRect = targetElement.getBoundingClientRect();

    this.hammer.style.left = `${matpatRect.left}px`;
    this.hammer.style.top = `${matpatRect.top}px`;
    this.hammer.style.opacity = '1';
    this.hammer.style.transition = `all ${ANIMATION_DURATION}ms ease-out`;

    await new Promise(resolve => setTimeout(resolve, 100));

    this.hammer.style.left = `${targetRect.left + targetRect.width/2}px`;
    this.hammer.style.top = `${targetRect.top + targetRect.height/2}px`;
    this.hammer.classList.add('active');

    await new Promise(resolve => setTimeout(resolve, HAMMER_SWING_DURATION));

    this.hammer.classList.remove('active');
    this.hammer.style.opacity = '0';
  }
}

export const animationManager = new AnimationManager();

