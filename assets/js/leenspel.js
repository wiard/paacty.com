'use strict';

(() => {
  // All times are minutes after 16:00 on the same fictional afternoon.
  const delivery = 45;
  const fare = 20;
  const routes = {
    bank: {name: 'Bij de speelbank', icon: 'bank', loan: 20, cost: 40, start: 0, due: 35,
      text: 'Leen een vast bedrag van € 20. De bank moet het uiterlijk om 16:35 terug hebben.'},
    paper: {name: 'Op papier', icon: 'check', loan: 15, cost: 40, start: 0, due: 60,
      text: 'Een vriend schiet € 15 voor. Jullie schrijven op dat je uiterlijk om 17:00 terugbetaalt.'},
    patch: {name: 'Zelf plakken', icon: 'glass', loan: 0, cost: 10, start: 20,
      text: 'Een plakset kost € 10. Je leent niets en vertrekt 20 minuten later.'}
  };
  const roads = {
    ferry: {name: 'Neem het pontje', minutes: 15, change: -5, text: 'Een kaartje kost € 5.'},
    ride: {name: 'Fiets om', minutes: 35, change: 0, text: 'Gratis over de volgende brug.'},
    extra: {name: 'Extra pakket', minutes: 55, change: 10, text: 'Verdien € 10 extra met een tussenstop.'}
  };
  const board = document.querySelector('#round');
  const play = document.querySelector('#play');
  const title = document.querySelector('#title');
  const reset = document.querySelector('#reset');
  const euro = n => '€ ' + n;
  const time = mins => (16 + Math.floor(mins / 60)) + ':' + String(mins % 60).padStart(2, '0');
  let limit, route, road;

  function start() {
    limit = 15;
    route = road = null;
    render();
  }

  function header(step, label, headline, story, facts) {
    board.dataset.step = step;
    document.querySelector('#step').textContent = label;
    title.textContent = headline;
    document.querySelector('#story').textContent = story;
    document.querySelector('#stats').innerHTML = facts.map(([key, value]) =>
      `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('');
  }

  function choice(action, key, name, text, hint, locked, icon = '') {
    return `<button type="button" class="choice" data-${action}="${key}" ${locked ? 'disabled' : ''}>
      ${icon ? `<span aria-hidden="true" class="prop ${icon}"></span>` : ''}
      <span class="choice-name">${name}</span>
      <span>${text}</span>
      <strong>${hint}</strong>
    </button>`;
  }

  function repair() {
    header(1, '1 van 3  ·  De afspraak', 'Je band is lek!',
      'Je moet een pakket bezorgen. De fietsenmaker vraagt € 40 en je hebt € 25. Hoe kom je op weg?',
      [['Op zak', euro(25)], ['Tekort', euro(15)], ['Uiterlijk bezorgen', '16:45']]);
    play.innerHTML = `
      <div class="limit">
        <div><h3>Je leenplafond</h3><p>Hoeveel wil je maximaal lenen?</p></div>
        <div role="group" aria-label="Kies je leenplafond">
          ${[0, 10, 15, 20].map(n => `<button type="button" data-limit="${n}" aria-pressed="${n === limit}">${euro(n)}</button>`).join('')}
        </div>
      </div>
      <p class="sr" role="status" id="available"></p>
      <div class="choices" id="routes"></div>
      <p class="hint">Probeer drie sterren te halen. Wees op tijd, houd minstens € 5 over en lees de bon goed.</p>`;
    showRoutes();
  }

  function showRoutes() {
    const buttons = play.querySelectorAll('[data-limit]');
    buttons.forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.limit) === limit));
    play.querySelector('#routes').innerHTML = Object.entries(routes).map(([key, r]) => {
      const locked = r.loan > limit;
      return choice('route', key, r.name, r.text, locked
        ? `${euro(r.loan - limit)} boven je plafond`
        : `Vertrek ${time(r.start)} →`, locked, r.icon);
    }).join('');
    play.querySelector('#available').textContent = 'Beschikbaar bij ' + euro(limit) + '. ' +
      Object.values(routes).filter(r => r.loan <= limit).map(r => r.name).join(', ');
  }

  function bridge(r, cash) {
    header(2, '2 van 3  ·  De route', 'De brug staat open!',
      `Je vertrekt om ${time(r.start)}. Bezorg uiterlijk om 16:45. Bij aankomst krijg je ${euro(fare)}, ook als je later bent.`,
      [['Op zak', euro(cash)], ['Terugbetalen', r.loan ? euro(r.loan) + ' tot ' + time(r.due) : 'Niets'], ['Leenplafond', euro(limit)]]);
    play.innerHTML = `
      <h3>Welke weg kies je?</h3>
      <p class="sub">${r.name} · ${r.loan ? 'Bij aankomst betaal je meteen terug. De afgesproken tijd telt nog mee.' : 'Je hebt geen schuld. Probeer op tijd te bezorgen.'}</p>
      <div class="choices">${Object.entries(roads).map(([key, path]) => {
        const locked = cash + path.change < 0;
        return choice('road', key, path.name, path.text + ' Reistijd ' + path.minutes + ' minuten.',
          locked ? 'Je komt € 5 tekort' : 'Aankomst ' + time(r.start + path.minutes) + ' →', locked);
      }).join('')}</div>
      <button type="button" class="back" data-back>← Andere afspraak kiezen</button>`;
  }

  function finish(r, cash, answer) {
    const path = roads[road];
    const arrival = r.start + path.minutes;
    const due = r.due ?? delivery;
    const balance = cash + path.change + fare - r.loan;
    const paid = arrival <= due;
    const paper = route === 'paper';
    const subject = r.loan ? 'terugbetaling' : 'bezorging';
    const issuer = paper ? 'De vriend' : r.loan ? 'De speelbank' : 'De ontvanger';
    const right = paper ? 'unknown' : paid ? 'early' : 'late';
    const message = paper ? '“Vandaag ontvangen!”' :
      (r.loan ? 'Bijgeschreven om ' : 'Pakket ontvangen om ') + time(arrival);
    const proof = `<div class="receipt">
      <h3>${issuer}</h3>
      <p>${message}</p>
      <dl>
        <div><dt>Uiterlijk</dt><dd>${time(due)}</dd></div>
        <div><dt>Bericht binnen</dt><dd>17:20</dd></div>
      </dl>
    </div>`;
    const receipt = `<details class="math"><summary>Hoe kom ik op ${euro(balance)}?</summary>
      <p>Na de reparatie had je ${euro(cash)}. ${path.change < 0 ? 'Het pontje kostte € 5.' : path.change ? 'Het extra pakket leverde € 10 op.' : 'Omfietsen was gratis.'}
      Je kreeg ${euro(fare)} voor de bezorging. ${r.loan ? 'Je betaalde ' + euro(r.loan) + ' terug.' : 'Je hoefde niets terug te betalen.'}</p></details>`;
    const facts = [['Over', euro(balance)], ['Bezorgd', time(arrival)], ['Nog terug te betalen', euro(0)]];
    if (!answer) {
      header(3, '3 van 3  ·  Het bewijs', 'Wat bewijst de bon?',
        `Je hebt het pakket bezorgd${r.loan ? ' en alles terugbetaald' : ''}. Beoordeel de ${subject} alleen met het bewijs hieronder.`, facts);
      play.innerHTML = `<div class="proof">${proof}
        <div><h3>Wat weet je zeker?</h3>
          <p>Volgens de afspraak telt het woord van ${issuer.toLowerCase()}. Het bericht kwam later binnen.</p>
          <div class="answers">${[['early','Op tijd'],['late','Te laat'],['unknown','Onzeker']].map(([value,label]) =>
            `<button type="button" data-answer="${value}">${label}</button>`).join('')}</div>
        </div></div>${receipt}`;
      return;
    }
    const successful = arrival <= delivery && paid;
    const hint = arrival > delivery ? 'Welke kortere route past binnen je budget?' :
      !paid ? 'De bank verwachtte het geld al vóór de bezorgdeadline.' :
      balance < 5 ? 'Kun je die € 5 voor het pontje besparen en toch op tijd zijn?' :
      answer !== right ? 'Kijk nog eens naar wat de afzender precies bevestigt.' : '';
    const goals = [
      [successful, successful ? 'Alle afspraken gehaald' : arrival > delivery ? 'Na 16:45 bezorgd' : 'Te laat terugbetaald'],
      [balance >= 5, euro(balance) + ' over (doel € 5)'],
      [answer === right, answer === right ? 'De bon goed gelezen' : 'Kijk nog eens naar de bon']
    ];
    const score = goals.filter(([ok]) => ok).length;
    const verdict = paper ? 'Onzeker' : paid ? 'Op tijd' : 'Te laat';
    const why = paper ? 'Op het briefje ontbreekt de tijd. Je weet zelf hoe laat je betaalde, maar iemand die alleen het briefje ziet kan dat niet weten.' :
      `De ${subject} was om ${time(arrival)}. De afspraak liep tot en met ${time(due)}. De melding om 17:20 verandert daar niets aan.`;
    header(4, 'De finish  ·  ' + score + ' van 3 sterren', score === 3 ? 'Perfecte rit!' : 'Rit voltooid!',
      `${r.name} · ${path.name}. ${r.loan ? 'Je betaalde ' + euro(r.loan) + ' terug om ' + time(arrival) + '. Afgesproken was uiterlijk ' + time(due) + '.' : 'Je hebt de hele rit zonder lening gereden.'}`, facts);
    play.innerHTML = `
      <ul class="goals">${goals.map(([ok,txt]) => `<li><span aria-hidden="true">${ok ? '★' : '☆'}</span><span class="sr">${ok ? 'Ster verdiend' : 'Geen ster'}.</span>${txt}</li>`).join('')}</ul>
      <div class="proof">${proof}
        <div><h3>${verdict}</h3><p>${why}</p>
        ${paper ? `<details class="extra"><summary>Vraag de vriend om de tijd</summary><p>“De € 15 was er om ${time(arrival)}.” Met dit extra bewijs is het oordeel <b>${paid ? 'op tijd' : 'te laat'}</b>. Het eerste briefje gaf daar nog geen uitsluitsel.</p></details>` : ''}
        </div>
      </div>
      ${receipt}
      ${hint ? `<p class="hint">${hint}</p>` : ''}
      <div class="again"><button class="back" type="button" data-back>← Kies een andere weg</button>
      <button type="button" class="replay" data-replay>Nieuwe rit →</button></div>`;
  }

  function render(answer) {
    const r = routes[route];
    if (!r) repair();
    else if (!road) bridge(r, 25 + r.loan - r.cost);
    else finish(r, 25 + r.loan - r.cost, answer);
  }

  function focusRound() {
    title.focus({preventScroll: true});
    if (board.getBoundingClientRect().top < 0) board.scrollIntoView({block:'start'});
  }

  play.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    if ('limit' in data) {
      limit = Number(data.limit);
      showRoutes();
      return;
    }
    if (data.route && routes[data.route].loan <= limit) route = data.route;
    if (data.road) road = data.road;
    if ('back' in data) {
      if (road) road = null;
      else route = null;
    }
    if ('replay' in data) start();
    else render(data.answer);
    focusRound();
  });
  reset.addEventListener('click', () => {start(); focusRound();});
  window.addEventListener('pagehide', start);
  start();
  board.hidden = reset.hidden = false;
})();
