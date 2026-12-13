// State
const STORAGE_KEY = 'c_time_complexity_trainer_v1';
let state = {
  difficulty: 'all',
  topic: 'all',
  currentIndex: 0,
  answers: {}, // { [questionId]: selectedOptionIndex }
  streak: 0
};

// Load saved progress
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.answers = parsed.answers || {};
      state.streak = parsed.streak || 0;
    }
  } catch (e) {
    // ignore storage errors
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      answers: state.answers,
      streak: state.streak
    }));
  } catch (e) {
    // ignore storage errors
  }
}

// Filtered list
function getFilteredQuestions() {
  return QUESTIONS.filter(q => {
    const diffMatch = state.difficulty === 'all' || q.difficulty === state.difficulty;
    const topicMatch = state.topic === 'all' || q.topic === state.topic;
    return diffMatch && topicMatch;
  });
}

// Lightweight C Syntax Highlighter (offline-safe, HTML-escaped)
function highlightC(code) {
  let esc = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Tokenize comments and strings first using placeholders
  const placeholders = [];
  const putToken = (html) => {
    const idx = placeholders.length;
    placeholders.push(html);
    return `@@TOK_${idx}@@`;
  };

  esc = esc.replace(/(\/\*[\s\S]*?\*\/|\/\/.*$)/gm, m => putToken(`<span class="tok-com">${m}</span>`));
  esc = esc.replace(/("(?:\\.|[^"\\])*")/g, m => putToken(`<span class="tok-str">${m}</span>`));
  esc = esc.replace(/(#\s*\w+(?:\s+&lt;[^&]+&gt;)?)/g, m => putToken(`<span class="tok-kw">${m}</span>`));

  // Keywords, types, numbers, functions
  esc = esc.replace(/\b(for|while|do|if|else|return|break|continue)\b/g, '<span class="tok-kw">$1</span>');
  esc = esc.replace(/\b(int|char|void|double|float|long)\b/g, '<span class="tok-type">$1</span>');
  esc = esc.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  esc = esc.replace(/\b([a-zA-Z_]\w*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');

  // Restore placeholders
  esc = esc.replace(/@@TOK_(\d+)@@/g, (_, idx) => placeholders[Number(idx)]);
  return esc;
}

// DOM Elements
const elScore = document.getElementById('stat-score');
const elStreak = document.getElementById('stat-streak');
const elProgressFill = document.getElementById('progress-fill');
const elQNumber = document.getElementById('q-number');
const elQDiffBadge = document.getElementById('q-diff-badge');
const elQTopicBadge = document.getElementById('q-topic-badge');
const elQCode = document.getElementById('q-code');
const elHintBox = document.getElementById('q-hint-box');
const elHintText = document.getElementById('q-hint-text');
const elBtnHint = document.getElementById('btn-hint');
const elOptionsList = document.getElementById('options-list');
const elExpPanel = document.getElementById('explanation-panel');
const elVerdict = document.getElementById('verdict-banner');
const elExpSteps = document.getElementById('exp-steps');
const elExpTrap = document.getElementById('exp-trap-text');
const elExpRule = document.getElementById('exp-rule-text');
const elBtnPrev = document.getElementById('btn-prev');
const elBtnNext = document.getElementById('btn-next');
const elGrid = document.getElementById('question-grid');
const elTopicFilter = document.getElementById('topic-filter');
const elModal = document.getElementById('cheatsheet-modal');

function updateStats() {
  const answeredIds = Object.keys(state.answers);
  let correctCount = 0;
  for (const idStr of answeredIds) {
    const q = QUESTIONS.find(item => item.id === Number(idStr));
    if (q && state.answers[idStr] === q.answerIndex) {
      correctCount++;
    }
  }
  elScore.textContent = `${correctCount} / ${answeredIds.length}`;
  elStreak.textContent = state.streak;

  const pct = Math.round((answeredIds.length / QUESTIONS.length) * 100);
  elProgressFill.style.width = `${pct}%`;
}

function renderGrid(filtered) {
  elGrid.innerHTML = '';
  filtered.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.textContent = q.id;
    if (idx === state.currentIndex) btn.classList.add('active');

    const userAns = state.answers[q.id];
    if (userAns !== undefined) {
      btn.classList.add(userAns === q.answerIndex ? 'status-correct' : 'status-wrong');
    }

    btn.addEventListener('click', () => {
      state.currentIndex = idx;
      render();
    });
    elGrid.appendChild(btn);
  });
}

function render() {
  const filtered = getFilteredQuestions();
  updateStats();

  if (filtered.length === 0) {
    elQNumber.textContent = 'No matching questions';
    elQCode.textContent = '// Try changing your difficulty or topic filter.';
    elOptionsList.innerHTML = '';
    elExpPanel.classList.add('hidden');
    elGrid.innerHTML = '';
    elBtnPrev.disabled = true;
    elBtnNext.disabled = true;
    return;
  }

  if (state.currentIndex >= filtered.length) {
    state.currentIndex = 0;
  }

  const q = filtered[state.currentIndex];
  const userAns = state.answers[q.id];
  const isAnswered = userAns !== undefined;

  elQNumber.textContent = `Question ${state.currentIndex + 1} of ${filtered.length} (#${q.id})`;
  elQDiffBadge.textContent = q.difficulty;
  elQDiffBadge.className = `badge badge-${q.difficulty}`;
  elQTopicBadge.textContent = q.topic;

  elQCode.innerHTML = highlightC(q.code);

  // Hint reset
  elHintBox.classList.add('hidden');
  elHintText.textContent = q.hint;
  elBtnHint.textContent = 'Show Hint';
  elBtnHint.disabled = isAnswered;

  // Options
  elOptionsList.innerHTML = '';
  const keys = ['1', '2', '3', '4'];
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.disabled = isAnswered;

    if (isAnswered) {
      if (idx === q.answerIndex) {
        btn.classList.add('correct');
      } else if (idx === userAns) {
        btn.classList.add('wrong');
      }
    }

    btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectOption(idx));
    elOptionsList.appendChild(btn);
  });

  // Explanation
  if (isAnswered) {
    const correct = userAns === q.answerIndex;
    elVerdict.className = `verdict-banner ${correct ? 'ok' : 'bad'}`;
    elVerdict.textContent = correct
      ? `Correct! Answer: ${q.options[q.answerIndex]}`
      : `Incorrect — You picked ${q.options[userAns]}. Correct Answer: ${q.options[q.answerIndex]}`;
    elExpSteps.innerHTML = q.stepsHtml;
    elExpTrap.textContent = q.trap;
    elExpRule.textContent = q.rule;
    elExpPanel.classList.remove('hidden');
  } else {
    elExpPanel.classList.add('hidden');
  }

  elBtnPrev.disabled = state.currentIndex === 0;
  elBtnNext.disabled = state.currentIndex === filtered.length - 1;

  renderGrid(filtered);
}

function selectOption(optionIdx) {
  const filtered = getFilteredQuestions();
  const q = filtered[state.currentIndex];
  if (!q || state.answers[q.id] !== undefined) return;

  state.answers[q.id] = optionIdx;
  if (optionIdx === q.answerIndex) {
    state.streak += 1;
  } else {
    state.streak = 0;
  }
  saveState();
  render();
}

// Event Listeners
document.querySelectorAll('#difficulty-filters .filter-pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#difficulty-filters .filter-pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.difficulty = btn.dataset.diff;
    state.currentIndex = 0;
    render();
  });
});

elTopicFilter.addEventListener('change', (e) => {
  state.topic = e.target.value;
  state.currentIndex = 0;
  render();
});

elBtnHint.addEventListener('click', () => {
  const hidden = elHintBox.classList.toggle('hidden');
  elBtnHint.textContent = hidden ? 'Show Hint' : 'Hide Hint';
});

elBtnPrev.addEventListener('click', () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    render();
  }
});

elBtnNext.addEventListener('click', () => {
  const filtered = getFilteredQuestions();
  if (state.currentIndex < filtered.length - 1) {
    state.currentIndex++;
    render();
  }
});

document.getElementById('btn-reset').addEventListener('click', () => {
  state.answers = {};
  state.streak = 0;
  saveState();
  render();
});

document.getElementById('btn-cheatsheet').addEventListener('click', () => {
  elModal.classList.remove('hidden');
});
document.getElementById('btn-close-modal').addEventListener('click', () => {
  elModal.classList.add('hidden');
});
document.getElementById('modal-backdrop').addEventListener('click', () => {
  elModal.classList.add('hidden');
});

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
  if (!elModal.classList.contains('hidden')) {
    if (e.key === 'Escape') elModal.classList.add('hidden');
    return;
  }
  if (['1', '2', '3', '4'].includes(e.key)) {
    selectOption(Number(e.key) - 1);
  } else if (e.key === 'ArrowRight') {
    elBtnNext.click();
  } else if (e.key === 'ArrowLeft') {
    elBtnPrev.click();
  }
});

loadState();
render();
