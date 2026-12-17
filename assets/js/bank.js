'use strict';

const choose = document.getElementById('choose');
const consent = document.getElementById('consent');
const result = document.getElementById('result');
const chosen = document.getElementById('chosen');
let showsTime;

function showStep(step) {
  for (const panel of [choose, consent, result]) panel.hidden = panel !== step;
  step.querySelector('h2').focus();
}

for (const button of choose.querySelectorAll('[data-bank]')) {
  button.addEventListener('click', () => {
    chosen.textContent = button.querySelector('strong').textContent;
    showsTime = button.dataset.bank === 'zon';
    showStep(consent);
  });
}

// De twee vaste voorbeeldbonnen uit het verhaal van Noor.
document.getElementById('allow').addEventListener('click', () => {
  document.getElementById('source').textContent = 'Bijgeschreven · ' + chosen.textContent;
  document.getElementById('booked').textContent = showsTime ? '10:59:58' : '17 december';
  document.getElementById('verdict').textContent = showsTime ? 'Betaald en op tijd!' : 'Betaald. Op tijd? Onzeker.';
  document.getElementById('reason').textContent = showsTime
    ? 'Het geld was twee seconden vóór de deadline binnen. De winkel kreeg het bericht zeven seconden na de deadline.'
    : 'De bank geeft alleen de datum. Uit de tijd van het bericht kun je niet afleiden hoe laat het geld binnen was.';
  showStep(result);
});

for (const button of document.querySelectorAll('.bank-back')) {
  button.addEventListener('click', () => showStep(choose));
}
choose.hidden = false;
