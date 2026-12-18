'use strict';

const els = {
  form: document.querySelector('.filters'),
  q: document.getElementById('q'),
  domain: document.getElementById('domain'),
  count: document.getElementById('count'),
  state: document.getElementById('state'),
  list: document.getElementById('list'),
  template: document.getElementById('card-template'),
  dialog: document.getElementById('details'),
  clearTop: document.getElementById('clear-top'),
};

let all = [];
let lastOpener = null;

async function loadInternships() {
  showState('loading');
  els.list.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch('data/internships.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = await response.json();
    if (!body || !Array.isArray(body.internships)) throw new Error('Invalid internship data');
    all = body.internships;
    fillDomainOptions(all);
    update();
  } catch (error) {
    console.error('Could not load internships:', error.message);
    els.count.textContent = 'Internships could not be loaded';
    showState('error');
  } finally {
    els.list.setAttribute('aria-busy', 'false');
  }
}

function fillDomainOptions(list) {
  const first = els.domain.options[0];
  els.domain.replaceChildren(first);
  for (const domain of Board.uniqueValues(list, 'domain')) {
    els.domain.add(new Option(domain, domain));
  }
}

function currentFilters() {
  return {
    query: els.q.value,
    domain: els.domain.value,
    mode: els.form.elements.mode.value,
  };
}

function update() {
  const shown = Board.filterInternships(all, currentFilters());
  els.count.textContent = Board.countLabel(shown.length);
  if (shown.length === 0) {
    showState('empty');
    return;
  }
  showState(null);
  render(shown);
}

function showState(state) {
  els.state.hidden = state === null;
  els.state.replaceChildren();
  if (state === null) return;

  const title = document.createElement('p');
  title.className = 'state-title';
  const message = document.createElement('p');
  message.className = 'state-message';

  if (state === 'loading') {
    title.textContent = 'Loading opportunities…';
    message.textContent = 'Please wait while we bring the internships together.';
  } else if (state === 'empty') {
    title.textContent = 'No internships found';
    message.textContent = 'Try another search or clear your filters to see all opportunities.';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'state-action';
    button.textContent = 'Clear all filters';
    button.addEventListener('click', clearFilters);
    els.state.append(title, message, button);
    return;
  } else {
    title.textContent = 'We couldn’t load the internships';
    message.textContent = 'Check your connection or try loading the records again.';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'state-action';
    button.textContent = 'Try again';
    button.addEventListener('click', loadInternships);
    els.state.append(title, message, button);
    return;
  }
  els.state.append(title, message);
}

function setText(parent, selector, value) {
  const target = parent.querySelector(selector);
  if (target) target.textContent = value == null ? '' : String(value);
}

function render(list) {
  const fragment = document.createDocumentFragment();
  for (const internship of list) {
    const card = els.template.content.firstElementChild.cloneNode(true);
    setText(card, '[data-field="domain"]', internship.domain);
    setText(card, '[data-field="mode"]', internship.mode);
    setText(card, '[data-field="title"]', internship.title);
    setText(card, '[data-field="organisation"]', internship.company || internship.organisation || 'Tarang Learning Collective');
    setText(card, '[data-field="location"]', internship.location);
    setText(card, '[data-field="openings"]', internship.openings);
    setText(card, '[data-field="applyBy"]', internship.applyBy || internship.apply_by || internship.deadline || 'See details');

    const skillList = card.querySelector('[data-field="skills"]');
    for (const skill of (Array.isArray(internship.skills) ? internship.skills : [])) {
      const chip = document.createElement('li');
      chip.textContent = skill;
      skillList.append(chip);
    }

    const button = card.querySelector('.details-btn');
    button.setAttribute('aria-label', `View details for ${internship.title}`);
    button.addEventListener('click', () => openDetails(internship, button));
    fragment.append(card);
  }
  els.list.replaceChildren(fragment);
}

function openDetails(internship, opener) {
  lastOpener = opener;
  setText(els.dialog, '#dialog-title', internship.title);
  setText(els.dialog, '#dialog-org', internship.company || internship.organisation || 'Tarang Learning Collective');
  setText(els.dialog, '#dialog-description', internship.description || internship.summary || 'Explore this opportunity and develop practical experience.');
  setText(els.dialog, '#dialog-responsibilities', internship.responsibilities || internship.roleDetails || internship.description || 'Work with the team on practical learning projects.');
  setText(els.dialog, '#dialog-location', internship.location);
  setText(els.dialog, '#dialog-openings', internship.openings);
  setText(els.dialog, '#dialog-date', internship.applyBy || internship.apply_by || internship.deadline || 'See details');

  const tags = document.getElementById('dialog-tags');
  tags.replaceChildren();
  [internship.domain, internship.mode].filter(Boolean).forEach((value) => {
    const tag = document.createElement('span');
    tag.textContent = value;
    tags.append(tag);
  });

  const skills = document.getElementById('dialog-skills');
  skills.replaceChildren();
  (Array.isArray(internship.skills) ? internship.skills : []).forEach((skill) => {
    const item = document.createElement('li');
    item.textContent = skill;
    skills.append(item);
  });

  els.dialog.showModal();
  document.getElementById('dialog-close').focus();
}

function closeDialog() {
  if (els.dialog.open) els.dialog.close();
}

function clearFilters() {
  els.form.reset();
  update();
  els.q.focus();
}

els.q.addEventListener('input', update);
els.form.addEventListener('change', update);
els.form.addEventListener('reset', () => requestAnimationFrame(update));
document.getElementById('dialog-close').addEventListener('click', closeDialog);
document.getElementById('dialog-done').addEventListener('click', closeDialog);
els.dialog.addEventListener('click', (event) => {
  if (event.target === els.dialog) closeDialog();
});
els.dialog.addEventListener('close', () => {
  if (lastOpener && document.contains(lastOpener)) lastOpener.focus();
});
els.clearTop.addEventListener('click', () => {
  // Native reset occurs after the click event; the reset listener refreshes the results.
});

loadInternships();
