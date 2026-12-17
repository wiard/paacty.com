'use strict';

const examples = {
  bij: {
    title: 'Gouden Bij stelt voor',
    promise: '“Ik breng zaterdag om 10.00 uur twintig planten naar de tuin. Ze zijn een cadeau. Je hoeft er niets voor terug te doen.”',
    witness: 'Jij bevestigt wanneer je de planten hebt ontvangen.',
    confirmation: 'Zaterdag om 10.00 uur staat Gouden Bij bij het tuinhek. Je telt twintig planten. Klopt de levering?',
    action: 'Ja, ik heb alle 20 planten',
    outcome: 'Jij hebt als Rode Vos de ontvangst van twintig planten bevestigd. Ze zijn een cadeau voor de tuin.'
  },
  uil: {
    title: 'Groene Uil stelt voor',
    promise: '“Je mag zaterdag mijn spade gebruiken. Breng je hem uiterlijk om 18.00 uur terug?”',
    witness: 'Groene Uil bevestigt wanneer de spade terug is.',
    confirmation: 'Het is zaterdag, 17.45 uur. Je bent klaar met spitten. Groene Uil verwacht de spade uiterlijk om 18.00 uur terug.',
    action: 'Breng de spade terug',
    outcome: 'Groene Uil bevestigt om 17.45 uur dat de spade terug is. Dat is een kwartier vóór de afgesproken tijd.'
  }
};

const partners = document.getElementById('partners');
const proposal = document.getElementById('proposal');
const agreed = document.getElementById('agreed');
const done = document.getElementById('done');

function showStep(step) {
  for (const panel of [partners, proposal, agreed, done]) panel.hidden = panel !== step;
  step.querySelector('h2').focus();
}

for (const button of partners.querySelectorAll('[data-partner]')) {
  button.addEventListener('click', () => {
    const example = examples[button.dataset.partner];
    proposal.querySelector('h2').textContent = example.title;
    document.getElementById('promise').textContent = example.promise;
    document.getElementById('witness').textContent = example.witness;
    document.getElementById('confirmation').textContent = example.confirmation;
    document.getElementById('finish').textContent = example.action;
    document.getElementById('outcome').textContent = example.outcome;
    showStep(proposal);
  });
}

document.getElementById('accept').addEventListener('click', () => showStep(agreed));
document.getElementById('finish').addEventListener('click', () => showStep(done));
for (const button of document.querySelectorAll('.demo-back')) {
  button.addEventListener('click', () => showStep(partners));
}
partners.hidden = false;
