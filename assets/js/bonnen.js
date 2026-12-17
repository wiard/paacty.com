'use strict';

const demo = document.querySelector('.try');
const ticket = demo.querySelector('.ticket');
const outcome = document.querySelector('#uitslag');
const quiet = window.matchMedia('(prefers-reduced-motion: reduce)');

function celebrate() {
  if (quiet.matches) return;
  const colors = ['#006454', '#ffb32f', '#dc6635', '#619cce'];
  for (let i = 0; i < 22; i++) {
    const fleck = document.createElement('span');
    fleck.className = 'confetti';
    fleck.ariaHidden = 'true';
    const angle = Math.random() * Math.PI;
    fleck.style.setProperty('--x', Math.cos(angle) * ticket.clientWidth * .42 + 'px');
    fleck.style.setProperty('--y', -Math.sin(angle) * (80 + Math.random() * 110) + 'px');
    fleck.style.setProperty('--c', colors[i % colors.length]);
    ticket.append(fleck);
    setTimeout(() => fleck.remove(), 800);
  }
}

// Native radioknoppen houden beide keuzes ook zonder JavaScript bruikbaar.
demo.addEventListener('change', event => {
  const id = event.target.value;
  outcome.textContent = document.querySelector('#bon-' + id).innerText;
  if (id === 'a') celebrate();
});

const expand = document.querySelector('.expand');
const viewer = document.querySelector('dialog');
if (expand && viewer?.showModal) {
  expand.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!viewer.querySelector('img')) {
      const poster = new Image(1536, 1024);
      poster.alt = document.querySelector('.scene img').alt;
      poster.src = expand.href;
      viewer.append(poster);
    }
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('button')) viewer.close();
  });
}
