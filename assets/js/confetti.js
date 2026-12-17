'use strict';

const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');

function celebrate(target) {
  if (quiet.matches) return;
  const colors = ['#006454', '#ffb32f', '#dc6635', '#619cce'];
  for (let i = 0; i < 22; i++) {
    const fleck = document.createElement('span');
    fleck.className = 'confetti';
    fleck.ariaHidden = 'true';
    const angle = Math.random() * Math.PI;
    fleck.style.setProperty('--x', Math.cos(angle) * target.clientWidth * .42 + 'px');
    fleck.style.setProperty('--y', -Math.sin(angle) * (80 + Math.random() * 110) + 'px');
    fleck.style.setProperty('--c', colors[i % colors.length]);
    target.append(fleck);
    setTimeout(() => fleck.remove(), 800);
  }
}
