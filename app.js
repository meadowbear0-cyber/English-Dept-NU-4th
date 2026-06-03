/* ══════════════════════════════════════
   NU English 4th Year — Exam Prep
   app.js
══════════════════════════════════════ */

// ── TAB SWITCHING ──────────────────────────────
function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + id).classList.add('active');
  // Mobile: scroll active tab button into view
  btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  // Mobile: scroll page to top of content
  if (window.innerWidth < 769) {
    const main = document.querySelector('main');
    if (main) main.scrollTop = 0;
    window.scrollTo({ top: document.querySelector('.tabs-bar').offsetTop, behavior: 'smooth' });
  }
}

// ── ACCORDION ─────────────────────────────────
function toggleQA(btn) {
  btn.closest('.qa-item').classList.toggle('open');
}

// ── PROGRESS TRACKER ──────────────────────────
const papers = [
  {
    id: 'p1', title: 'Nineteenth Century Novel', code: '241101',
    items: [
      'Pride and Prejudice — themes',
      'Pride and Prejudice — characters',
      'A Tale of Two Cities',
      'Jane Eyre',
      "Tess of the d'Urbervilles",
      'Practice essay written'
    ]
  },
  {
    id: 'p2', title: '20th Century Poetry', code: '241103',
    items: [
      'Yeats — all 4 poems',
      'T.S. Eliot — Prufrock',
      'T.S. Eliot — Waste Land',
      'Dylan Thomas — Poem in October',
      'Sylvia Plath — all 4 poems',
      'Critical appreciation practiced'
    ]
  },
  {
    id: 'p3', title: 'Modern Drama', code: '241105',
    items: [
      'The Importance of Being Earnest',
      'Waiting for Godot — Absurdism',
      'The Caretaker',
      'Look Back in Anger',
      'Theatre movements notes',
      'Practice essay written'
    ]
  },
  {
    id: 'p4', title: '20th Century Novel', code: '241107',
    items: [
      'Heart of Darkness',
      'A Passage to India',
      'To the Lighthouse',
      'Sons and Lovers',
      'The Grass is Singing',
      'Practice essay written'
    ]
  },
  {
    id: 'p5', title: 'American Poetry', code: '241109',
    items: [
      'Emily Dickinson — 3 poems',
      'Walt Whitman — 2 poems',
      'Robert Frost — 7 poems',
      'Langston Hughes — 4 poems',
      'Harlem Renaissance notes',
      'Practice essay written'
    ]
  },
  {
    id: 'p6', title: 'American Fiction & Drama', code: '241111',
    items: [
      'Young Goodman Brown',
      'The Hairy Ape',
      'The Sun Also Rises',
      'Seize the Day',
      'Beloved',
      'Practice essay written'
    ]
  },
  {
    id: 'p7', title: 'Classics in Translation', code: '241113',
    items: [
      'Iliad — key episodes',
      'Agamemnon',
      'Medea',
      'The Frogs',
      'Hippolytus',
      'Greek tragedy terms memorised'
    ]
  },
  {
    id: 'p8', title: 'Literary Criticism', code: '241115',
    items: [
      'Arnold — The Study of Poetry',
      'Eliot — The Metaphysical Poets',
      'Said — Culture & Imperialism intro',
      'Eagleton — The Rise of English',
      'All key terms defined',
      'Practice essay written'
    ]
  },
  {
    id: 'p9', title: 'Continental Literature', code: '241117',
    items: [
      'Metamorphosis (Kafka)',
      'The Outsider (Camus)',
      'Mother Courage (Brecht)',
      "A Doll's House (Ibsen)",
      'Crime and Punishment (Dostoyevsky)',
      'Practice essay written'
    ]
  }
];

function loadState() {
  try { return JSON.parse(localStorage.getItem('nu_eng_tracker') || '{}'); }
  catch { return {}; }
}

function saveState(state) {
  try { localStorage.setItem('nu_eng_tracker', JSON.stringify(state)); }
  catch (e) { console.warn('Storage unavailable:', e); }
}

function toggleCheck(paperId, idx, checkbox) {
  const state = loadState();
  state[paperId + '_' + idx] = checkbox.checked;
  saveState(state);
  // just update bar without full re-render to keep checkboxes stable
  updateBar(paperId);
  const label = checkbox.closest('.progress-check');
  label.classList.toggle('done', checkbox.checked);
}

function updateBar(paperId) {
  const state = loadState();
  const paper = papers.find(p => p.id === paperId);
  if (!paper) return;
  const done = paper.items.filter((_, i) => state[paper.id + '_' + i]).length;
  const pct  = Math.round((done / paper.items.length) * 100);
  const fill  = document.getElementById('bar-fill-' + paperId);
  const pctEl = document.getElementById('bar-pct-'  + paperId);
  const subEl = document.getElementById('bar-sub-'  + paperId);
  if (fill)  fill.style.width  = pct + '%';
  if (pctEl) pctEl.textContent = pct + '%';
  if (subEl) subEl.textContent = paper.code + ' · ' + done + '/' + paper.items.length + ' tasks';
}

function renderTracker() {
  const state = loadState();
  const grid  = document.getElementById('progressGrid');
  if (!grid) return;
  grid.innerHTML = '';

  papers.forEach(p => {
    const done = p.items.filter((_, i) => state[p.id + '_' + i]).length;
    const pct  = Math.round((done / p.items.length) * 100);

    const card = document.createElement('div');
    card.className = 'progress-card';
    card.innerHTML = `
      <div class="progress-card-title">${p.title}</div>
      <div class="progress-card-sub" id="bar-sub-${p.id}">${p.code} &nbsp;·&nbsp; ${done}/${p.items.length} tasks</div>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" id="bar-fill-${p.id}" style="width:${pct}%"></div>
      </div>
      <div class="progress-pct" id="bar-pct-${p.id}">${pct}%</div>
      <div class="progress-checkboxes">
        ${p.items.map((item, i) => {
          const checked   = state[p.id + '_' + i] ? 'checked' : '';
          const doneClass = state[p.id + '_' + i] ? 'done' : '';
          return `<label class="progress-check ${doneClass}">
            <input type="checkbox" ${checked}
              onchange="toggleCheck('${p.id}', ${i}, this)">
            ${item}
          </label>`;
        }).join('')}
      </div>`;
    grid.appendChild(card);
  });
}

// Run on load
document.addEventListener('DOMContentLoaded', renderTracker);
