import { 
  CONFETTI_PARTICLE_COUNT,
  CONFETTI_VELOCITY,
  CONFETTI_SPREAD,
  CONFETTI_DURATION,
  CONFETTI_INTERVAL
} from './config.js';

// Ensure confetti global is available inside this module
const confetti = window.confetti || globalThis.confetti;

export function launchCelebration() {
  const animationEnd = Date.now() + CONFETTI_DURATION;
  const defaults = { 
    startVelocity: CONFETTI_VELOCITY, 
    spread: CONFETTI_SPREAD, 
    ticks: 60, 
    zIndex: 0 
  };

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = CONFETTI_PARTICLE_COUNT * (timeLeft / CONFETTI_DURATION);
    
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
    });
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
    });
  }, CONFETTI_INTERVAL);
}

function randomInRange(min, max) {
  return Math.random() * (max - min) + min;
}