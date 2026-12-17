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

const expand = document.querySelector('.expand');
const viewer = document.querySelector('dialog:not(#paact-dialog)');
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
