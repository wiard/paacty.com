'use strict';

(() => {
  let opener;
  const dialog = document.getElementById('paact-dialog');
  const root = dialog || document.getElementById('paact-example');
  const partners = {
    person: ['Een persoon', 'Daan'],
    group: ['Een groep', 'Daan namens de groep'],
    project: ['Een initiatief', 'Daan namens de buurttuin']
  };
  const topics = {
    help: ['Hulp of tijd', 'Een uur helpen'],
    borrow: ['Iets lenen', 'Een spade'],
    give: ['Iets geven', 'Twintig planten'],
    money: ['Geld', '€ 40']
  };
  const rules = {
    trust: ['Trust', 'Je doet iets terug. Wie dat tegoed heeft, mag het kwijtschelden.'],
    gift: ['Gift', 'Geen tegenprestatie. Er ontstaat geen schuld.']
  };
  const witnesses = {self: ['Jijzelf', 'Noor'], other: ['De ander', 'Daan'], bank: ['De bank', 'Bankbericht']};
  const titles = ['Met wie?', 'Wat spreken we af?', 'Hoe?', 'Samen tekenen'];
  let choice, step;

  function start() {
    choice = {partner: 'person', topic: 'money', rule: 'trust', deadline: true, witness: 'self'};
    step = 0;
    render();
  }

  // Alleen vaste demokeuzes. Een wijziging maakt eerdere instemming ongeldig.
  function cards(name, options, caption) {
    const items = Object.entries(options).map(([key, [title, detail]]) => {
      const id = name + '-' + key;
      return `<input type="radio" name="${name}" id="${id}" value="${key}" ${choice[name] === key ? 'checked' : ''}>
        <label for="${id}"><strong>${title}</strong><small>${detail}</small></label>`;
    });
    return `<fieldset class="paact-${name}"><legend class="${caption ? '' : 'sr'}">${caption || titles[step]}</legend>${items.join('')}</fieldset>`;
  }

  function terms() {
    const gift = choice.rule === 'gift';
    const descriptions = {
      money: gift ? 'Noor geeft Daan € 40 cadeau.' : 'Noor schiet Daan € 40 voor. Daan betaalt het bedrag terug.',
      borrow: gift ? 'Noor geeft Daan de spade cadeau. Hij mag hem houden.' : 'Daan leent een spade van Noor en brengt die terug.',
      help: gift ? 'Noor helpt Daan een uur in de tuin.' : 'Noor helpt Daan een uur. Daan helpt Noor ook een uur.',
      give: gift ? 'Noor geeft Daan twintig planten cadeau.' : 'Noor geeft Daan twintig planten. Daan helpt Noor een uur in de tuin.'
    };
    const who = {self: 'Noor', other: 'Daan', bank: 'De bank'}[choice.witness];
    const what = gift ? (choice.topic === 'help' ? 'de hulp' : 'de gift') : {money: 'de terugbetaling', borrow: 'de teruggave', help: 'de wederdienst', give: 'de wederdienst'}[choice.topic];
    const partner = {person: '', group: 'Daan spreekt namens de groep. ', project: 'Daan spreekt namens de buurttuin. '}[choice.partner];
    return partner + descriptions[choice.topic] + (choice.deadline ? ' Dat moet vóór 1 februari.' : ' Er is geen deadline.') + ' ' + who + ' bevestigt ' + what + '.';
  }

  function timing() {
    if (choice.topic !== 'money' || choice.rule !== 'trust') return '';
    if (!choice.deadline) return '<p>Zonder deadline kun je niet zeggen of Daan op tijd was.</p>';
    return `<strong>Op tijd terugbetaald?</strong>
      <p>31 januari, 23:59 · Net op tijd!<br>1 februari, 00:01 · Eén minuutje te laat</p>
      <a href="lenen.html#proberen">Probeer het bij Lenen →</a>`;
  }

  function content() {
    switch (step) {
      case 0:
        return cards('partner', partners) + '<p>Je nodigt iemand uit met een link of QR-code. Paacty vraagt niet om je contacten.</p>';
      case 1:
        return cards('topic', topics) + '<p>Je speelt Noor. Daan is je partner in dit voorbeeld.</p>';
      case 2: {
        const options = choice.topic === 'money' ? witnesses : {self: witnesses.self, other: witnesses.other};
        return cards('rule', rules, 'Welke spelregel?') +
          `<label class="paact-deadline"><input type="checkbox" name="deadline" ${choice.deadline ? 'checked' : ''}>Vóór 1 februari · 31 jan. 23:59 is op tijd</label>` +
          cards('witness', options, 'Wie bevestigt het?') +
          '<p id="bank-hint" hidden>Bekijk de demo <a href="bank.html">Koppel je bank →</a></p>' +
          '<p id="terms" aria-live="polite"></p><strong>Spelafspraak, geen juridische verplichting.</strong>';
      }
      case 3:
        return `<p>${terms()}</p>
          <div class="paact-sign">
            <input id="noor" type="checkbox" autocomplete="off"><label for="noor">Noor zegt ja</label>
            <input id="daan" type="checkbox" autocomplete="off"><label for="daan">Daan zegt ja</label>
            <div class="paact-result" role="status" hidden>
              <h3>Paact gesloten! 🎉</h3>
              <p>${partners[choice.partner][1]} en Noor · ${topics[choice.topic][1]} · ${rules[choice.rule][0]}</p>
              ${timing()}
            </div>
          </div>`;
    }
  }

  function updateTerms() {
    root.querySelector('#bank-hint').hidden = choice.witness !== 'bank';
    root.querySelector('#terms').textContent = terms();
  }

  function render() {
    const close = dialog ? '<button type="button" data-do="close" aria-label="Sluiten">Sluiten ×</button>' : '<a href="index.html">Sluiten ×</a>';
    root.innerHTML = `<section>
      <div class="paact-top"><span>Demo · Stap ${step + 1} van 4</span>${close}</div>
      <progress value="${step + 1}" max="4" aria-label="Voortgang"></progress>
      <h2 tabindex="-1">${titles[step]}</h2>
      ${content()}
      <div class="paact-controls">
        <button type="button" data-do="back" ${!step ? 'disabled' : ''}>← Terug</button>
        ${step === 3 ? '<button type="button" data-do="restart">Opnieuw</button>' : '<button type="button" data-do="next">Volgende →</button>'}
      </div>
      <p class="paact-note">Paacty is in ontwikkeling. Dit is een voorbeeld. Er wordt niets opgeslagen of verstuurd.</p>
    </section>`;
    if (step === 2) updateTerms();
  }

  function focusStep() {
    root.querySelector('h2').focus({preventScroll: true});
    if (dialog) dialog.scrollTop = 0;
    else root.scrollIntoView({block: 'start'});
  }

  root.addEventListener('change', event => {
    const input = event.target;
    if (step === 3) {
      const result = root.querySelector('.paact-result');
      result.hidden = !root.querySelector('#noor').checked || !root.querySelector('#daan').checked;
      if (!result.hidden) {
        celebrate(result);
        result.scrollIntoView({block: 'nearest'});
      }
      return;
    }
    choice[input.name] = input.type === 'checkbox' ? input.checked : input.value;
    if (input.name === 'topic') {
      choice.rule = input.value === 'give' ? 'gift' : 'trust';
      choice.witness = choice.rule === 'gift' ? 'other' : 'self';
    }
    if (step === 2) updateTerms();
  });

  root.addEventListener('click', event => {
    const button = event.target.closest('button[data-do]');
    if (!button) return;
    switch (button.dataset.do) {
      case 'close': return dialog.close();
      case 'restart': start(); break;
      case 'back': step--; render(); break;
      case 'next': step++; render(); break;
    }
    focusStep();
  });

  if (!dialog) return start();
  if (!dialog.showModal) return;
  for (const link of document.querySelectorAll('[data-paact]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', openDemo);
  }

  function openDemo(event) {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    opener = event.currentTarget;
    start();
    dialog.showModal();
    focusStep();
  }

  dialog.addEventListener('close', () => {
    dialog.replaceChildren();
    choice = null;
    opener.focus({preventScroll: true});
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const items = [...dialog.querySelectorAll('button:enabled, a, input:checked, input[type="checkbox"]')]
      .filter(el => el.getClientRects().length);
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement.tagName === 'H2')) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
