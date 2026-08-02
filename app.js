import { bodyParts, getBodyPart } from './data/exercises.js';
import { getDiagram } from './js/diagrams.js';
import {
  addLog,
  clearLogs,
  deleteLog,
  getLogs,
  getLogsForExercise,
} from './js/storage.js';

const state = {
  bodyPartId: bodyParts[0].id,
  exerciseId: bodyParts[0].exercises[0].id,
};

const els = {
  bodyTabs: document.getElementById('bodyTabs'),
  panelTitle: document.getElementById('panelTitle'),
  panelSubtitle: document.getElementById('panelSubtitle'),
  exerciseList: document.getElementById('exerciseList'),
  exerciseDetail: document.getElementById('exerciseDetail'),
  historyToggle: document.getElementById('historyToggle'),
  historyDrawer: document.getElementById('historyDrawer'),
  historyClose: document.getElementById('historyClose'),
  historyList: document.getElementById('historyList'),
  historyFilter: document.getElementById('historyFilter'),
  clearHistory: document.getElementById('clearHistory'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  toast: document.getElementById('toast'),
};

function currentPart() {
  return getBodyPart(state.bodyPartId);
}

function currentExercise() {
  const part = currentPart();
  return part.exercises.find((ex) => ex.id === state.exerciseId) ?? part.exercises[0];
}

function formatTimestamp(iso) {
  const date = new Date(iso);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    els.toast.classList.remove('is-visible');
  }, 2200);
}

function renderTabs() {
  els.bodyTabs.innerHTML = bodyParts
    .map(
      (part) => `
      <button
        type="button"
        class="body-tab${part.id === state.bodyPartId ? ' is-active' : ''}"
        role="tab"
        aria-selected="${part.id === state.bodyPartId}"
        data-body-part="${part.id}"
      >
        ${part.label}
      </button>`
    )
    .join('');
}

function renderExerciseList() {
  const part = currentPart();
  els.exerciseList.innerHTML = part.exercises
    .map(
      (ex) => `
      <li>
        <button
          type="button"
          class="exercise-item${ex.id === state.exerciseId ? ' is-active' : ''}"
          role="option"
          aria-selected="${ex.id === state.exerciseId}"
          data-exercise-id="${ex.id}"
        >
          <span class="exercise-item-name">${ex.name}</span>
          <span class="exercise-item-meta">${ex.equipment}</span>
        </button>
      </li>`
    )
    .join('');
}

function renderRecentForExercise(exerciseId) {
  const logs = getLogsForExercise(exerciseId).slice(0, 5);
  if (!logs.length) {
    return `<p class="empty-note">No sets logged yet for this exercise.</p>`;
  }

  return `
    <ul class="recent-logs">
      ${logs
        .map(
          (log) => `
        <li>
          <span class="recent-stats">${log.reps} reps · ${log.weight} lb</span>
          <time datetime="${log.timestamp}">${formatTimestamp(log.timestamp)}</time>
        </li>`
        )
        .join('')}
    </ul>`;
}

function renderDetail() {
  const part = currentPart();
  const exercise = currentExercise();
  state.exerciseId = exercise.id;

  els.panelTitle.textContent = part.label;
  els.panelSubtitle.textContent = part.subtitle;

  els.exerciseDetail.innerHTML = `
    <div class="detail-top">
      <div>
        <p class="detail-kicker">${part.label}</p>
        <h2 class="detail-title">${exercise.name}</h2>
        <p class="detail-equipment">${exercise.equipment}</p>
      </div>
      <p class="detail-tip">${exercise.tip}</p>
    </div>

    <div class="media-grid">
      <figure class="diagram-block">
        <figcaption>Form diagram</figcaption>
        <div class="diagram-frame">${getDiagram(exercise.diagram)}</div>
      </figure>
      <figure class="video-block">
        <figcaption>Instructional video</figcaption>
        <div class="video-frame">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${exercise.videoId}"
            title="${exercise.name} instructional video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy"
          ></iframe>
        </div>
      </figure>
    </div>

    <section class="steps-block">
      <h3>Step-by-step</h3>
      <ol>
        ${exercise.steps.map((step) => `<li>${step}</li>`).join('')}
      </ol>
    </section>

    <section class="log-block">
      <h3>Log this set</h3>
      <form class="log-form" id="logForm">
        <label>
          Repetitions
          <input type="number" name="reps" min="1" max="999" step="1" required placeholder="12" />
        </label>
        <label>
          Weight (lb)
          <input type="number" name="weight" min="0" max="2000" step="0.5" required placeholder="0" />
        </label>
        <button type="submit" class="primary-btn">Save set</button>
      </form>
      <p class="form-note">Saved locally with a timestamp. Use 0 lb for bodyweight moves.</p>
      <div class="recent-block">
        <h4>Recent for ${exercise.name}</h4>
        <div id="exerciseRecent">${renderRecentForExercise(exercise.id)}</div>
      </div>
    </section>
  `;

  const form = document.getElementById('logForm');
  form?.addEventListener('submit', onLogSubmit);
}

function onLogSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const reps = Number(data.get('reps'));
  const weight = Number(data.get('weight'));

  if (!Number.isFinite(reps) || reps < 1 || !Number.isFinite(weight) || weight < 0) {
    showToast('Enter valid reps and weight.');
    return;
  }

  const exercise = currentExercise();
  addLog({
    exerciseId: exercise.id,
    exerciseName: exercise.name,
    bodyPart: state.bodyPartId,
    reps,
    weight,
  });

  form.reset();
  const recent = document.getElementById('exerciseRecent');
  if (recent) recent.innerHTML = renderRecentForExercise(exercise.id);
  renderHistory();
  showToast(`Logged ${reps} × ${weight} lb`);
}

function populateHistoryFilter() {
  const options = [
    `<option value="all">All body parts</option>`,
    ...bodyParts.map((part) => `<option value="${part.id}">${part.label}</option>`),
  ];
  els.historyFilter.innerHTML = options.join('');
}

function renderHistory() {
  const filter = els.historyFilter.value || 'all';
  const logs = getLogs().filter((log) => filter === 'all' || log.bodyPart === filter);

  if (!logs.length) {
    els.historyList.innerHTML = `<li class="history-empty">No logged sets yet. Save a set from any exercise.</li>`;
    return;
  }

  els.historyList.innerHTML = logs
    .map((log) => {
      const partLabel = getBodyPart(log.bodyPart).label;
      return `
        <li class="history-item">
          <div>
            <p class="history-title">${log.exerciseName}</p>
            <p class="history-meta">${partLabel} · ${log.reps} reps · ${log.weight} lb</p>
            <time datetime="${log.timestamp}">${formatTimestamp(log.timestamp)}</time>
          </div>
          <button type="button" class="text-btn" data-delete-log="${log.id}">Delete</button>
        </li>`;
    })
    .join('');
}

function setDrawerOpen(open) {
  els.historyDrawer.classList.toggle('is-open', open);
  els.historyDrawer.setAttribute('aria-hidden', String(!open));
  els.historyToggle.setAttribute('aria-expanded', String(open));
  els.drawerBackdrop.hidden = !open;
  document.body.classList.toggle('drawer-open', open);
}

function selectBodyPart(id) {
  state.bodyPartId = id;
  state.exerciseId = getBodyPart(id).exercises[0].id;
  renderTabs();
  renderExerciseList();
  renderDetail();
}

function selectExercise(id) {
  state.exerciseId = id;
  renderExerciseList();
  renderDetail();
}

function bindEvents() {
  els.bodyTabs.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-body-part]');
    if (!btn) return;
    selectBodyPart(btn.dataset.bodyPart);
  });

  els.exerciseList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-exercise-id]');
    if (!btn) return;
    selectExercise(btn.dataset.exerciseId);
  });

  els.historyToggle.addEventListener('click', () => {
    const open = !els.historyDrawer.classList.contains('is-open');
    if (open) renderHistory();
    setDrawerOpen(open);
  });

  els.historyClose.addEventListener('click', () => setDrawerOpen(false));
  els.drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

  els.historyFilter.addEventListener('change', renderHistory);

  els.clearHistory.addEventListener('click', () => {
    if (!getLogs().length) return;
    if (window.confirm('Clear all logged sets? This cannot be undone.')) {
      clearLogs();
      renderHistory();
      renderDetail();
      showToast('History cleared');
    }
  });

  els.historyList.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-delete-log]');
    if (!btn) return;
    deleteLog(btn.dataset.deleteLog);
    renderHistory();
    const recent = document.getElementById('exerciseRecent');
    if (recent) recent.innerHTML = renderRecentForExercise(state.exerciseId);
    showToast('Set deleted');
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setDrawerOpen(false);
  });
}

function init() {
  populateHistoryFilter();
  renderTabs();
  renderExerciseList();
  renderDetail();
  renderHistory();
  bindEvents();
}

init();
