'use strict';

const demo = document.querySelector('.try');
const ticket = demo.querySelector('.ticket');
const outcome = document.querySelector('#uitslag');

// Native radioknoppen houden beide keuzes ook zonder JavaScript bruikbaar.
demo.addEventListener('change', event => {
  const id = event.target.value;
  outcome.textContent = document.querySelector('#bon-' + id).innerText;
  if (id === 'a') celebrate(ticket);
});

const viewer = document.getElementById('illustratie');
if (viewer?.showModal) {
  const poster = new Image();
  for (const link of document.querySelectorAll('.scene .expand')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      poster.alt = link.closest('.scene').querySelector('img').alt;
      poster.src = link.href;
      viewer.append(poster);
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('button')) viewer.close();
  });
}
