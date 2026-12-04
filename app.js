
const intro = document.getElementById("intro");
const confirmation = document.getElementById("confirmation");
const welcome = document.getElementById("welcome");
const dashboard = document.getElementById("dashboard");
const studySection = document.getElementById("studySection");

const themeToggle = document.getElementById("themeToggle");
const soundToggle = document.getElementById("soundToggle");

let soundEnabled = true;

// THEME SETTINGS

const savedTheme = localStorage.getItem("introverted-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.textContent = "🌙";
} else {
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const isLight = document.body.classList.contains("light");

  localStorage.setItem(
    "introverted-theme",
    isLight ? "light" : "dark"
  );

  themeToggle.textContent = isLight ? "🌙" : "☀️";
});

// SOUND EFFECT

function playChime() {
  if (!soundEnabled) return;

  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return;

  const audio = new AudioContext();

  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.07,
      audio.currentTime + 0.1 + index * 0.08
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audio.currentTime + 1.2
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(audio.currentTime);
    oscillator.stop(audio.currentTime + 1.3);
  });

  setTimeout(() => audio.close(), 1800);
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  soundToggle.textContent = soundEnabled
    ? "🔊 Sound On"
    : "🔇 Sound Off";

  if (soundEnabled) playChime();
});

// PARTICLES

const particles = document.getElementById("particles");

for (let i = 0; i < 45; i++) {
  const particle = document.createElement("span");

  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDuration =
    5 + Math.random() * 9 + "s";
  particle.style.animationDelay =
    Math.random() * 8 + "s";
  particle.style.opacity = Math.random();

  particles.appendChild(particle);
}

// SCREEN NAVIGATION

function showScreen(screen) {
  intro.classList.add("hidden");
  confirmation.classList.add("hidden");
  welcome.classList.add("hidden");
  dashboard.classList.add("hidden");
  studySection.classList.add("hidden");

  screen.classList.remove("hidden");

  updateBottomNavigation(screen);
}

// UPDATE ACTIVE BOTTOM NAVIGATION

function updateBottomNavigation(screen) {
  const activeFeature =
    screen === dashboard ? "Home" :
    screen === studySection ? "Study" : "";

  document.querySelectorAll(".bottom-nav [data-feature]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.feature === activeFeature
      );
    });
}

// ENTER INTRO → YES/NO SCREEN

function enterConfirmation() {
  showScreen(confirmation);
}

document.getElementById("enterBtn").addEventListener("click", () => {
  playChime();
  enterConfirmation();
});

document.getElementById("skipBtn").addEventListener("click", () => {
  enterConfirmation();
});

// YES → LOGIN / SIGNUP / GUEST

document.getElementById("yesBtn").addEventListener("click", () => {
  playChime();
  showScreen(welcome);
});

// NO → BACK TO INTRO

document.getElementById("noBtn").addEventListener("click", () => {
  showScreen(intro);
});

// LOGIN AND SIGNUP PLACEHOLDERS

document.getElementById("loginBtn").addEventListener("click", () => {
  alert("Login system will be added in the next development stage.");
});

document.getElementById("signupBtn").addEventListener("click", () => {
  alert("Account registration will be added in the next development stage.");
});

// GUEST MODE

document.getElementById("guestBtn").addEventListener("click", () => {
  localStorage.setItem("introverted-mode", "guest");
  showScreen(dashboard);
});

// FEATURE NAVIGATION
// Works for both dashboard and Study Corner navigation.

document.querySelectorAll("[data-feature]").forEach(button => {
  button.addEventListener("click", () => {
    const feature = button.dataset.feature;

    if (feature === "Home") {
      showScreen(dashboard);
      return;
    }

    if (feature === "Study") {
      showScreen(studySection);
      return;
    }

    alert(feature + " is coming soon!");
  });
});

// LOOPAI BUTTON

document.getElementById("aiButton").addEventListener("click", () => {
  alert("LoopAI is coming soon!");
});

// LOOP POINTS DISPLAY

const loopPoints = document.getElementById("loopPoints");
const achievementCount = document.getElementById("achievementCount");

function updateDashboardStats() {
  if (loopPoints) {
    loopPoints.textContent =
      localStorage.getItem("introverted-points") || "0";
  }

  if (achievementCount) {
    achievementCount.textContent =
      localStorage.getItem("introverted-achievements") || "0";
  }
}

updateDashboardStats();


// ======================================
// STUDY CORNER — WORKING TOOLS
// ======================================

const studyWorkspace = document.getElementById("studyWorkspace");

const studyStorage = {
  flashcards: "introverted-flashcards",
  notes: "introverted-notes",
  materials: "introverted-materials"
};

function loadStudyData(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveStudyData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

let currentFlashcard = 0;
let flashcardFlipped = false;
let editingFlashcard = null;
let editingNote = null;
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizQuestions = [
  {
    question: "What does CPU stand for?",
    choices: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Control Processing User"
    ],
    answer: 0
  },
  {
    question: "Which device is used to type text?",
    choices: ["Monitor", "Keyboard", "Speaker", "Printer"],
    answer: 1
  },
  {
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Transfer Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Making Language"
    ],
    answer: 0
  },
  {
    question: "Which one is an example of an operating system?",
    choices: ["Google Chrome", "Windows", "HTML", "Facebook"],
    answer: 1
  },
  {
    question: "What is the main function of RAM?",
    choices: [
      "Permanent file storage",
      "Temporary working memory",
      "Printing documents",
      "Connecting to Wi-Fi"
    ],
    answer: 1
  }
];

// OPEN A STUDY TOOL
document.querySelectorAll("[data-study-tool]").forEach(button => {
  button.addEventListener("click", () => {
    openStudyTool(button.dataset.studyTool);
  });
});

function openStudyTool(tool) {
  currentFlashcard = 0;
  flashcardFlipped = false;
  editingFlashcard = null;
  editingNote = null;

  if (tool === "flashcards") renderFlashcards();
  if (tool === "notes") renderNotes();
  if (tool === "quiz") startQuiz();
  if (tool === "materials") renderMaterials();
}

// ======================================
// FLASHCARDS
// ======================================

function renderFlashcards() {
  const cards = loadStudyData(studyStorage.flashcards);
  const card = cards[currentFlashcard];

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>🗂️ STUDY TOOL</span>
      <h2>My Flashcards</h2>
      <p>Create cards, review them, and test your memory.</p>
    </div>

    <form id="flashcardForm" class="study-form">
      <label for="flashQuestion">Question / Front</label>
      <input id="flashQuestion" required maxlength="180"
        placeholder="Write your question..."
        value="${editingFlashcard !== null ? safeText(cards.find(c => c.id === editingFlashcard)?.question || "") : ""}">

      <label for="flashAnswer">Answer / Back</label>
      <textarea id="flashAnswer" required maxlength="1000"
        placeholder="Write the answer...">${editingFlashcard !== null ? safeText(cards.find(c => c.id === editingFlashcard)?.answer || "") : ""}</textarea>

      <button class="study-action primary-action" type="submit">
        ${editingFlashcard !== null ? "Update Flashcard" : "＋ Add Flashcard"}
      </button>
      ${editingFlashcard !== null ? `<button class="study-action subtle-action" type="button" data-action="cancel-flash-edit">Cancel</button>` : ""}
    </form>

    <div class="study-divider"></div>

    <h3>Review Cards (${cards.length})</h3>

    ${cards.length ? `
      <div class="flashcard-review">
        <small> CARD ${currentFlashcard + 1} OF ${cards.length}</small>
        <button class="flashcard-face" type="button" data-action="flip-card">
          <span>${flashcardFlipped ? "ANSWER" : "QUESTION"}</span>
          <strong>${safeText(flashcardFlipped ? card.answer : card.question)}</strong>
          <small>Tap to flip</small>
        </button>

        <div class="study-button-row">
          <button class="study-action subtle-action" data-action="previous-card" ${currentFlashcard === 0 ? "disabled" : ""}>← Previous</button>
          <button class="study-action primary-action" data-action="next-card">Next →</button>
        </div>
      </div>

      <div class="study-list">
        ${cards.map(item => `
          <div class="study-list-item">
            <div>
              <strong>${safeText(item.question)}</strong>
              <small>${safeText(item.answer)}</small>
            </div>
            <div class="study-mini-actions">
              <button type="button" data-action="edit-flashcard" data-id="${item.id}">Edit</button>
              <button type="button" data-action="delete-flashcard" data-id="${item.id}">Delete</button>
            </div>
          </div>
        `).join("")}
      </div>
    ` : `<p class="study-empty-message">No flashcards yet. Create your first one above! 🌷</p>`}
  `;
}

// ======================================
// MY NOTES
// ======================================

function renderNotes(search = "") {
  const notes = loadStudyData(studyStorage.notes);
  const filtered = notes.filter(note =>
    (note.title + " " + note.content).toLowerCase().includes(search.toLowerCase())
  );
  const selected = editingNote !== null ? notes.find(n => n.id === editingNote) : null;

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>📝 STUDY TOOL</span>
      <h2>My Notes</h2>
      <p>Your ideas and lessons, saved in one place.</p>
    </div>

    <form id="noteForm" class="study-form">
      <label for="noteTitle">Note title</label>
      <input id="noteTitle" maxlength="100" required
        placeholder="Example: Introduction to Programming"
        value="${safeText(selected?.title || "")}">

      <label for="noteContent">Your notes</label>
      <textarea id="noteContent" rows="6" maxlength="10000" required
        placeholder="Write your notes here...">${safeText(selected?.content || "")}</textarea>

      <button class="study-action primary-action" type="submit">
        ${selected ? "Save Changes" : "＋ Save Note"}
      </button>
      ${selected ? `<button class="study-action subtle-action" type="button" data-action="cancel-note-edit">Cancel</button>` : ""}
    </form>

    <div class="study-divider"></div>

    <h3>Saved Notes (${notes.length})</h3>
    <input id="noteSearch" class="study-search" placeholder="🔎 Search your notes..." value="${safeText(search)}">

    <div class="study-list">
      ${filtered.length ? filtered.map(note => `
        <div class="study-list-item note-item">
          <div>
            <strong>${safeText(note.title)}</strong>
            <small>${safeText(note.content)}</small>
          </div>
          <div class="study-mini-actions">
            <button type="button" data-action="edit-note" data-id="${note.id}">Edit</button>
            <button type="button" data-action="delete-note" data-id="${note.id}">Delete</button>
          </div>
        </div>
      `).join("") : `<p class="study-empty-message">No matching notes found.</p>`}
    </div>
  `;
}

// ======================================
// QUICK QUIZ
// ======================================

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  renderQuiz();
}

function renderQuiz() {
  if (quizIndex >= quizQuestions.length) {
    studyWorkspace.innerHTML = `
      <div class="quiz-result">
        <span>🏆</span>
        <h2>Quiz Completed!</h2>
        <p>You scored</p>
        <strong>${quizScore} / ${quizQuestions.length}</strong>
        <p>${quizScore === quizQuestions.length ? "Perfect score! Amazing work! 🌟" : "Good effort! Keep learning and try again. 💜"}</p>
        <button class="study-action primary-action" data-action="restart-quiz">Try Again</button>
      </div>
    `;
    return;
  }

  const question = quizQuestions[quizIndex];

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>🧠 STUDY TOOL</span>
      <h2>Quick Quiz</h2>
      <p>Question ${quizIndex + 1} of ${quizQuestions.length}</p>
    </div>

    <div class="quiz-progress">
      <span style="width:${(quizIndex / quizQuestions.length) * 100}%"></span>
    </div>

    <div class="quiz-card">
      <h3>${safeText(question.question)}</h3>
      <div class="quiz-choices">
        ${question.choices.map((choice, index) => `
          <button type="button" class="quiz-choice"
            data-action="answer-quiz" data-answer="${index}"
            ${quizAnswered ? "disabled" : ""}>
            ${safeText(choice)}
          </button>
        `).join("")}
      </div>

      <p id="quizFeedback" class="quiz-feedback"></p>

      ${quizAnswered ? `
        <button class="study-action primary-action" data-action="quiz-next">
          ${quizIndex === quizQuestions.length - 1 ? "See Results" : "Next Question →"}
        </button>
      ` : ""}
    </div>
  `;
}

// ======================================
// STUDY MATERIALS
// ======================================

function renderMaterials() {
  const materials = loadStudyData(studyStorage.materials);

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>📚 STUDY TOOL</span>
      <h2>Study Materials</h2>
      <p>Save useful learning links in your personal library.</p>
    </div>

    <form id="materialForm" class="study-form">
      <label for="materialTitle">Resource name</label>
      <input id="materialTitle" maxlength="100" required
        placeholder="Example: Math reviewer">

      <label for="materialUrl">Resource link</label>
      <input id="materialUrl" type="url" required
        placeholder="https://example.com">

      <label for="materialType">Resource type</label>
      <select id="materialType">
        <option>Website</option>
        <option>PDF / Document</option>
        <option>Video</option>
        <option>Online Course</option>
        <option>Other</option>
      </select>

      <button class="study-action primary-action" type="submit">
        ＋ Save Material
      </button>
    </form>

    <div class="study-divider"></div>
    <h3>My Library (${materials.length})</h3>

    <div class="study-list">
      ${materials.length ? materials.map(item => `
        <div class="study-list-item">
          <div>
            <strong>${safeText(item.title)}</strong>
            <small>${safeText(item.type)}</small>
            <small class="material-url">${safeText(item.url)}</small>
          </div>
          <div class="study-mini-actions">
            <button type="button" data-action="open-material" data-id="${item.id}">Open</button>
            <button type="button" data-action="delete-material" data-id="${item.id}">Delete</button>
          </div>
        </div>
      `).join("") : `<p class="study-empty-message">Your library is empty. Add your first resource above! 📖</p>`}
    </div>
  `;
}

// ======================================
// FORM SUBMISSIONS
// ======================================

studyWorkspace.addEventListener("submit", event => {
  event.preventDefault();

  if (event.target.id === "flashcardForm") {
    const cards = loadStudyData(studyStorage.flashcards);
    const question = document.getElementById("flashQuestion").value.trim();
    const answer = document.getElementById("flashAnswer").value.trim();

    if (!question || !answer) return;

    if (editingFlashcard !== null) {
      const card = cards.find(item => item.id === editingFlashcard);
      if (card) {
        card.question = question;
        card.answer = answer;
      }
    } else {
      cards.push({ id: Date.now(), question, answer });
    }

    saveStudyData(studyStorage.flashcards, cards);
    editingFlashcard = null;
    currentFlashcard = Math.max(0, cards.length - 1);
    flashcardFlipped = false;
    renderFlashcards();
  }

  if (event.target.id === "noteForm") {
    const notes = loadStudyData(studyStorage.notes);
    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    if (!title || !content) return;

    if (editingNote !== null) {
      const note = notes.find(item => item.id === editingNote);
      if (note) {
        note.title = title;
        note.content = content;
        note.updatedAt = new Date().toISOString();
      }
    } else {
      notes.unshift({
        id: Date.now(),
        title,
        content,
        updatedAt: new Date().toISOString()
      });
    }

    saveStudyData(studyStorage.notes, notes);
    editingNote = null;
    renderNotes();
  }

  if (event.target.id === "materialForm") {
    const materials = loadStudyData(studyStorage.materials);
    const title = document.getElementById("materialTitle").value.trim();
    const url = document.getElementById("materialUrl").value.trim();
    const type = document.getElementById("materialType").value;

    try {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        alert("Please use a valid web link.");
        return;
      }
    } catch {
      alert("Please enter a valid link.");
      return;
    }

    materials.unshift({ id: Date.now(), title, url, type });
    saveStudyData(studyStorage.materials, materials);
    renderMaterials();
  }
});

// ======================================
// TOOL BUTTON ACTIONS
// ======================================

studyWorkspace.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = Number(button.dataset.id);

  if (action === "flip-card") {
    flashcardFlipped = !flashcardFlipped;
    renderFlashcards();
  }

  if (action === "next-card") {
    const cards = loadStudyData(studyStorage.flashcards);
    if (cards.length) currentFlashcard = (currentFlashcard + 1) % cards.length;
    flashcardFlipped = false;
    renderFlashcards();
  }

  if (action === "previous-card") {
    currentFlashcard = Math.max(0, currentFlashcard - 1);
    flashcardFlipped = false;
    renderFlashcards();
  }

  if (action === "edit-flashcard") {
    editingFlashcard = id;
    currentFlashcard = loadStudyData(studyStorage.flashcards).findIndex(c => c.id === id);
    renderFlashcards();
  }

  if (action === "delete-flashcard") {
    if (!confirm("Delete this flashcard?")) return;
    const cards = loadStudyData(studyStorage.flashcards).filter(c => c.id !== id);
    saveStudyData(studyStorage.flashcards, cards);
    currentFlashcard = Math.min(currentFlashcard, Math.max(0, cards.length - 1));
    renderFlashcards();
  }

  if (action === "cancel-flash-edit") {
    editingFlashcard = null;
    renderFlashcards();
  }

  if (action === "edit-note") {
    editingNote = id;
    renderNotes();
  }

  if (action === "delete-note") {
    if (!confirm("Delete this note?")) return;
    const notes = loadStudyData(studyStorage.notes).filter(n => n.id !== id);
    saveStudyData(studyStorage.notes, notes);
    renderNotes();
  }

  if (action === "cancel-note-edit") {
    editingNote = null;
    renderNotes();
  }

  if (action === "answer-quiz" && !quizAnswered) {
    const selected = Number(button.dataset.answer);
    const correct = quizQuestions[quizIndex].answer;
    quizAnswered = true;

    if (selected === correct) quizScore++;

    renderQuiz();

    const choices = studyWorkspace.querySelectorAll(".quiz-choice");
    choices.forEach((choice, index) => {
      if (index === correct) choice.classList.add("correct");
      else if (index === selected) choice.classList.add("incorrect");
    });

    const feedback = document.getElementById("quizFeedback");
    feedback.textContent = selected === correct
      ? "Correct! Great job! 🌟"
      : "Not quite! Review the correct answer and keep going. 💜";
  }

  if (action === "quiz-next") {
    quizIndex++;
    quizAnswered = false;
    renderQuiz();
  }

  if (action === "restart-quiz") startQuiz();

  if (action === "delete-material") {
    if (!confirm("Remove this resource?")) return;
    const materials = loadStudyData(studyStorage.materials).filter(m => m.id !== id);
    saveStudyData(studyStorage.materials, materials);
    renderMaterials();
  }

  if (action === "open-material") {
    const material = loadStudyData(studyStorage.materials).find(m => m.id === id);
    if (material) window.open(material.url, "_blank", "noopener,noreferrer");
  }
});

// SEARCH NOTES
studyWorkspace.addEventListener("input", event => {
  if (event.target.id === "noteSearch") {
    const cursor = event.target.selectionStart;
    const search = event.target.value;
    renderNotes(search);
    const newSearch = document.getElementById("noteSearch");
    newSearch.focus();
    newSearch.setSelectionRange(cursor, cursor);
  }
});

