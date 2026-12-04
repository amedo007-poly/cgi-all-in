import { exhibits, factors, guideForDraw, rooms } from './archive.js';

const byId = (id) => document.getElementById(id);
const wheel = byId('wheel');
const spin = byId('spin');
const restart = byId('restart');
const seeVisit = byId('see-visit');
const factorSelect = byId('factor');
const suggestion = byId('suggestion');
const comparison = byId('comparison');
const status = byId('status');
const cards = [];
let rotation = 0;

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

for (const [index, room] of rooms.entries()) {
  const section = node('section', '', 'room');
  const grid = node('div', '', 'exhibits');
  section.append(node('h3', `Salle 0${index + 1} · ${room.title}`), grid);
  for (const exhibit of room.exhibits) {
    const article = node('article', '', 'exhibit');
    const note = node('p', '', 'field-note');
    note.hidden = true;
    article.id = exhibit.id;
    article.tabIndex = -1;
    article.append(
      node('h4', exhibit.title),
      node('p', exhibit.description),
      node('p', `Ce que ça change : ${exhibit.benefit}`),
      node('p', `Ce qui reste difficile : ${exhibit.limit}`),
      note,
    );
    grid.append(article);
  }
  byId('rooms').append(section);
}

function setExhibitLink(link, exhibitId) {
  const exhibit = exhibits.find(({ id }) => id === exhibitId);
  link.textContent = exhibit.title;
  link.href = `#${exhibit.id}`;
}

async function showVisit(target, portrait) {
  const link = node('a', '', 'text-link');
  const reason = node('p');
  const limit = node('p');
  const credit = node('p', '', 'quiet');
  target.replaceChildren(link, reason, limit, credit);

  function display(guide) {
    setExhibitLink(link, guide.exhibitId);
    reason.textContent = guide.reason;
    limit.textContent = `Limite : ${guide.limit}`;
    credit.textContent = guide.source === 'ai' ? 'Guide IA' : 'Parcours préparé par le musée';
    const variant = comparison.querySelector('a');
    if (variant) {
      byId('comparison-outcome').textContent = variant.hash === suggestion.querySelector('a').hash
        ? 'Ton premier arrêt reste le même :'
        : 'Ton premier arrêt change :';
    }
  }

  display(guideForDraw(portrait));
  try {
    const response = await fetch('/api/guide', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ draw: portrait.map((card) => card.id) }),
      signal: AbortSignal.timeout(8500),
    });
    if (!response.ok) return;
    const guide = await response.json();
    // A replay or a second comparison may have replaced this visit in the meantime.
    if (link.isConnected && guide.source === 'ai') {
      display(guide);
      status.textContent = `Le guide IA recommande : ${link.textContent}.`;
    }
  } catch {
    // The locally authored recommendation remains usable without the provider.
  }
}

function twoDigits(number) {
  return String(number).padStart(2, '0');
}

function showStage(index, landed) {
  const factor = factors[index];
  byId('legend-title').textContent = factor.label;
  byId('sectors').replaceChildren(...factor.options.map((card, position) => {
    const item = node('li');
    item.append(node('span', twoDigits(position + 1), 'sector-index'), card.label);
    if (card === landed) item.append(node('span', 'Tiré', 'picked'));
    return item;
  }));
  byId('step-number').textContent = `Tirage ${twoDigits(index + 1)} / ${twoDigits(factors.length)} · ${factor.label}`;
  byId('step-title').textContent = landed?.label ?? factor.question;
  byId('step-detail').textContent = landed?.detail ?? 'Chances égales. Sans mise ni gain.';
}

function showPassport() {
  byId('traits').replaceChildren(...factors.map((factor, index) => {
    const item = node('li');
    item.append(node('span', `${twoDigits(index + 1)} / ${factor.label}`, 'eyebrow'));
    const card = cards[index];
    item.append(node('strong', card?.label ?? 'À tirer'));
    if (card) {
      item.classList.add('revealed');
      const link = node('a', '', 'text-link');
      setExhibitLink(link, card.exhibit);
      item.append(node('p', card.detail), link);
    }
    return item;
  }));
  byId('count').textContent = `${cards.length} / ${factors.length}`;
  byId('progress').value = cards.length;
  for (const exhibit of exhibits) {
    const related = cards.filter((card) => card.exhibit === exhibit.id);
    const note = byId(exhibit.id).querySelector('.field-note');
    const latest = related.at(-1);
    const labels = related.map((card) => card.label).join(' · ');
    note.textContent = latest ? `Dans ton carnet : ${labels}. ${latest.detail}` : '';
    note.hidden = !latest;
  }
}

function startOver() {
  cards.length = 0;
  rotation = 0;
  wheel.style.removeProperty('--turn');
  showStage(0);
  showPassport();
  byId('visit').hidden = true;
  suggestion.replaceChildren();
  comparison.replaceChildren();
  byId('comparison-panel').hidden = true;
  factorSelect.value = '1'; // Budget is the first comparison proposed to the visitor.
  seeVisit.hidden = true;
  spin.hidden = false;
  spin.textContent = factors[0].action;
  restart.hidden = true;
}

for (const [index, factor] of factors.entries()) {
  factorSelect.add(new Option(factor.label, String(index)));
}
byId('progress').max = factors.length;
startOver();

spin.addEventListener('click', async () => {
  if (spin.getAttribute('aria-disabled') === 'true' || cards.length === factors.length) return;
  const index = cards.length;
  const factor = factors[index];
  const draw = Math.floor(Math.random() * factor.options.length);
  const landed = factor.options[draw];
  const angle = (360 - draw * 360 / factor.options.length) % 360;
  rotation += 720 + (angle - rotation % 360 + 360) % 360;
  spin.setAttribute('aria-disabled', 'true');
  spin.textContent = 'Tirage en cours…';
  restart.disabled = true;
  showStage(index);
  wheel.classList.add('turning');
  wheel.style.setProperty('--turn', `${rotation}deg`);
  // No transitions to await when the visitor has requested reduced motion.
  await Promise.allSettled(wheel.getAnimations().map((animation) => animation.finished));
  wheel.classList.remove('turning');

  cards.push(landed);
  showStage(index, landed);
  showPassport();
  spin.removeAttribute('aria-disabled');
  restart.hidden = false;
  restart.disabled = false;
  status.textContent = `Carte ${cards.length} sur ${factors.length}. ${factor.label} : ${landed.label}. ${landed.detail}`;
  if (cards.length < factors.length) {
    spin.textContent = factors[cards.length].action;
    return;
  }

  byId('visit').hidden = false;
  void showVisit(suggestion, cards);
  seeVisit.hidden = false;
  if (document.activeElement === spin) seeVisit.focus();
  spin.hidden = true;
  status.textContent += ' Ta première exposition est prête.';
});

restart.addEventListener('click', () => {
  startOver();
  spin.focus();
  status.textContent = 'Nouveau carnet. Commence par ton statut social.';
});

byId('compare').addEventListener('click', () => {
  const index = Number(factorSelect.value);
  const factor = factors[index];
  const original = cards[index];
  const alternatives = factor.options.filter((card) => card !== original);
  const replacement = alternatives[Math.floor(Math.random() * alternatives.length)];
  const variant = cards.map((card, position) => position === index ? replacement : card);
  const change = `${factor.label} : ${original.label} → ${replacement.label}`;
  byId('changed-card').textContent = change;
  byId('changed-detail').textContent = replacement.detail;
  byId('comparison-panel').hidden = false;
  void showVisit(comparison, variant);
  status.textContent = `${change}. ${byId('comparison-outcome').textContent} ${comparison.querySelector('a').textContent}.`;
});
