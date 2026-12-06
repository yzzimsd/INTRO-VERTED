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

// NICKNAME-ONLY ENTRY

const nicknameInput = document.getElementById("ivNicknameInput");

if (nicknameInput) {
  nicknameInput.value =
    localStorage.getItem("introverted-nickname") || "";
}

document.getElementById("guestBtn").addEventListener("click", () => {
  const nickname = nicknameInput.value.trim();

  if (!nickname) {
    alert("Please enter your nickname first!");
    nicknameInput.focus();
    return;
  }

  localStorage.setItem("introverted-nickname", nickname);
  localStorage.setItem("introverted-mode", "guest");

  const greeting = dashboard.querySelector(".dashboard-header h1");

  if (greeting) {
    greeting.textContent = `Hello, ${nickname}! 💜`;
  }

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

    if (feature === "LearningHub") {
  document.getElementById("ivLearningHub")?.classList.add("iv-open");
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


/* =========================================
   INTRO-VERTED — QUIZ CENTER + LESSONS
   Add this at the VERY BOTTOM of app.js
   ========================================= */

// 20 QUESTIONS MINIMUM PER SUBJECT
const ivQuizBanks = {
  "Computer Programming": [
    ["What is programming?", ["Giving instructions to a computer", "Drawing", "Browsing", "Gaming"], 0],
    ["What is an algorithm?", ["Computer part", "Step-by-step instructions", "Website", "File"], 1],
    ["What is a variable?", ["Named data storage", "Monitor", "Keyboard", "Browser"], 0],
    ["Which is a programming language?", ["Python", "Wi-Fi", "Windows", "Google"], 0],
    ["What does a loop do?", ["Repeats instructions", "Deletes files", "Shuts down", "Prints"], 0],
    ["What is a bug?", ["Code error", "Mouse", "Feature", "Folder"], 0],
    ["What is debugging?", ["Finding and fixing errors", "Deleting programs", "Drawing", "Typing"], 0],
    ["What is input?", ["Data entered into a program", "Final result", "Error", "Output"], 0],
    ["What is output?", ["Result produced by a program", "Keyboard", "Mouse", "Code error"], 0],
    ["What is a function?", ["Reusable block of code", "Computer wire", "Monitor", "Virus"], 0],
    ["What is a string?", ["Text data", "Number only", "Hardware", "Loop"], 0],
    ["Which is a Boolean value?", ["Hello", "25", "true", "Computer"], 2],
    ["What does an if statement do?", ["Makes a decision", "Plays music", "Stores pictures", "Restarts"], 0],
    ["What is an array?", ["Collection of values", "Single letter", "Screen", "Website"], 0],
    ["What is syntax?", ["Rules for writing code", "Hardware", "Internet", "Monitor"], 0],
    ["Which symbol means addition?", ["-", "+", "/", "*"], 1],
    ["What is source code?", ["Program instructions", "Battery", "Photo", "Internet"], 0],
    ["Why use comments in code?", ["Explain code", "Delete variables", "Connect Wi-Fi", "Slow code"], 0],
    ["What is a conditional?", ["Code that makes decisions", "Storage device", "Brand", "Document"], 0],
    ["What does HTML stand for?", ["HyperText Markup Language", "HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Link"], 0]
  ],

  "Introduction to Computing": [
    ["What does CPU stand for?", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], 0],
    ["Which is an input device?", ["Monitor", "Speaker", "Keyboard", "Projector"], 2],
    ["Which is an output device?", ["Mouse", "Keyboard", "Scanner", "Monitor"], 3],
    ["What is hardware?", ["Physical computer parts", "Programs", "Websites", "Instructions"], 0],
    ["What is software?", ["Programs and applications", "Wires", "Computer casing", "Power cable"], 0],
    ["What does RAM provide?", ["Temporary memory", "Printing", "Internet", "Sound"], 0],
    ["Which is an operating system?", ["Windows", "Facebook", "HTML", "Google Chrome"], 0],
    ["What is a mouse used for?", ["Pointing and selecting", "Printing", "Displaying", "Storing"], 0],
    ["What is the internet?", ["Global network of connected devices", "Processor", "Keyboard", "Folder"], 0],
    ["What is a browser?", ["Software for accessing websites", "Battery", "Printer", "Virus"], 0],
    ["What does URL identify?", ["Web address", "Computer chip", "Keyboard", "File size"], 0],
    ["What is a file?", ["Stored collection of data", "Screen", "Cable", "Power source"], 0],
    ["Which is cloud storage?", ["Google Drive", "Calculator", "Paint", "Notepad"], 0],
    ["What does USB connect?", ["Devices and accessories", "Websites only", "Software only", "Satellites"], 0],
    ["What is cybersecurity?", ["Protecting systems and information", "Gaming", "Video editing", "Drawing"], 0],
    ["What is a network?", ["Connected computers sharing information", "Application", "Document", "Desk"], 0],
    ["What does a printer do?", ["Produces printed output", "Enters text", "Processes data", "Stores passwords"], 0],
    ["What is an IP address?", ["Device network identifier", "Screen size", "Battery type", "Photo editor"], 0],
    ["What is a database?", ["Organized collection of data", "Computer fan", "Monitor", "Power button"], 0],
    ["What does IT stand for?", ["Information Technology", "Internet Transfer", "Internal Typing", "Integrated Television"], 0]
  ],

  "Mathematics in the Modern World": [
    ["What is a proposition?", ["A statement that is true or false", "Question", "Instruction", "Drawing"], 0],
    ["What is negation?", ["Opposite truth value", "Example", "Sum", "Product"], 0],
    ["What does AND mean?", ["Both statements must be true", "Both false", "Either false", "Neither"], 0],
    ["What does OR mean?", ["At least one statement is true", "Both false", "First only", "Neither"], 0],
    ["What is an even number?", ["Divisible by 2", "Divisible by 3 only", "Decimal", "Negative only"], 0],
    ["What is the mean?", ["Average", "Middle value", "Most frequent", "Largest"], 0],
    ["What is the median?", ["Middle value", "Average", "Most frequent", "Smallest"], 0],
    ["What is the mode?", ["Most frequent value", "Middle value", "Total", "Range"], 0],
    ["How do you find range?", ["Highest minus lowest", "Highest plus lowest", "Mean divided by two", "Total times two"], 0],
    ["What is a percentage?", ["Part out of 100", "Part out of 10", "Whole number only", "Negative fraction"], 0],
    ["What is a prime number?", ["Exactly two positive factors", "Any even number", "Ends in zero", "Decimal"], 0],
    ["What is a factor?", ["Number that divides another exactly", "Always larger", "Decimal point", "Graph"], 0],
    ["What is probability?", ["Chance of an event happening", "Average", "Total", "Angle"], 0],
    ["What is a sample?", ["Part of a population", "Entire group", "Equation", "Graph"], 0],
    ["What is a population in statistics?", ["Entire group being studied", "One person", "Random answer", "Graph title"], 0],
    ["What is deductive reasoning?", ["General rule to specific conclusion", "Guessing", "Repeating", "Drawing"], 0],
    ["What is inductive reasoning?", ["Observations to general idea", "Fixed formula only", "Copying", "Measuring"], 0],
    ["What is a variable in algebra?", ["Symbol representing a value", "Fixed answer", "Graph line", "Unit"], 0],
    ["What is 5 squared?", ["10", "15", "25", "30"], 2],
    ["What is the sum of triangle angles?", ["90°", "180°", "270°", "360°"], 1]
  ],

  "Physics for Computing": [
    ["What is physics?", ["Study of matter and energy", "Languages", "History", "Literature"], 0],
    ["What is force?", ["Push or pull", "Light", "Time", "Program"], 0],
    ["What is the SI unit of force?", ["Watt", "Newton", "Volt", "Ampere"], 1],
    ["What is speed?", ["Distance per unit time", "Mass times volume", "Force", "Energy"], 0],
    ["What is acceleration?", ["Change in velocity over time", "Distance", "Mass", "Temperature"], 0],
    ["What is electricity?", ["Movement or presence of electric charge", "Sound", "Paper", "Language"], 0],
    ["What is voltage?", ["Electrical potential difference", "Flow of charge", "Resistance", "Mass"], 0],
    ["What is electric current?", ["Flow of electric charge", "Light", "Resistance", "Magnetic field"], 0],
    ["What is resistance?", ["Opposition to electric current", "Flow of charge", "Pressure", "Power source"], 0],
    ["What is the unit of current?", ["Volt", "Ohm", "Ampere", "Watt"], 2],
    ["What is the unit of voltage?", ["Volt", "Ohm", "Ampere", "Newton"], 0],
    ["What is the unit of resistance?", ["Watt", "Ohm", "Volt", "Joule"], 1],
    ["What does a battery provide?", ["Electrical energy", "Sound only", "Internet", "Movement only"], 0],
    ["What is a circuit?", ["Path for electric current", "Screen", "Loop", "Storage"], 0],
    ["What happens in an open circuit?", ["The path is broken", "Current flows normally", "Battery becomes software", "Nothing changes"], 0],
    ["What is energy?", ["Ability to do work", "Distance", "Computer file", "Matter only"], 0],
    ["What is the SI unit of energy?", ["Joule", "Newton", "Ampere", "Meter"], 0],
    ["What is power?", ["Rate of doing work", "Distance", "Mass", "Resistance"], 0],
    ["What is the SI unit of power?", ["Watt", "Volt", "Ohm", "Kilogram"], 0],
    ["What does a conductor do?", ["Allows electric charge to flow easily", "Blocks all light", "Stores files", "Stops motion"], 0]
  ]
};

// Shuffle question order
function ivShuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// QUIZ CENTER
function ivStartQuiz() {
  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>🧠 STUDY TOOL</span>
      <h2>Quiz Center</h2>
      <p>Choose a subject and test your knowledge!</p>
    </div>

    <div class="study-form">
      <label for="ivQuizSubject">Choose subject</label>
      <select id="ivQuizSubject">
        <option value="">Select a subject...</option>
        ${Object.keys(ivQuizBanks).map(s =>
          `<option value="${safeText(s)}">${safeText(s)}</option>`
        ).join("")}
      </select>

      <label for="ivQuizTopic">Specific topic (optional)</label>
      <input id="ivQuizTopic" placeholder="Example: Variables, Logic, Electricity">

      <p>Every quiz has 20 randomized questions.</p>
      <button class="study-action primary-action" id="ivBeginQuiz">
        Start Quiz ✨
      </button>
    </div>
  `;
}

let ivQuestions = [];
let ivIndex = 0;
let ivScore = 0;
let ivAnswered = false;
let ivSubject = "";
let ivTopic = "";

function ivRenderQuestion() {
  if (ivIndex >= 20) {
    studyWorkspace.innerHTML = `
      <div class="quiz-result">
        <span>🏆</span>
        <h2>Quiz Completed!</h2>
        <p>${safeText(ivSubject)}</p>
        <strong>${ivScore} / 20</strong>
        <p>${Math.round(ivScore / 20 * 100)}% score</p>
        <p>${ivScore >= 16 ? "Excellent work! 🌟" : "Good effort! Keep practicing! 💜"}</p>
        <button class="study-action primary-action" id="ivRetryQuiz">Try Again</button>
      </div>
    `;
    return;
  }

  const q = ivQuestions[ivIndex];
  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>🧠 ${safeText(ivSubject)}</span>
      <h2>${safeText(ivTopic || "Quiz Challenge")}</h2>
      <p>Question ${ivIndex + 1} of 20</p>
    </div>

    <div class="quiz-progress">
      <span style="width:${ivIndex / 20 * 100}%"></span>
    </div>

    <div class="quiz-card">
      <h3>${safeText(q.question)}</h3>
      <div class="quiz-choices">
        ${q.choices.map((choice, i) => `
          <button class="quiz-choice" data-iv-answer="${i}" ${ivAnswered ? "disabled" : ""}>
            ${safeText(choice)}
          </button>
        `).join("")}
      </div>
      <p id="ivFeedback" class="quiz-feedback"></p>
      ${ivAnswered ? `<button class="study-action primary-action" id="ivNextQuestion">${ivIndex === 19 ? "See Results" : "Next Question →"}</button>` : ""}
    </div>
  `;
}

studyWorkspace.addEventListener("click", event => {
  if (event.target.id === "ivBeginQuiz") {
    ivSubject = document.getElementById("ivQuizSubject").value;
    ivTopic = document.getElementById("ivQuizTopic").value.trim();

    if (!ivSubject || !ivQuizBanks[ivSubject]) {
      alert("Please choose a subject first.");
      return;
    }

    ivQuestions = ivShuffle(ivQuizBanks[ivSubject]).map(q => ({
      question: q[0],
      choices: q[1],
      answer: q[2]
    })).slice(0, 20);

    ivIndex = 0;
    ivScore = 0;
    ivAnswered = false;
    ivRenderQuestion();
  }

  const answerButton = event.target.closest("[data-iv-answer]");
  if (answerButton && !ivAnswered) {
    const chosen = Number(answerButton.dataset.ivAnswer);
    const correct = ivQuestions[ivIndex].answer;
    ivAnswered = true;

    if (chosen === correct) ivScore++;

    ivRenderQuestion();

    studyWorkspace.querySelectorAll("[data-iv-answer]").forEach((btn, i) => {
      if (i === correct) btn.classList.add("correct");
      if (i === chosen && chosen !== correct) btn.classList.add("incorrect");
    });

    const feedback = document.getElementById("ivFeedback");
    if (feedback) feedback.textContent = chosen === correct
      ? "Correct! Great job! 🌟"
      : "Not quite! The correct answer is highlighted. 💜";
  }

  if (event.target.id === "ivNextQuestion") {
    ivIndex++;
    ivAnswered = false;
    ivRenderQuestion();
  }

  if (event.target.id === "ivRetryQuiz") ivStartQuiz();
});

// LESSONS LIBRARY
const ivLessons = [
  {
    subject: "Computer Programming",
    title: "Introduction to Programming",
    keywords: "coding algorithm beginner program",
    explanation: "Programming means giving instructions to a computer to perform a task. Programmers write instructions using programming languages.",
    terms: [["Program", "A set of instructions a computer follows."], ["Algorithm", "Step-by-step instructions to solve a problem."], ["Variable", "A named place for storing data."], ["Syntax", "Rules for writing code."]],
    example: "A program can ask for your name and display a welcome message."
  },
  {
    subject: "Computer Programming",
    title: "Variables and Data Types",
    keywords: "variables string number boolean",
    explanation: "Variables store information that a program can use. Data types describe what kind of information is stored.",
    terms: [["String", "Text data."], ["Number", "Numeric data."], ["Boolean", "A true or false value."], ["Variable", "A named storage location."]],
    example: "A variable named age may store the number 18."
  },
  {
    subject: "Introduction to Computing",
    title: "Hardware and Software",
    keywords: "hardware software components",
    explanation: "Hardware refers to the physical parts of a computer. Software refers to programs and applications.",
    terms: [["CPU", "Processes computer instructions."], ["RAM", "Temporary working memory."], ["Monitor", "Displays information."], ["Operating System", "Manages computer resources."]],
    example: "A keyboard is hardware, while a word processor is software."
  },
  {
    subject: "Introduction to Computing",
    title: "Input and Output Devices",
    keywords: "input output keyboard mouse monitor",
    explanation: "Input devices send information to a computer. Output devices present information from a computer.",
    terms: [["Input", "Data entered into a computer."], ["Output", "Information produced by a computer."], ["Keyboard", "An input device."], ["Monitor", "An output device."]],
    example: "A keyboard sends text into a computer, while a monitor displays it."
  },
  {
    subject: "Mathematics in the Modern World",
    title: "Introduction to Logic",
    keywords: "logic proposition truth false negation",
    explanation: "Logic studies statements and how we determine whether they are true or false.",
    terms: [["Proposition", "A statement that is true or false."], ["Negation", "The opposite truth value."], ["Conjunction", "Statements joined by AND."], ["Disjunction", "Statements joined by OR."]],
    example: "If P means 'It is raining', NOT P means 'It is not raining'."
  },
  {
    subject: "Mathematics in the Modern World",
    title: "Mean, Median, and Mode",
    keywords: "statistics average central tendency",
    explanation: "Mean, median, and mode are measures of central tendency used to describe a data set.",
    terms: [["Mean", "Add values and divide by the number of values."], ["Median", "The middle value in ordered data."], ["Mode", "The most frequent value."], ["Range", "Highest value minus lowest value."]],
    example: "For 2, 3, 3, 7: mean = 3.75, median = 3, mode = 3."
  },
  {
    subject: "Physics for Computing",
    title: "Basic Electricity",
    keywords: "voltage current resistance circuit",
    explanation: "Electricity involves electric charges. Electronic devices use electrical energy to operate.",
    terms: [["Voltage", "Electrical potential difference."], ["Current", "Flow of electric charge."], ["Resistance", "Opposition to current."], ["Circuit", "A path through which current flows."]],
    example: "A simple circuit can contain a battery, wires, and a light bulb."
  },
  {
    subject: "Physics for Computing",
    title: "Force and Motion",
    keywords: "force motion speed acceleration",
    explanation: "Motion describes a change in position. Force is a push or pull that can change an object's motion.",
    terms: [["Force", "A push or pull."], ["Motion", "Change in position over time."], ["Speed", "Distance traveled per unit time."], ["Acceleration", "Change in velocity over time."]],
    example: "A ball changes its motion when someone kicks it."
  }
];

function ivRenderLessons(search = "") {
  const query = search.toLowerCase().trim();
  const results = ivLessons.filter(lesson =>
    (lesson.subject + " " + lesson.title + " " + lesson.keywords + " " + lesson.explanation).toLowerCase().includes(query)
  );

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>📖 YOUR LEARNING LIBRARY</span>
      <h2>Lessons Library</h2>
      <p>Search and explore beginner-friendly lessons.</p>
    </div>

    <input id="ivLessonSearch" class="study-search"
      placeholder="🔎 Search any topic..." value="${safeText(search)}">

    <div class="lesson-results">
      ${results.length ? results.map(lesson => `
        <button class="lesson-result-card" data-iv-lesson="${ivLessons.indexOf(lesson)}">
          <small>${safeText(lesson.subject)}</small>
          <strong>${safeText(lesson.title)}</strong>
          <span>Read lesson →</span>
        </button>
      `).join("") : `<p class="study-empty-message">No matching lessons found yet.</p>`}
    </div>
  `;
}

function ivOpenLesson(index) {
  const lesson = ivLessons[index];
  if (!lesson) return;

  studyWorkspace.innerHTML = `
    <div class="tool-topline">
      <span>📖 ${safeText(lesson.subject)}</span>
      <h2>${safeText(lesson.title)}</h2>
    </div>
    <div class="lesson-content">
      <h3>📚 Lesson Overview</h3>
      <p>${safeText(lesson.explanation)}</p>
      <h3>✨ Key Terms</h3>
      ${lesson.terms.map(term => `
        <div class="lesson-term">
          <strong>${safeText(term[0])}</strong>
          <p>${safeText(term[1])}</p>
        </div>
      `).join("")}
      <h3>💡 Example</h3>
      <p>${safeText(lesson.example)}</p>
      <button class="study-action subtle-action" id="ivBackLessons">← Back to Lessons</button>
    </div>
  `;
}

// Connect the new feature cards
document.querySelectorAll('[data-study-tool="quiz"]').forEach(button => {
  button.addEventListener("click", ivStartQuiz);
});

document.querySelectorAll('[data-study-tool="lessons"]').forEach(button => {
  button.addEventListener("click", () => ivRenderLessons());
});

// Lesson search and opening
studyWorkspace.addEventListener("input", event => {
  if (event.target.id === "ivLessonSearch") {
    const cursor = event.target.selectionStart;
    ivRenderLessons(event.target.value);
    const input = document.getElementById("ivLessonSearch");
    input.focus();
    input.setSelectionRange(cursor, cursor);
  }
});

studyWorkspace.addEventListener("click", event => {
  const lessonButton = event.target.closest("[data-iv-lesson]");
  if (lessonButton) ivOpenLesson(Number(lessonButton.dataset.ivLesson));

  if (event.target.id === "ivBackLessons") ivRenderLessons();
});

// LESSON LIBRARY STYLES
const ivFeatureStyles = document.createElement("style");
ivFeatureStyles.textContent = `
  .lesson-results { display:grid; gap:12px; margin-top:18px; }
  .lesson-result-card {
    display:flex; flex-direction:column; gap:8px; width:100%;
    padding:18px; text-align:left; border:1px solid rgba(180,145,220,.25);
    border-radius:18px; background:linear-gradient(135deg,#eee2ff,#e1f8ef);
    color:#49375d; font:inherit; cursor:pointer;
  }
  .lesson-result-card strong { font-size:1.05rem; }
  .lesson-result-card small { color:#80649b; }
  .lesson-result-card span { font-size:.85rem; font-weight:800; }
  .lesson-content { line-height:1.7; }
  .lesson-content h3 { margin-top:22px; }
  .lesson-term {
    padding:12px; margin:10px 0; border-radius:12px;
    background:rgba(190,160,225,.15);
  }
  .lesson-term p { margin-bottom:0; }
  body:not(.light) .lesson-result-card {
    background:linear-gradient(135deg,#392b50,#263e3a); color:#fffaff;
  }
`;
document.head.appendChild(ivFeatureStyles);


// ======================================
// INTRO-VERTED — GAME ZONE & PROFILE
// ADD-ON: NAVIGATION + PROFILE SAVING
// ======================================

const ivGameSection = document.getElementById("gameSection");
const ivProfileSection = document.getElementById("profileSection");
const ivGameWorkspace = document.getElementById("ivGameWorkspace");

// Extend existing screen navigation without replacing old features.
const ivOriginalShowScreen = showScreen;

showScreen = function(screen) {
  [
    intro,
    confirmation,
    welcome,
    dashboard,
    studySection,
    ivGameSection,
    ivProfileSection
  ].forEach(item => {
    if (item) item.classList.add("hidden");
  });

  if (screen) screen.classList.remove("hidden");
  updateBottomNavigation(screen);
};

// Add matching bottom navigation to the new screens.
["gameSection", "profileSection"].forEach(id => {
  const section = document.getElementById(id);
  const originalNav = dashboard.querySelector(".bottom-nav");

  if (section && originalNav && !section.querySelector(".bottom-nav")) {
    section.appendChild(originalNav.cloneNode(true));
  }
});

// Connect Play and Profile buttons.
// Capture phase prevents the old "coming soon" alert.
document.addEventListener("click", event => {
  const button = event.target.closest("[data-feature]");
  if (!button) return;

  const feature = button.dataset.feature;

  if (feature === "Play") {
    event.preventDefault();
    event.stopImmediatePropagation();
    showScreen(ivGameSection);
  }

  if (feature === "Profile") {
    event.preventDefault();
    event.stopImmediatePropagation();
    ivLoadProfile();
    showScreen(ivProfileSection);
  }
}, true);

// Active navigation indicator.
updateBottomNavigation = function(screen) {
  const activeFeature =
    screen === dashboard ? "Home" :
    screen === studySection ? "Study" :
    screen === ivGameSection ? "Play" :
    screen === ivProfileSection ? "Profile" : "";

  document.querySelectorAll(".bottom-nav [data-feature]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.feature === activeFeature
      );
    });
};

// ======================================
// PROFILE DATA
// ======================================

const ivProfileKey = "introverted-user-profile";

function ivGetProfile() {
  try {
    return JSON.parse(localStorage.getItem(ivProfileKey)) || {};
  } catch {
    return {};
  }
}

function ivLoadProfile() {
  const profile = ivGetProfile();

  document.getElementById("ivProfileName").value =
    profile.name || "";

  document.getElementById("ivProfileCourse").value =
    profile.course || "";

  document.getElementById("ivProfileYear").value =
    profile.year || "";

  document.getElementById("ivProfileBio").value =
    profile.bio || "";

  document.getElementById("ivProfileDisplayName").textContent =
    profile.name || "Hello, Student!";

  document.getElementById("ivProfileDisplayBio").textContent =
    profile.bio || "Welcome to your profile.";

  const avatar = document.getElementById("ivProfileAvatar");

  if (profile.avatar) {
    avatar.innerHTML = `<img src="${profile.avatar}" alt="Profile picture">`;
  } else {
    avatar.textContent = "🐱";
  }

  document.getElementById("ivProfilePoints").textContent =
    localStorage.getItem("introverted-points") || "0";

  document.getElementById("ivProfileAchievements").textContent =
    localStorage.getItem("introverted-achievements") || "0";

  document.getElementById("ivProfileQuizScore").textContent =
    localStorage.getItem("introverted-quiz-score") || "0";

  document.getElementById("ivProfileBadgeList").innerHTML =
    Number(localStorage.getItem("introverted-achievements") || 0) > 0
      ? "🏅 Keep collecting achievements!"
      : "Start learning and playing to collect achievements!";
}

// Save profile.
document.getElementById("ivSaveProfile").addEventListener("click", () => {
  const profile = ivGetProfile();

  profile.name = document.getElementById("ivProfileName").value.trim();
  profile.course = document.getElementById("ivProfileCourse").value.trim();
  profile.year = document.getElementById("ivProfileYear").value;
  profile.bio = document.getElementById("ivProfileBio").value.trim();

  localStorage.setItem(ivProfileKey, JSON.stringify(profile));

  ivLoadProfile();

  document.getElementById("ivProfileSaveMessage").textContent =
    "Profile saved successfully! 💜";
});

// Profile picture upload.
document.getElementById("ivAvatarUpload").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();

  reader.onload = () => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const maxSize = 300;
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);

      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const profile = ivGetProfile();
      profile.avatar = canvas.toDataURL("image/jpeg", 0.75);

      try {
        localStorage.setItem(ivProfileKey, JSON.stringify(profile));
        ivLoadProfile();
      } catch {
        alert("This image is too large. Please choose another picture.");
      }
    };

    image.src = reader.result;
  };

  reader.readAsDataURL(file);
});

// Load saved profile data when the app starts.
ivLoadProfile();

console.log("INTRO-VERTED Game Zone and Profile navigation connected!");


/* =========================================================
   INTRO-VERTED — COMPLETE GAME ZONE + PROFILE ADD-ON
   Paste at the VERY BOTTOM of app.js
========================================================= */
(() => {
  "use strict";

  const gameSection = document.getElementById("gameSection");
  const profileSection = document.getElementById("profileSection");
  const workspace = document.getElementById("ivGameWorkspace");

  if (!gameSection || !workspace) {
    console.warn("INTRO-VERTED: Game Zone HTML sections not found.");
    return;
  }

  const $ = (id) => document.getElementById(id);
  const store = {
    get(key, fallback) {
      try {
        const value = localStorage.getItem("iv_" + key);
        return value === null ? fallback : JSON.parse(value);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      localStorage.setItem("iv_" + key, JSON.stringify(value));
    }
  };

  let currentGame = "";
  let state = {};
  let points = store.get("points", 0);

  const words = [
    "COMPUTER", "KEYBOARD", "INTERNET", "PROGRAM",
    "DATABASE", "SOFTWARE", "HARDWARE", "NETWORK",
    "MONITOR", "BROWSER", "VARIABLE", "FUNCTION"
  ];

  const terms = [
    { word: "CPU", clue: "The brain of the computer.", choices: ["CPU", "RAM", "USB", "GPU"] },
    { word: "RAM", clue: "Temporary memory used while programs run.", choices: ["ROM", "RAM", "SSD", "CPU"] },
    { word: "HTML", clue: "The language used to structure web pages.", choices: ["CSS", "Python", "HTML", "SQL"] },
    { word: "CSS", clue: "Used to style and design web pages.", choices: ["CSS", "HTML", "Java", "PHP"] },
    { word: "URL", clue: "The address of a webpage.", choices: ["USB", "URL", "CPU", "LAN"] },
    { word: "DATABASE", clue: "An organized collection of information.", choices: ["Browser", "Database", "Monitor", "Keyboard"] },
    { word: "ALGORITHM", clue: "A step-by-step procedure for solving a problem.", choices: ["Algorithm", "Hardware", "Network", "Pixel"] }
  ];

  const mysteries = [
    {
      title: "The Missing Project",
      story: "A group project file disappeared from the classroom computer. Four students were nearby.",
      clues: [
        "Alex was printing a document.",
        "Jamie was working on a presentation.",
        "Sam was organizing the USB drives.",
        "Taylor was outside the room."
      ],
      question: "The computer log shows the file was moved using a USB drive. Who is the most likely person?",
      answer: "Sam",
      options: ["Alex", "Jamie", "Sam", "Taylor"]
    },
    {
      title: "The Classroom Mystery",
      story: "A classroom's digital presentation was changed before the event.",
      clues: [
        "Mika was checking the projector.",
        "Noah was editing slides.",
        "Riley was arranging chairs.",
        "Casey was preparing the speakers."
      ],
      question: "The edit history shows the change came from the slide editor. Who is the most likely person?",
      answer: "Noah",
      options: ["Mika", "Noah", "Riley", "Casey"]
    }
  ];

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#039;"
    })[c]);

  function addPoints(amount) {
  points += amount;
  store.set("points", points);

  document.querySelectorAll("#loopPoints, .loop-points").forEach(el => {
    el.textContent = points;
  });

  const stat = $("ivProfilePoints");
  if (stat) stat.textContent = points;

  window.ivSyncLeaderboard?.();
}
  function gameShell(title, description, content) {
    workspace.innerHTML = `
      <div class="iv-game-panel">
        <button class="iv-back" data-iv-action="back">← Game Zone</button>
        <h2>${title}</h2>
        <p class="iv-game-description">${description}</p>
        <div class="iv-game-content">${content}</div>
      </div>`;
    workspace.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function message(text, success = false) {
    const el = $("ivGameMessage");
    if (el) {
      el.textContent = text;
      el.className = success ? "iv-message success" : "iv-message";
    }
  }

  function finishGame(text = "Great job!") {
  addPoints(10);

  const gamesPlayed =
    Number(localStorage.getItem("iv_games_played") || 0) + 1;

  localStorage.setItem("iv_games_played", gamesPlayed);
  window.ivSyncLeaderboard?.();

  state.finished = true;

  const result = $("ivGameResult");

  if (result) {
    result.innerHTML = `
      <div class="iv-win">
        <h3>🎉 ${text}</h3>
        <p>+10 Loop Points earned!</p>
        <button data-iv-action="replay">Play Again</button>
        <button data-iv-action="back">Back to Games</button>
      </div>`;
  }
}

  function showGame(id) {
    currentGame = id;
    state = {};

    const names = {
      spy: "🕵️ Who Is the Spy?",
      killer: "🔎 Who Is the Killer?",
      blockblast: "🧱 Block Blast",
      rubik: "🌈 Rubik's Cube Challenge",
      findcat: "🐈 Find the Cat",
      crossword: "📝 Crossword Puzzle",
      scramble: "🔤 Word Scramble",
      memory: "🧠 Memory Match",
      math: "➗ Math Challenge",
      terms: "💻 Guess the Computer Term",
      daily: "⭐ Daily Challenge"
    };

    const descriptions = {
      spy: "Pass the device around and find the secret spy.",
      killer: "Solve a harmless classroom mystery using the clues.",
      blockblast: "Place blocks, complete lines, and clear the board.",
      rubik: "Arrange the colored tiles into the correct order.",
      findcat: "Find the hidden calico cat!",
      crossword: "Answer the clues to complete the mini puzzle.",
      scramble: "Unscramble the letters to reveal the word.",
      memory: "Find all matching pairs.",
      math: "Solve the equations before you run out of chances.",
      terms: "Test your knowledge of computer terminology.",
      daily: "Complete today's three-question challenge."
    };

    const renderers = {
      spy: renderSpy,
      killer: renderKiller,
      blockblast: renderBlockBlast,
      rubik: renderRubik,
      findcat: renderFindCat,
      crossword: renderCrossword,
      scramble: renderScramble,
      memory: renderMemory,
      math: renderMath,
      terms: renderTerms,
      daily: renderDaily
    };

    if (!renderers[id]) return;
    renderers[id](names[id], descriptions[id]);
  }

  /* WHO IS THE SPY */
  function renderSpy(title, desc) {
    gameShell(title, desc, `
      <p>How many players?</p>
      <select id="ivSpyPlayers">
        ${[3,4,5,6,7,8,9,10].map(n => `<option>${n}</option>`).join("")}
      </select>
      <button data-iv-action="spyStart">Start Round</button>
      <div id="ivSpyArea"></div>`);
  }

  function spyStart() {
    const count = Number($("ivSpyPlayers").value);
    const secret = words[Math.floor(Math.random() * words.length)];
    const spy = Math.floor(Math.random() * count);
    state.spy = { count, secret, spy, shown: 0, votes: [] };

    $("ivSpyArea").innerHTML = `
      <h3>Player 1</h3>
      <p>Pass the device to each player privately.</p>
      <button data-iv-action="spyReveal">Reveal My Role</button>
      <div id="ivSpyReveal"></div>`;
  }

  function spyReveal() {
    const s = state.spy;
    if (!s) return;
    const area = $("ivSpyReveal");

    if (s.shown >= s.count) {
      spyVote();
      return;
    }

    const isSpy = s.shown === s.spy;
    area.innerHTML = `
      <div class="iv-secret">
        <h3>Player ${s.shown + 1}</h3>
        <p>${isSpy ? "🕵️ YOU ARE THE SPY!" : "Your secret word is:"}</p>
        <h2>${isSpy ? "Find the secret word!" : escapeHTML(s.secret)}</h2>
        <p>Remember your role. Don't let others see!</p>
        <button data-iv-action="spyNext">Hide & Pass Device</button>
      </div>`;
  }

  function spyNext() {
    state.spy.shown++;
    if (state.spy.shown >= state.spy.count) {
      spyVote();
      return;
    }
    $("ivSpyReveal").innerHTML = `
      <h3>Player ${state.spy.shown + 1}</h3>
      <button data-iv-action="spyReveal">Reveal My Role</button>`;
  }

  function spyVote() {
    const s = state.spy;
    $("ivSpyArea").innerHTML = `
      <h3>Discussion Time!</h3>
      <p>Everyone discuss and vote on who you think the spy is.</p>
      <label>Who was the spy?</label>
      <select id="ivSpyGuess">
        ${Array.from({ length: s.count }, (_, i) =>
          `<option value="${i}">Player ${i + 1}</option>`).join("")}
      </select>
      <button data-iv-action="spyCheck">Reveal Answer</button>
      <div id="ivSpyResult"></div>`;
  }

  function spyCheck() {
    const guess = Number($("ivSpyGuess").value);
    const spy = state.spy.spy;
    $("ivSpyResult").innerHTML = `
      <h3>${guess === spy ? "Correct! You found the spy!" : "The spy escaped!"}</h3>
      <p>The spy was Player ${spy + 1}.</p>
      <p>Secret word: <b>${escapeHTML(state.spy.secret)}</b></p>
      <button data-iv-action="replay">Play Again</button>`;
    if (guess === spy) addPoints(10);
  }

  /* WHO IS THE KILLER — NON-GRAPHIC MYSTERY GAME */
  function renderKiller(title, desc) {
    const mystery = mysteries[Math.floor(Math.random() * mysteries.length)];
    state.mystery = mystery;
    gameShell(title, desc, `
      <div class="iv-mystery">
        <h3>${mystery.title}</h3>
        <p>${mystery.story}</p>
        <h4>Clues</h4>
        <ul>${mystery.clues.map(c => `<li>${c}</li>`).join("")}</ul>
        <p><b>${mystery.question}</b></p>
        <div class="iv-options">
          ${mystery.options.map(o =>
            `<button data-iv-action="killerGuess" data-answer="${o}">${o}</button>`
          ).join("")}
        </div>
        <div id="ivGameResult"></div>
      </div>`);
  }

  function killerGuess(answer) {
    const correct = answer === state.mystery.answer;
    $("ivGameResult").innerHTML = `
      <h3>${correct ? "🎉 Mystery solved!" : "Not quite!"}</h3>
      <p>The most likely answer is <b>${state.mystery.answer}</b>.</p>
      <button data-iv-action="replay">Try Another Mystery</button>`;
    if (correct) addPoints(10);
  }

  /* BLOCK BLAST */
  const shapes = [
    [[0,0]],
    [[0,0],[0,1]],
    [[0,0],[1,0]],
    [[0,0],[0,1],[1,0]],
    [[0,0],[0,1],[0,2]],
    [[0,0],[1,0],[1,1]]
  ];

  function renderBlockBlast(title, desc) {
    state.board = Array.from({ length: 8 }, () => Array(8).fill(0));
    state.shape = shapes[0];
    state.score = 0;
    gameShell(title, desc, `
      <h3>Score: <span id="ivBlockScore">0</span></h3>
      <div id="ivBlockBoard" class="iv-block-board"></div>
      <p>Select a block shape:</p>
      <div class="iv-shapes">
        ${shapes.map((s, i) =>
          `<button data-iv-action="blockShape" data-index="${i}">${s.map(() => "🟪").join("")}</button>`
        ).join("")}
      </div>
      <p>Tap a starting square to place your selected shape.</p>
      <div id="ivGameMessage" class="iv-message"></div>
      <div id="ivGameResult"></div>`);
    drawBlockBoard();
  }

  function drawBlockBoard() {
    const board = $("ivBlockBoard");
    if (!board) return;
    board.innerHTML = state.board.flatMap((row, r) =>
      row.map((cell, c) =>
        `<button class="iv-block-cell ${cell ? "filled" : ""}"
          data-iv-action="blockPlace" data-r="${r}" data-c="${c}"></button>`
      )
    ).join("");
  }

  function blockPlace(r, c) {
    const shape = state.shape;
    const cells = shape.map(([y,x]) => [r+y,c+x]);
    if (cells.some(([y,x]) =>
      y >= 8 || x >= 8 || state.board[y][x]
    )) {
      message("That block won't fit there. Try another spot!");
      return;
    }

    cells.forEach(([y,x]) => state.board[y][x] = 1);

    let rows = [];
    let cols = [];

    for (let y = 0; y < 8; y++) {
      if (state.board[y].every(Boolean)) rows.push(y);
    }
    for (let x = 0; x < 8; x++) {
      if (state.board.every(row => row[x])) cols.push(x);
    }

    rows.forEach(y => state.board[y].fill(0));
    cols.forEach(x => state.board.forEach(row => row[x] = 0));

    state.score += cells.length * 5 + (rows.length + cols.length) * 20;
    $("ivBlockScore").textContent = state.score;
    drawBlockBoard();
    message("Nice placement!");

    if (state.board.every(row => row.every(Boolean))) {
      $("ivGameResult").innerHTML = `<h3>Board full!</h3><p>Final score: ${state.score}</p><button data-iv-action="replay">Play Again</button>`;
    }
  }

  /* RUBIK TILE CHALLENGE */
  function renderRubik(title, desc) {
    const colors = ["🟥","🟧","🟨","🟩","🟦","🟪","⬜","⬛","⭐"];
    state.tiles = colors.slice();
    state.moves = 0;
    for (let i = 0; i < 80; i++) {
      const a = Math.floor(Math.random() * 9);
      const b = Math.floor(Math.random() * 9);
      [state.tiles[a], state.tiles[b]] = [state.tiles[b], state.tiles[a]];
    }
    gameShell(title, desc, `
      <p>Tap two tiles to swap them. Arrange them in the original order.</p>
      <p>Moves: <span id="ivRubikMoves">0</span></p>
      <div id="ivRubikBoard" class="iv-rubik-board"></div>
      <div id="ivGameMessage" class="iv-message"></div>
      <div id="ivGameResult"></div>`);
    drawRubik();
  }

  function drawRubik() {
    $("ivRubikBoard").innerHTML = state.tiles.map((tile, i) =>
      `<button class="iv-rubik-tile" data-iv-action="rubikTile" data-index="${i}">${tile}</button>`
    ).join("");
  }

  function rubikTile(index) {
    if (state.first === undefined) {
      state.first = index;
      drawRubik();
      const btn = $("ivRubikBoard").children[index];
      if (btn) btn.classList.add("selected");
      return;
    }
    const first = state.first;
    [state.tiles[first], state.tiles[index]] = [state.tiles[index], state.tiles[first]];
    state.first = undefined;
    state.moves++;
    $("ivRubikMoves").textContent = state.moves;
    drawRubik();
    if (state.tiles.join("") === ["🟥","🟧","🟨","🟩","🟦","🟪","⬜","⬛","⭐"].join("")) {
      finishGame("Tiles arranged!");
    }
  }

  /* FIND THE CAT */
  function renderFindCat(title, desc) {
    state.cat = Math.floor(Math.random() * 25);
    state.guesses = 0;
    state.found = false;
    gameShell(title, desc, `
      <p>Tap a square to find the hidden calico cat. You have 8 tries!</p>
      <p>Attempts left: <span id="ivCatTries">8</span></p>
      <div id="ivCatBoard" class="iv-cat-board">
        ${Array.from({ length: 25 }, (_, i) =>
          `<button data-iv-action="catGuess" data-index="${i}">?</button>`
        ).join("")}
      </div>
      <div id="ivGameMessage" class="iv-message"></div>
      <div id="ivGameResult"></div>`);
  }

  function catGuess(index) {
    if (state.found || state.guesses >= 8) return;
    const button = $("ivCatBoard").children[index];
    state.guesses++;
    if (index === state.cat) {
      button.textContent = "🐈";
      state.found = true;
      finishGame("You found the calico cat!");
    } else {
      button.textContent = "·";
      button.disabled = true;
      const distance = Math.abs(Math.floor(index / 5) - Math.floor(state.cat / 5)) +
        Math.abs(index % 5 - state.cat % 5);
      message(distance <= 2 ? "Warm! You're close!" : "Cold! Try another square.");
      $("ivCatTries").textContent = 8 - state.guesses;
      if (state.guesses >= 8) {
        $("ivGameResult").innerHTML = `<p>The cat was hiding in square ${state.cat + 1} 🐈</p><button data-iv-action="replay">Try Again</button>`;
      }
    }
  }

  /* CROSSWORD */
  function renderCrossword(title, desc) {
    const clues = [
      ["A device used to type letters", "KEYBOARD"],
      ["The brain of a computer", "CPU"],
      ["A worldwide network", "INTERNET"],
      ["A language used to style websites", "CSS"],
      ["A set of instructions for a computer", "PROGRAM"]
    ];
    state.crossword = clues;
    gameShell(title, desc, `
      <p>Type your answers in the boxes. Spelling matters!</p>
      ${clues.map((c,i) => `
        <label>${i+1}. ${c[0]}</label>
        <input class="iv-crossword-input" id="ivCross${i}" placeholder="Your answer">
      `).join("")}
      <button data-iv-action="crossCheck">Check Answers</button>
      <div id="ivGameMessage" class="iv-message"></div>
      <div id="ivGameResult"></div>`);
  }

  function crossCheck() {
    let correct = 0;
    state.crossword.forEach((item, i) => {
      if ($("ivCross" + i).value.trim().toUpperCase() === item[1]) correct++;
    });
    message(`${correct} out of 5 correct.`);
    if (correct === 5) finishGame("Crossword completed!");
  }

  /* WORD SCRAMBLE */
  function renderScramble(title, desc) {
    state.word = words[Math.floor(Math.random() * words.length)];
    state.scramble = state.word.split("").sort(() => Math.random() - .5).join("");
    if (state.scramble === state.word) {
      state.scramble = state.word.slice(1) + state.word[0];
    }
    gameShell(title, desc, `
      <h2 class="iv-scrambled">${state.scramble}</h2>
      <input id="ivScrambleAnswer" placeholder="Type the correct word">
      <button data-iv-action="scrambleCheck">Submit Answer</button>
      <div id="ivGameMessage" class="iv-message"></div>
      <div id="ivGameResult"></div>`);
  }

  function scrambleCheck() {
    const answer = $("ivScrambleAnswer").value.trim().toUpperCase();
    if (answer === state.word) finishGame("Correct word!");
    else message("Not quite. Try again!");
  }

  /* MEMORY MATCH */
  function renderMemory(title, desc) {
    const icons = ["🐱","🌸","🍓","⭐","🌙","🦋","🍀","🎀"];
    state.memory = [...icons, ...icons].sort(() => Math.random() - .5);
    state.open = [];
    state.matched = [];
    state.moves = 0;
    gameShell(title, desc, `
      <p>Find all 8 matching pairs.</p>
      <p>Moves: <span id="ivMemoryMoves">0</span></p>
      <div id="ivMemoryBoard" class="iv-memory-board"></div>
      <div id="ivGameResult"></div>`);
    drawMemory();
  }

  function drawMemory() {
    $("ivMemoryBoard").innerHTML = state.memory.map((item, i) => `
      <button class="iv-memory-card" data-iv-action="memoryFlip" data-index="${i}">
        ${state.matched.includes(i) || state.open.includes(i) ? item : "?"}
      </button>`).join("");
  }

  function memoryFlip(index) {
    if (state.open.includes(index) || state.matched.includes(index) || state.open.length >= 2) return;
    state.open.push(index);
    drawMemory();

    if (state.open.length === 2) {
      state.moves++;
      $("ivMemoryMoves").textContent = state.moves;
      const [a,b] = state.open;
      if (state.memory[a] === state.memory[b]) {
        state.matched.push(a,b);
        state.open = [];
        drawMemory();
        if (state.matched.length === 16) finishGame("All pairs matched!");
      } else {
        setTimeout(() => {
          state.open = [];
          drawMemory();
        }, 700);
      }
    }
  }

  /* MATH CHALLENGE */
  function renderMath(title, desc) {
    state.score = 0;
    state.question = 0;
    state.total = 5;
    mathQuestion(title, desc);
  }

  function mathQuestion(title, desc) {
    if (state.question >= state.total) {
      gameShell(title, desc, `
        <h3>Challenge complete!</h3>
        <p>Your score: ${state.score}/5</p>
        <button data-iv-action="replay">Play Again</button>`);
      if (state.score >= 3) addPoints(10);
      return;
    }
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const ops = ["+", "-", "×"];
    const op = ops[Math.floor(Math.random() * ops.length)];
    const answer = op === "+" ? a+b : op === "-" ? a-b : a*b;
    state.answer = answer;
    gameShell(title, desc, `
      <p>Question ${state.question + 1} of 5</p>
      <h2>${a} ${op} ${b} = ?</h2>
      <input type="number" id="ivMathAnswer" placeholder="Your answer">
      <button data-iv-action="mathCheck">Submit</button>
      <div id="ivGameMessage" class="iv-message"></div>`);
  }

  function mathCheck() {
    const correct = Number($("ivMathAnswer").value) === state.answer;
    if (correct) {
      state.score++;
      message("Correct! ⭐", true);
    } else {
      message("The correct answer was " + state.answer);
    }
    state.question++;
    setTimeout(() => mathQuestion("➗ Math Challenge", "Solve five questions!"), 650);



  }

  /* GUESS THE COMPUTER TERM */
  function renderTerms(title, desc) {
    state.termIndex = Math.floor(Math.random() * terms.length);
    const item = terms[state.termIndex];

    gameShell(title, desc, `
      <h3>What term matches this description?</h3>
      <p class="iv-term-clue">${item.clue}</p>
      <div class="iv-options">
        ${item.choices.map(choice =>
          `<button data-iv-action="termGuess" data-answer="${choice}">${choice}</button>`
        ).join("")}
      </div>
      <div id="ivGameResult"></div>`);
  }

  function termGuess(answer) {
    const correct = answer === terms[state.termIndex].word;

    $("ivGameResult").innerHTML = `
      <h3>${correct ? "Correct! 💻" : "Good try!"}</h3>
      <p>Answer: ${terms[state.termIndex].word}</p>
      <button data-iv-action="replay">Next Question</button>`;

    if (correct) addPoints(5);
  }

  /* DAILY CHALLENGE */
  function renderDaily(title, desc) {
    const dailyQuestions = [
      {
        q: "What does CPU stand for?",
        a: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility"],
        correct: 0
      },
      {
        q: "Which one is used to style a webpage?",
        a: ["HTML", "CSS", "SQL"],
        correct: 1
      },
      {
        q: "What is 12 × 3?",
        a: ["36", "32", "39"],
        correct: 0
      }
    ];

    state.daily = dailyQuestions;
    state.dailyIndex = 0;
    state.dailyScore = 0;

    dailyQuestion(title, desc);
  }

  function dailyQuestion(title, desc) {
    const i = state.dailyIndex;

    if (i >= 3) {
      gameShell(title, desc, `
        <h3>Daily Challenge complete!</h3>
        <p>You got ${state.dailyScore}/3 correct.</p>
        <button data-iv-action="replay">Play Again</button>`);

      if (state.dailyScore === 3) addPoints(15);
      return;
    }

    const q = state.daily[i];

    gameShell(title, desc, `
      <p>Question ${i + 1} of 3</p>
      <h3>${q.q}</h3>
      <div class="iv-options">
        ${q.a.map((a,n) =>
          `<button data-iv-action="dailyGuess" data-index="${n}">${a}</button>`
        ).join("")}
      </div>
      <div id="ivGameMessage" class="iv-message"></div>`);
  }

  /* GAME BUTTON HANDLER */
  workspace.addEventListener("click", (event) => {
    const button = event.target.closest("[data-iv-action]");
    if (!button) return;

    const action = button.dataset.ivAction;
    const answer = button.dataset.answer;
    const index = Number(button.dataset.index);

    if (action === "back") {
      workspace.innerHTML = "";
      gameSection.scrollIntoView({ behavior: "smooth" });
    }

    if (action === "replay") showGame(currentGame);
    if (action === "spyStart") spyStart();
    if (action === "spyReveal") spyReveal();
    if (action === "spyNext") spyNext();
    if (action === "spyCheck") spyCheck();
    if (action === "killerGuess") killerGuess(answer);

    if (action === "blockShape") {
      state.shape = shapes[index];
      message("Shape selected!");
    }

    if (action === "blockPlace") {
      blockPlace(Number(button.dataset.r), Number(button.dataset.c));
    }

    if (action === "rubikTile") rubikTile(index);
    if (action === "catGuess") catGuess(index);
    if (action === "crossCheck") crossCheck();
    if (action === "scrambleCheck") scrambleCheck();
    if (action === "memoryFlip") memoryFlip(index);
    if (action === "mathCheck") mathCheck();
    if (action === "termGuess") termGuess(answer);

    if (action === "dailyGuess") {
      if (index === state.daily[state.dailyIndex].correct) {
        state.dailyScore++;
        message("Correct! ⭐", true);
      } else {
        message("Good try!");
      }

      state.dailyIndex++;

      setTimeout(() => {
        dailyQuestion("⭐ Daily Challenge", "Complete today's challenge.");
      }, 600);
    }
  });

  /* OPEN GAMES FROM GAME CARDS */
  gameSection.addEventListener("click", (event) => {
    const card = event.target.closest("[data-iv-game]");
    if (!card) return;

    event.preventDefault();
    event.stopPropagation();
    showGame(card.dataset.ivGame);
  });

  /* GAME ZONE + PROFILE NAVIGATION */
  function openSection(section) {
    if (!section) return;

    document.querySelectorAll(
      "#intro, #confirmation, #welcome, #dashboard, #studySection, #gameSection, #profileSection"
    ).forEach(el => {
      if (el) el.style.display = "none";
    });

    section.style.display = "block";
    section.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    document.querySelectorAll(
      ".bottom-nav button, .bottom-nav [data-feature]"
    ).forEach(btn => btn.classList.remove("active"));
  }

  document.addEventListener("click", (event) => {
    const feature = event.target.closest("[data-feature]");
    if (!feature) return;

    const name = feature.dataset.feature;

    if (name === "Play") {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSection(gameSection);
    }

    if (name === "Profile" && profileSection) {
      event.preventDefault();
      event.stopImmediatePropagation();
      openSection(profileSection);
      updateProfileStats();
    }
  }, true);

  /* PROFILE — LOCAL DEVICE STORAGE */
  function buildProfile() {
    if (!profileSection || $("ivSaveProfile") || $("ivProfilePanel")) return;

    const saved = store.get("profile", {});
    const panel = document.createElement("div");

    panel.id = "ivProfilePanel";
    panel.className = "iv-profile-panel";

    panel.innerHTML = `
      <div class="iv-profile-card">
        <h2>🌷 My Profile</h2>

        <div class="iv-avatar-wrap">
          <img id="ivProfileAvatar" alt="Profile picture"
            src="${saved.avatar || ""}"
            style="${saved.avatar ? "" : "display:none"}">

          <div id="ivAvatarPlaceholder"
            ${saved.avatar ? 'style="display:none"' : ""}>🐱</div>
        </div>

        <label>Choose profile picture</label>
        <input type="file" id="ivNewAvatar" accept="image/*">

        <label>Your name</label>
        <input id="ivName" maxlength="40"
          placeholder="Enter your name"
          value="${escapeHTML(saved.name || "")}">

        <label>Course</label>
        <input id="ivCourse" maxlength="60"
          placeholder="e.g. BSIT"
          value="${escapeHTML(saved.course || "")}">

        <label>Year level</label>
        <select id="ivYear">
          ${["First Year","Second Year","Third Year","Fourth Year"].map(y =>
            `<option ${saved.year === y ? "selected" : ""}>${y}</option>`
          ).join("")}
        </select>

        <label>About me</label>
        <textarea id="ivBio" maxlength="180"
          placeholder="Write something about yourself...">${escapeHTML(saved.bio || "")}</textarea>

        <button id="ivSaveProfile">Save Profile</button>
        <p id="ivProfileMessage"></p>
      </div>

      <div class="iv-profile-card">
        <h3>🏆 My Progress</h3>
        <p>Loop Points: <b id="ivProfilePoints">${points}</b></p>
        <p>Keep learning, playing, and growing!</p>
      </div>`;

    profileSection.appendChild(panel);

    $("ivNewAvatar").addEventListener("change", event => {
      const file = event.target.files[0];

      if (!file || !file.type.startsWith("image/")) return;

      if (file.size > 3 * 1024 * 1024) {
        $("ivProfileMessage").textContent =
          "Please choose an image smaller than 3 MB.";
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        const img = $("ivProfileAvatar");
        img.src = reader.result;
        img.style.display = "block";
        $("ivAvatarPlaceholder").style.display = "none";
      };

      reader.readAsDataURL(file);
    });

    $("ivSaveProfile").addEventListener("click", () => {
      const img = $("ivProfileAvatar");

      const profile = {
        name: $("ivName").value.trim(),
        course: $("ivCourse").value.trim(),
        year: $("ivYear").value,
        bio: $("ivBio").value.trim(),
        avatar: img.style.display === "none" ? "" : img.src
      };

      store.set("profile", profile);

      $("ivProfileMessage").textContent =
        "Profile saved on this device! 💜";
    });
  }

  function updateProfileStats() {
    const el = $("ivProfilePoints");
    if (el) el.textContent = points;
  }

  /* GAME ZONE DESIGN */
  const style = document.createElement("style");

  style.textContent = `
    .iv-game-panel,
    .iv-profile-card {
      background:var(--panel, #29203a);
      color:var(--text, #fff);
      border:1px solid rgba(190,160,230,.25);
      border-radius:22px;
      padding:20px;
      margin:16px 0;
      box-shadow:0 8px 25px rgba(0,0,0,.12);
    }

    .iv-game-panel h2,
    .iv-profile-card h2 {
      margin-top:8px;
    }

    .iv-game-description {
      opacity:.8;
    }

    .iv-game-panel button,
    .iv-profile-panel button {
      border:0;
      border-radius:13px;
      padding:11px 16px;
      margin:5px;
      background:#c9a6f5;
      color:#281c39;
      font-weight:800;
      cursor:pointer;
    }

    .iv-game-panel input,
    .iv-game-panel select,
    .iv-profile-panel input,
    .iv-profile-panel select,
    .iv-profile-panel textarea {
      width:100%;
      box-sizing:border-box;
      padding:12px;
      margin:7px 0 14px;
      border-radius:12px;
      border:1px solid #c9a6f5;
      background:rgba(255,255,255,.9);
      color:#241a32;
      font:inherit;
    }

    .iv-game-panel label,
    .iv-profile-panel label {
      display:block;
      font-weight:800;
      margin-top:10px;
    }

    .iv-back {
      background:#e5d8f7!important;
    }

    .iv-secret,
    .iv-win {
      background:rgba(201,166,245,.15);
      border-radius:16px;
      padding:18px;
      margin-top:15px;
      text-align:center;
    }

    .iv-options {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:8px;
    }

    .iv-options button {
      margin:0;
      min-height:48px;
    }

    .iv-message {
      margin:12px 0;
      font-weight:800;
    }

    .iv-message.success {
      color:#55bd91;
    }

    .iv-block-board {
      display:grid;
      grid-template-columns:repeat(8,1fr);
      gap:4px;
      max-width:340px;
      margin:15px auto;
      background:#8b78a5;
      padding:6px;
      border-radius:12px;
    }

    .iv-block-cell {
      aspect-ratio:1;
      border-radius:5px!important;
      padding:0!important;
      margin:0!important;
      background:#eee5fa!important;
    }

    .iv-block-cell.filled {
      background:#9c77d0!important;
    }

    .iv-shapes {
      display:flex;
      flex-wrap:wrap;
      justify-content:center;
    }

    .iv-rubik-board {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:7px;
      max-width:280px;
      margin:20px auto;
    }

    .iv-rubik-tile {
      font-size:30px;
      aspect-ratio:1;
      padding:5px!important;
    }

    .iv-rubik-tile.selected {
      outline:3px solid #55bd91;
    }

    .iv-cat-board {
      display:grid;
      grid-template-columns:repeat(5,1fr);
      gap:6px;
      max-width:340px;
      margin:18px auto;
    }

    .iv-cat-board button {
      aspect-ratio:1;
      font-size:20px;
      margin:0;
      padding:5px;
    }

    .iv-memory-board {
      display:grid;
      grid-template-columns:repeat(4,1fr);
      gap:8px;
      max-width:340px;
      margin:15px auto;
    }

    .iv-memory-card {
      aspect-ratio:1;
      font-size:27px;
      margin:0!important;
    }

    .iv-crossword-input {
      text-transform:uppercase;
    }

    .iv-scrambled {
      letter-spacing:5px;
      text-align:center;
      font-size:30px;
    }

    .iv-term-clue {
      padding:18px;
      background:rgba(201,166,245,.15);
      border-radius:14px;
    }

    .iv-profile-panel {
      max-width:650px;
      margin:15px auto;
    }

    .iv-avatar-wrap {
      width:110px;
      height:110px;
      border-radius:50%;
      overflow:hidden;
      margin:15px auto;
      display:grid;
      place-items:center;
      background:#e8d9fa;
      font-size:45px;
    }

    .iv-avatar-wrap img {
      width:100%;
      height:100%;
      object-fit:cover;
    }

    .iv-profile-card {
      text-align:left;
    }

    .iv-profile-panel textarea {
      min-height:90px;
      resize:vertical;
    }
  `;

  document.head.appendChild(style);

  buildProfile();

  document.querySelectorAll("#loopPoints, .loop-points").forEach(el => {
    el.textContent = points;
  });

  console.log("INTRO-VERTED Game Zone loaded: 11 games + Profile.");

})();


/* FIX: BOTTOM NAVIGATION ON ALL SECTIONS */
document.addEventListener("click", function(event) {
  const button = event.target.closest(".bottom-nav [data-feature]");
  if (!button) return;

  const feature = button.dataset.feature;

  if (feature !== "Home" && feature !== "Study") return;

  event.preventDefault();
  event.stopImmediatePropagation();

  // Reset inline visibility from the old navigation.
  document.querySelectorAll(
    "#intro, #confirmation, #welcome, #dashboard, #studySection, #gameSection, #profileSection"
  ).forEach(section => {
    if (section) section.style.display = "";
  });

  showScreen(feature === "Home" ? dashboard : studySection);
}, true);

console.log("INTRO-VERTED navigation fix loaded!");



/* INTRO-VERTED SUPABASE COMMUNITY LEADERBOARD */
(() => {
  const SUPABASE_URL = "https://evoaxscmqwgeoinmjmnz.supabase.co";
  const SUPABASE_KEY = "sb_publishable_L2KsvOte3DxhIt2oK3v9vQ_nAfEWJNu";

  const board = document.getElementById("ivHomeLeaderboard");
  const message = document.getElementById("ivLeaderboardMessage");

  if (!board || !window.supabase) {
    if (message) message.textContent = "Leaderboard connection unavailable.";
    return;
  }

  window.ivSupabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
const db = window.ivSupabaseClient;

  const getName = () =>
    (localStorage.getItem("introverted-nickname") || "Learner")
      .trim()
      .slice(0, 24);

  const getPoints = () => {
    try {
      return Number(JSON.parse(localStorage.getItem("iv_points"))) || 0;
    } catch {
      return 0;
    }
  };

  const getGames = () =>
    Number(localStorage.getItem("iv_games_played") || 0);

  async function ensurePlayer() {
    let { data: { session }, error } = await db.auth.getSession();
    if (error) throw error;

    if (!session) {
      const result = await db.auth.signInAnonymously();
      if (result.error) throw result.error;
      session = result.data.session;
    }

    if (!session) throw new Error("Could not create player identity.");
    return session.user.id;
  }

  async function syncPlayer() {
    const userId = await ensurePlayer();

    const { error } = await db.from("leaderboard").upsert({
      user_id: userId,
      nickname: getName(),
      total_points: getPoints(),
      games_played: getGames(),
      updated_at: new Date().toISOString()
    }, {
      onConflict: "user_id"
    });

    if (error) throw error;
  }

  async function loadLeaderboard() {
    const { data, error } = await db
      .from("leaderboard")
      .select("nickname,total_points,games_played")
      .order("total_points", { ascending: false })
      .limit(100);

    if (error) throw error;

    board.replaceChildren();

    if (!data || data.length === 0) {
      board.textContent = "No scores yet. Be the first! 💜";
      return;
    }

    data.forEach((player, index) => {
      const row = document.createElement("div");
      row.className = "leaderboard-player";

      const rank = document.createElement("div");
      rank.className = "leaderboard-rank";
      rank.textContent = ["🥇", "🥈", "🥉"][index] || `#${index + 1}`;

      const info = document.createElement("div");
      info.className = "leaderboard-player-info";

      const name = document.createElement("strong");
      name.textContent = player.nickname;

      const detail = document.createElement("small");
      detail.textContent = `${player.games_played} games played`;

      info.append(name, detail);

      const score = document.createElement("div");
      score.className = "leaderboard-player-score";
      score.textContent =
        `${Number(player.total_points).toLocaleString()} pts`;

      row.append(rank, info, score);
      board.appendChild(row);
    });
  }

  window.ivSyncLeaderboard = async function () {
    try {
      await syncPlayer();
      await loadLeaderboard();
      if (message) message.textContent = "Your score is synced! 💜";
    } catch (error) {
      console.error("Leaderboard sync error:", error);
      if (message) message.textContent =
        "Couldn't sync right now. Your local score is safe; try again later.";
    }
  };

  async function startLeaderboard() {
    try {
      await ensurePlayer();

      if (localStorage.getItem("introverted-nickname")) {
        await syncPlayer();
      }

      await loadLeaderboard();
    } catch (error) {
      console.error("Leaderboard startup error:", error);
      if (message) message.textContent =
        "Couldn't connect to the leaderboard. Please refresh later.";
    }
  }

  startLeaderboard();

  setInterval(() => {
    loadLeaderboard().catch(error =>
      console.error("Leaderboard refresh error:", error)
    );
  }, 20000);
})();

// ======================================
// INTRO-VERTED — ACCOUNT SCREEN NAVIGATION
// ======================================

const ivSignupScreen = document.getElementById("ivSignupScreen");
const ivLoginScreen = document.getElementById("ivLoginScreen");

// Include the account screens in the navigation system.
const ivPreviousShowScreen = showScreen;

showScreen = function(screen) {
  [
    intro,
    confirmation,
    welcome,
    dashboard,
    studySection,
    ivGameSection,
    ivProfileSection,
    ivSignupScreen,
    ivLoginScreen
  ].forEach(item => {
    if (item) item.classList.add("hidden");
  });

  if (screen) screen.classList.remove("hidden");
  updateBottomNavigation(screen);
};

// Welcome → Sign Up
document.getElementById("ivShowSignup")?.addEventListener("click", () => {
  showScreen(ivSignupScreen);
});

// Welcome → Sign In
document.getElementById("ivShowLogin")?.addEventListener("click", () => {
  showScreen(ivLoginScreen);
});

// Sign Up → Sign In
document.getElementById("ivBackToLogin")?.addEventListener("click", () => {
  showScreen(ivLoginScreen);
});

// Sign Up → Welcome
document.getElementById("ivBackToWelcome")?.addEventListener("click", () => {
  showScreen(welcome);
});

// Sign In → Sign Up
document.getElementById("ivBackToSignup")?.addEventListener("click", () => {
  showScreen(ivSignupScreen);
});

// Sign In → Welcome
document.getElementById("ivLoginBackToWelcome")?.addEventListener("click", () => {
  showScreen(welcome);
});


// ======================================
// INTRO-VERTED — SUPABASE ACCOUNT AUTH
// ======================================

const ivAuth = window.ivSupabaseClient;

function ivEnterAccount(user, fallbackEmail = "") {
  const username =
    user?.user_metadata?.username ||
    fallbackEmail.split("@")[0] ||
    "Learner";

  localStorage.setItem("introverted-nickname", username);
  localStorage.setItem("introverted-mode", "account");

  const greeting = dashboard.querySelector(".dashboard-header h1");
  if (greeting) greeting.textContent = `Hello, ${username}! 💜`;

  showScreen(dashboard);
}

// CREATE ACCOUNT
document.getElementById("ivSignupSubmit")?.addEventListener("click", async () => {
  if (!ivAuth) {
    alert("Account service is unavailable. Please refresh the page.");
    return;
  }

  const username = document.getElementById("ivSignupUsername").value.trim();
  const email = document.getElementById("ivSignupEmail").value.trim();
  const password = document.getElementById("ivSignupPassword").value;
  const confirmPassword = document.getElementById("ivSignupConfirm").value;
  const button = document.getElementById("ivSignupSubmit");

  if (!username || !email || !password || !confirmPassword) {
    alert("Please complete all fields.");
    return;
  }

  if (password.length < 6) {
    alert("Your password must be at least 6 characters.");
    return;
  }

  if (password !== confirmPassword) {
    alert("Your passwords do not match.");
    return;
  }

  button.disabled = true;
  button.textContent = "Creating account...";

  try {
    const { data: sessionData, error: sessionError } =
      await ivAuth.auth.getSession();

    if (sessionError) throw sessionError;

    let result;

    if (sessionData.session?.user?.is_anonymous) {
  result = await ivAuth.auth.updateUser(
    {
      email,
      password,
      data: { username }
    },
    {
      emailRedirectTo: "https://yzzimsd.github.io/INTRO-VERTED/"
    }
  );
} else {
  result = await ivAuth.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: "https://yzzimsd.github.io/INTRO-VERTED/",
      data: { username }
    }
  });
}

    if (result.error) throw result.error;

    if (result.data.session) {
      ivEnterAccount(result.data.user, email);
      alert("Your INTRO-VERTED account is ready! 💜");
    } else {
      alert(
        "Your account request was received! Please check your email for a confirmation link, then sign in."
      );
      showScreen(ivLoginScreen);
    }

  } catch (error) {
    console.error("Signup error:", error);
    alert("Could not create your account: " + error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Create Account 🌷";
  }
});

// SIGN IN
document.getElementById("ivLoginSubmit")?.addEventListener("click", async () => {
  if (!ivAuth) {
    alert("Account service is unavailable. Please refresh the page.");
    return;
  }

  const email = document.getElementById("ivLoginEmail").value.trim();
  const password = document.getElementById("ivLoginPassword").value;
  const button = document.getElementById("ivLoginSubmit");

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  button.disabled = true;
  button.textContent = "Signing in...";

  try {
    const { data, error } = await ivAuth.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    ivEnterAccount(data.user, email);
    alert("Welcome back to INTRO-VERTED! 💜");

  } catch (error) {
    console.error("Login error:", error);
    alert("Sign in failed: " + error.message);
  } finally {
    button.disabled = false;
    button.textContent = "Sign In 💜";
  }
});

// ======================================
// INTRO-VERTED — AUTOMATIC LOGIN
// ======================================

(async function checkSavedAccount() {
  if (!ivAuth) return;

  try {
    const { data, error } = await ivAuth.auth.getSession();

    if (error) throw error;

    const user = data.session?.user;

    if (user && !user.is_anonymous) {
      ivEnterAccount(user, user.email || "");
      console.log("Saved account restored! 💜");
    }
  } catch (error) {
    console.error("Automatic login error:", error);
  }
})();


/* ==========================================
   INTRO-VERTED — 3-STAGE QUIZ ENGINE
   PART 1: COMPUTER PROGRAMMING
   ========================================== */

(() => {
  const workspace = document.getElementById("studyWorkspace");

  if (!workspace || !window.ivQuizBanks) return;

  const programmingIntermediate = [
    { q: "What programming concept allows a function to call itself to solve smaller versions of a problem?", a: ["recursion", "recursive function"] },
    { q: "What is the term for a variable declared inside a function and accessible only within that function?", a: ["local variable", "local scope variable"] },
    { q: "What data structure stores elements as key-value pairs?", a: ["dictionary", "map", "hash map", "associative array"] },
    { q: "What is the process of converting source code into machine-readable instructions called?", a: ["compilation", "compiling"] },
    { q: "What type of error occurs when code violates the grammatical rules of a programming language?", a: ["syntax error"] },
    { q: "What is the programming technique of separating a problem into smaller manageable functions called?", a: ["modular programming", "modularization"] },
    { q: "What is the value returned when a function does not explicitly return a value in many languages?", a: ["null", "none", "undefined", "void"] },
    { q: "What is the term for a condition that determines whether a loop continues executing?", a: ["loop condition", "iteration condition"] },
    { q: "What is the process of locating and correcting defects in a program?", a: ["debugging"] },
    { q: "What is the name for a variable that can store a value only once after initialization in languages that support immutable variables?", a: ["constant", "immutable variable"] },
    { q: "What is the technique of testing individual functions or components separately called?", a: ["unit testing"] },
    { q: "What is the term for a function that accepts another function as an argument or returns a function?", a: ["higher order function", "higher-order function"] },
    { q: "What is the result of 17 % 5 in a language where % is the remainder operator?", a: ["2", "two"] },
    { q: "What is the process of converting a value from one data type to another called?", a: ["type conversion", "type casting", "casting"] },
    { q: "What is the term for a collection where each element is accessed through an index?", a: ["array", "indexed array"] },
    { q: "What is the programming principle that hides internal implementation details and exposes only necessary operations?", a: ["encapsulation"] },
    { q: "What is the term for a function calling itself without a reachable stopping condition?", a: ["infinite recursion", "unbounded recursion"] },
    { q: "What is the name of the logical operator that returns true only when both operands are true?", a: ["logical and", "and operator"] },
    { q: "What is the practice of checking whether input meets required rules before processing it called?", a: ["input validation", "data validation"] },
    { q: "What is the term for a value supplied to a function when it is called?", a: ["argument", "actual parameter"] }
  ];

  const programmingAdvanced = [
    { q: "What is the time complexity of binary search on a sorted array?", a: ["o(log n)", "logarithmic time", "o(logarithmic n)"] },
    { q: "What data structure is commonly used by a depth-first search algorithm to track nodes?", a: ["stack"] },
    { q: "What programming concept allows objects of different classes to be treated through a common interface?", a: ["polymorphism"] },
    { q: "What is the term for a situation where multiple threads access shared data and the result depends on execution timing?", a: ["race condition"] },
    { q: "What is the process of improving code structure without changing its external behavior called?", a: ["refactoring"] },
    { q: "What is the time complexity of a nested loop where each loop independently iterates n times?", a: ["o(n squared)", "o(n^2)", "quadratic time"] },
    { q: "What is the name of the principle that a class should have only one reason to change?", a: ["single responsibility principle"] },
    { q: "What is the technique of solving a problem by storing results of overlapping subproblems to avoid repeated work called?", a: ["dynamic programming"] },
    { q: "What is the term for a function that produces the same output for the same input without side effects?", a: ["pure function"] },
    { q: "What is the process of checking code changes before integrating them into a shared project called?", a: ["code review", "peer review"] },
    { q: "What is the term for a reference that points to memory that has already been released?", a: ["dangling pointer"] },
    { q: "What is the name of the software design principle that recommends depending on abstractions rather than concrete implementations?", a: ["dependency inversion principle"] },
    { q: "What is the process of allowing one class to acquire properties and methods from another class called?", a: ["inheritance"] },
    { q: "What is the term for a function that has more than one possible implementation depending on its input types or object?", a: ["overloading", "function overloading", "method overloading"] },
    { q: "What is the worst-case time complexity of quicksort?", a: ["o(n squared)", "o(n^2)", "quadratic time"] },
    { q: "What is the term for a system where components communicate through clearly defined interfaces while hiding their internal details?", a: ["abstraction"] },
    { q: "What is the name of the security weakness caused by failing to properly validate or encode user input before using it in a database query?", a: ["sql injection", "injection vulnerability"] },
    { q: "What is the process of ensuring that concurrent operations do not interfere with each other called?", a: ["synchronization", "thread synchronization"] },
    { q: "What is the term for a data structure in which each node points to the next node in a sequence?", a: ["linked list"] },
    { q: "What is the algorithmic strategy that explores possible solutions and abandons a path when it cannot lead to a valid solution called?", a: ["backtracking"] }
  ];

  const bank = {
    "Computer Programming": {
      Beginner: window.ivQuizBanks["Computer Programming"].map(item => ({
        type: "choice",
        question: item[0],
        choices: item[1],
        answer: item[2]
      })),
      Intermediate: programmingIntermediate.map(item => ({
        type: "identification",
        question: item.q,
        answers: item.a
      })),
      Advanced: programmingAdvanced.map(item => ({
        type: "identification",
        question: item.q,
        answers: item.a
      }))
    }
  };

  let subject = "";
  let stage = "";
  let questions = [];
  let index = 0;
  let score = 0;
  let answered = false;

  const normalize = value =>
    String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^\w\s]/g, "")
      .replace(/\s+/g, " ");

  function shuffleChoices(question) {
    const choices = question.choices.map((value, i) => ({
      value,
      correct: i === question.answer
    }));

    for (let i = choices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }

    return {
      ...question,
      choices: choices.map(item => item.value),
      answer: choices.findIndex(item => item.correct)
    };
  }

  function showSubjects() {
    workspace.innerHTML = `
      <div class="tool-topline">
        <span>🧠 STUDY TOOL</span>
        <h2>Quiz Center</h2>
        <p>Choose a subject to begin your challenge.</p>
      </div>
      <div class="study-list">
        ${Object.keys(window.ivQuizBanks).map(name => `
          <button class="study-action primary-action"
            data-stage-subject="${safeText(name)}">
            ${safeText(name)} →
          </button>
        `).join("")}
      </div>
    `;
  }

  function showStages() {
    workspace.innerHTML = `
      <div class="tool-topline">
        <span>📚 ${safeText(subject)}</span>
        <h2>Choose Your Difficulty</h2>
        <p>Each stage contains 20 questions.</p>
      </div>
      <div class="study-list">
        <button class="study-action primary-action" data-stage-level="Beginner">
          🌱 Beginner — Multiple Choice
          <small>20 questions</small>
        </button>
        <button class="study-action primary-action" data-stage-level="Intermediate">
          ⚡ Intermediate — Identification
          <small>20 questions</small>
        </button>
        <button class="study-action primary-action" data-stage-level="Advanced">
          🚀 Advanced — Identification
          <small>20 questions</small>
        </button>
        <button class="study-action subtle-action" data-stage-back>
          ← Back to Subjects
        </button>
      </div>
    `;
  }

  function startStage() {
    const stageBank = bank[subject]?.[stage];

    if (!stageBank || stageBank.length !== 20) {
      alert("This subject's question bank is not ready yet.");
      return;
    }

    questions = stageBank.map(q =>
      q.type === "choice" ? shuffleChoices(q) : { ...q }
    );

    index = 0;
    score = 0;
    answered = false;
    renderQuestion();
  }

  function renderQuestion() {
    if (index >= questions.length) {
      const percent = Math.round(score / 20 * 100);
      const key = "iv-stage-progress";
      let progress = {};

      try {
        progress = JSON.parse(localStorage.getItem(key)) || {};
      } catch {}

      progress[`${subject}|${stage}`] = {
        score,
        total: 20,
        percent,
        completedAt: new Date().toISOString()
      };

      localStorage.setItem(key, JSON.stringify(progress));

      workspace.innerHTML = `
        <div class="quiz-result">
          <span>🏆</span>
          <h2>${stage} Completed!</h2>
          <p>${safeText(subject)}</p>
          <strong>${score} / 20</strong>
          <p>${percent}%</p>
          <p>${percent >= 75 ? "Great work! 🌟" : "Keep practicing and try again! 💜"}</p>
          <button class="study-action primary-action" data-stage-again>
            Try Again
          </button>
          <button class="study-action subtle-action" data-stage-back>
            Choose Another Stage
          </button>
        </div>
      `;
      return;
    }

    const q = questions[index];
    const isChoice = q.type === "choice";

    workspace.innerHTML = `
      <div class="tool-topline">
        <span>${safeText(subject)} · ${safeText(stage)}</span>
        <h2>${stage} Quiz</h2>
        <p>Question ${index + 1} of 20</p>
      </div>
      <div class="quiz-progress">
        <span style="width:${index / 20 * 100}%"></span>
      </div>
      <div class="quiz-card">
        <h3>${safeText(q.question)}</h3>
        ${isChoice ? `
          <div class="quiz-choices">
            ${q.choices.map((choice, i) => `
              <button class="quiz-choice"
                data-stage-answer="${i}"
                ${answered ? "disabled" : ""}>
                ${String.fromCharCode(65 + i)}. ${safeText(choice)}
              </button>
            `).join("")}
          </div>
        ` : `
          <label for="stageIdentification">Your answer</label>
          <input id="stageIdentification"
            class="study-search"
            placeholder="Type your answer..."
            ${answered ? "disabled" : ""}>
          ${answered ? "" : `
            <button class="study-action primary-action"
              data-stage-submit>
              Submit Answer
            </button>
          `}
        `}
        <p id="stageFeedback" class="quiz-feedback"></p>
        ${answered ? `
          <button class="study-action primary-action"
            data-stage-next>
            ${index === 19 ? "See Results" : "Next Question →"}
          </button>
        ` : ""}
      </div>
    `;
  }

  function checkAnswer(value) {
    if (answered) return;

    const q = questions[index];
    let correct = false;

    if (q.type === "choice") {
      correct = Number(value) === q.answer;
    } else {
      const entered = normalize(value);
      correct = q.answers.some(answer =>
        normalize(answer) === entered
      );
    }

    answered = true;
    if (correct) score++;

    renderQuestion();

    const feedback = document.getElementById("stageFeedback");
    if (feedback) {
      feedback.textContent = correct
        ? "Correct! 🌟"
        : q.type === "choice"
          ? `Incorrect. Correct answer: ${q.choices[q.answer]}`
          : `Incorrect. Accepted answer: ${q.answers[0]}`;
    }
  }

  workspace.addEventListener("click", event => {
    const subjectButton = event.target.closest("[data-stage-subject]");
    if (subjectButton) {
      subject = subjectButton.dataset.stageSubject;
      showStages();
      return;
    }

    const levelButton = event.target.closest("[data-stage-level]");
    if (levelButton) {
      stage = levelButton.dataset.stageLevel;

      if (!bank[subject]) {
        alert("This subject will be added in the next update.");
        return;
      }

      startStage();
      return;
    }

    const answerButton = event.target.closest("[data-stage-answer]");
    if (answerButton) {
      checkAnswer(answerButton.dataset.stageAnswer);
      return;
    }

    if (event.target.closest("[data-stage-submit]")) {
      const input = document.getElementById("stageIdentification");
      if (!input?.value.trim()) {
        alert("Please type your answer first.");
        return;
      }
      checkAnswer(input.value);
      return;
    }

    if (event.target.closest("[data-stage-next]")) {
      index++;
      answered = false;
      renderQuestion();
      return;
    }

    if (event.target.closest("[data-stage-again]")) {
      startStage();
      return;
    }

    if (event.target.closest("[data-stage-back]")) {
      showStages();
    }
  });

  // Replace the old Quiz Center entry point.
  window.ivStartThreeStageQuiz = showSubjects;

  const oldQuizButtons = document.querySelectorAll('[data-study-tool="quiz"]');
  oldQuizButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      showSubjects();
    }, true);
  });

  console.log("INTRO-VERTED three-stage quiz engine loaded.");
})();


/* ==========================================
   INTRO-VERTED — SHARED QUIZ BANK CONNECTION
   FIXED VERSION
   ========================================== */

(() => {
  window.ivStageQuizBankRef =
    window.ivStageQuizBankRef || {};

  if (
    typeof ivQuizBanks !== "undefined" &&
    ivQuizBanks["Computer Programming"]
  ) {
    window.ivStageQuizBankRef["Computer Programming"] = {
      Beginner: ivQuizBanks["Computer Programming"].map(item => ({
        type: "choice",
        question: item[0],
        choices: item[1],
        answer: item[2]
      }))
    };
  }

  console.log("Computer Programming Beginner connected!");
})();

/* ==========================================
   INTRO-VERTED — QUIZ BANK CONNECTION
   PART 2: INTRODUCTION TO COMPUTING
   APPEND AT THE VERY BOTTOM OF app.js
   ========================================== */

(() => {
  const workspace = document.getElementById("studyWorkspace");

  // Connect to the existing quiz engine.
  // The original Part 1 must expose its bank first.
  if (!window.ivStageQuizBankRef) {
    console.error("Quiz bank connection is missing.");
    alert("Quiz connection needs one small update. Please tell me before continuing.");
    return;
  }

  const beginner = [
    {
      type: "choice",
      question: "Which statement best describes the role of an operating system?",
      choices: [
        "It manages hardware resources and provides services for applications.",
        "It converts every program directly into source code.",
        "It replaces the need for computer memory.",
        "It functions only as a tool for browsing websites."
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which component temporarily stores data and instructions currently being used by the CPU?",
      choices: [
        "Solid-state drive",
        "Random Access Memory",
        "Optical disc",
        "Read-only memory"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Which number system uses only the digits 0 and 1?",
      choices: [
        "Decimal",
        "Octal",
        "Binary",
        "Hexadecimal"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "What is the primary purpose of an algorithm?",
      choices: [
        "To increase a computer's storage capacity",
        "To replace all programming languages",
        "To describe the physical parts of a computer",
        "To provide ordered steps for solving a problem"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "Which of the following is an example of system software?",
      choices: [
        "Linux",
        "Presentation software",
        "Photo editor",
        "Spreadsheet application"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "What does the term 'data integrity' refer to?",
      choices: [
        "The speed at which data is transmitted",
        "The accuracy and consistency of data",
        "The physical size of a storage device",
        "The number of users connected to a network"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Which device converts digital signals into a form suitable for transmission over certain communication channels?",
      choices: [
        "Scanner",
        "Projector",
        "Modem",
        "Keyboard"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "Which network type generally covers a limited area such as a school laboratory?",
      choices: [
        "WAN",
        "MAN",
        "GAN",
        "LAN"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "What is the main function of a database management system?",
      choices: [
        "To organize, store, retrieve, and manage data",
        "To manufacture computer hardware",
        "To replace the computer's operating system",
        "To provide electrical power to servers"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which protocol is commonly used to securely access websites?",
      choices: [
        "FTP",
        "HTTPS",
        "SMTP",
        "POP3"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "What does CPU clock speed generally indicate?",
      choices: [
        "The amount of permanent storage available",
        "The number of installed applications",
        "The rate of the CPU's clock cycles",
        "The physical dimensions of the processor"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "Which memory type is typically non-volatile?",
      choices: [
        "Cache",
        "RAM",
        "CPU register",
        "ROM"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "Which term describes a set of rules governing communication between devices?",
      choices: [
        "Protocol",
        "Compiler",
        "Directory",
        "Interface theme"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "What is the primary purpose of an IP address?",
      choices: [
        "To identify a computer's processor model",
        "To identify a device on an IP network",
        "To encrypt every file automatically",
        "To determine the computer's storage capacity"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Which of these is an example of an input device?",
      choices: [
        "Monitor",
        "Speaker",
        "Scanner",
        "Projector"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "What does cloud computing primarily allow users to do?",
      choices: [
        "Operate computers without electricity",
        "Eliminate all cybersecurity risks",
        "Use only locally installed software",
        "Access computing resources over a network"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "Which unit represents eight bits?",
      choices: [
        "Byte",
        "Kilobyte",
        "Megabyte",
        "Gigabyte"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which security principle ensures that information is accessible only to authorized people?",
      choices: [
        "Availability",
        "Confidentiality",
        "Redundancy",
        "Compatibility"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the purpose of a compiler?",
      choices: [
        "To manage network connections",
        "To store user passwords",
        "To translate source code into another form, often machine code",
        "To physically connect computer components"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "Which component performs arithmetic and logical operations inside a CPU?",
      choices: [
        "Control Unit",
        "Power Supply Unit",
        "Network Interface Card",
        "Arithmetic Logic Unit"
      ],
      answer: 3
    }
  ];

  const intermediate = [
    {
      type: "identification",
      question: "What is the software layer that manages communication between an operating system and hardware devices?",
      answers: ["device driver", "driver"]
    },
    {
      type: "identification",
      question: "What is the process of converting human-readable domain names into IP addresses?",
      answers: ["dns resolution", "domain name resolution", "domain name system resolution"]
    },
    {
      type: "identification",
      question: "What type of memory loses its stored contents when electrical power is removed?",
      answers: ["volatile memory"]
    },
    {
      type: "identification",
      question: "What is the term for malicious software designed to secretly collect information from a user?",
      answers: ["spyware"]
    },
    {
      type: "identification",
      question: "What network topology connects every device to a central connecting device?",
      answers: ["star topology", "star"]
    },
    {
      type: "identification",
      question: "What is the smallest unit of digital information that can represent either 0 or 1?",
      answers: ["bit", "binary digit"]
    },
    {
      type: "identification",
      question: "What is the process of creating an additional copy of data to protect against loss?",
      answers: ["backup", "data backup", "backing up"]
    },
    {
      type: "identification",
      question: "What type of software manages computer resources and provides a platform for applications?",
      answers: ["operating system", "os"]
    },
    {
      type: "identification",
      question: "What is the unauthorized attempt to gain access to a computer system or network called?",
      answers: ["intrusion", "unauthorized access"]
    },
    {
      type: "identification",
      question: "What is the numerical representation used to identify a device on an IP network?",
      answers: ["ip address", "internet protocol address"]
    },
    {
      type: "identification",
      question: "What is the process of dividing a network into smaller logical networks called?",
      answers: ["subnetting", "network subnetting"]
    },
    {
      type: "identification",
      question: "What type of application software is designed to organize numerical data in rows and columns?",
      answers: ["spreadsheet", "spreadsheet software", "spreadsheet application"]
    },
    {
      type: "identification",
      question: "What is the temporary high-speed memory located close to or inside the processor called?",
      answers: ["cache memory", "cpu cache", "cache"]
    },
    {
      type: "identification",
      question: "What is the practice of confirming a user's identity before granting access called?",
      answers: ["authentication", "user authentication"]
    },
    {
      type: "identification",
      question: "What type of network typically connects devices across cities, countries, or large geographical areas?",
      answers: ["wide area network", "wan"]
    },
    {
      type: "identification",
      question: "What is the software component that allows a user to interact with a computer system called?",
      answers: ["user interface", "ui"]
    },
    {
      type: "identification",
      question: "What is the process of converting encrypted information back into readable form called?",
      answers: ["decryption", "decrypting"]
    },
    {
      type: "identification",
      question: "What is the method of organizing data into related tables to reduce unnecessary duplication called?",
      answers: ["database normalization", "normalization"]
    },
    {
      type: "identification",
      question: "What is the term for a weakness in a computer system that could be exploited by a threat?",
      answers: ["vulnerability", "security vulnerability"]
    },
    {
      type: "identification",
      question: "What is the technology that allows multiple virtual computers to run on one physical machine called?",
      answers: ["virtualization", "server virtualization"]
    }
  ];

  const advanced = [
    {
      type: "identification",
      question: "What security model requires users to prove their identity through two or more independent verification factors?",
      answers: ["multi factor authentication", "multifactor authentication", "mfa", "two factor authentication", "2fa"]
    },
    {
      type: "identification",
      question: "What distributed computing architecture divides work among multiple independent computers that communicate over a network?",
      answers: ["distributed computing", "distributed system", "distributed systems"]
    },
    {
      type: "identification",
      question: "What principle states that users should receive only the permissions necessary to perform their assigned tasks?",
      answers: ["principle of least privilege", "least privilege", "polp"]
    },
    {
      type: "identification",
      question: "What database property ensures that a transaction is treated as a complete unit rather than a partially completed operation?",
      answers: ["atomicity"]
    },
    {
      type: "identification",
      question: "What type of cyberattack overwhelms a service with traffic from many distributed sources?",
      answers: ["distributed denial of service", "ddos attack", "ddos"]
    },
    {
      type: "identification",
      question: "What computing model allows applications to use shared processing resources through internet-based services?",
      answers: ["cloud computing"]
    },
    {
      type: "identification",
      question: "What security technique transforms readable information into an unreadable form using an algorithm and a key?",
      answers: ["encryption", "cryptographic encryption"]
    },
    {
      type: "identification",
      question: "What database structure improves retrieval speed by maintaining an additional organized reference to records?",
      answers: ["database index", "index", "database indexing"]
    },
    {
      type: "identification",
      question: "What is the term for a system's ability to continue operating when one or more components fail?",
      answers: ["fault tolerance", "fault tolerant design"]
    },
    {
      type: "identification",
      question: "What architecture separates an application into presentation, processing, and data management layers?",
      answers: ["three tier architecture", "3 tier architecture", "three layer architecture", "3 layer architecture"]
    },
    {
      type: "identification",
      question: "What is the process of assigning logical addresses to network interfaces and forwarding packets between networks?",
      answers: ["routing", "ip routing", "network routing"]
    },
    {
      type: "identification",
      question: "What security approach assumes that no user or device should be trusted automatically, even inside a network?",
      answers: ["zero trust", "zero trust architecture", "zero trust security"]
    },
    {
      type: "identification",
      question: "What database mechanism ensures that concurrent transactions do not produce conflicting or inconsistent results?",
      answers: ["concurrency control", "database concurrency control"]
    },
    {
      type: "identification",
      question: "What is the ability of a system to handle increased workload by adding resources called?",
      answers: ["scalability", "system scalability"]
    },
    {
      type: "identification",
      question: "What type of backup copies only data changed since the most recent backup of any type?",
      answers: ["incremental backup"]
    },
    {
      type: "identification",
      question: "What is the security process of checking and recording the actions performed by users within a system?",
      answers: ["auditing", "security auditing", "audit logging"]
    },
    {
      type: "identification",
      question: "What is the software development approach that combines development and IT operations to improve delivery and reliability?",
      answers: ["devops", "development and operations"]
    },
    {
      type: "identification",
      question: "What is the measure of the time required for a system to respond to a request?",
      answers: ["latency", "response latency"]
    },
    {
      type: "identification",
      question: "What type of database is designed to store and process highly connected data through nodes and relationships?",
      answers: ["graph database", "graph db"]
    },
    {
      type: "identification",
      question: "What is the process of restoring a system and its data after a major disruption called?",
      answers: ["disaster recovery", "it disaster recovery"]
    }
  ];

  const validBank = {
    Beginner: beginner,
    Intermediate: intermediate,
    Advanced: advanced
  };

  // Confirm that every stage contains exactly 20 questions.
  for (const [stage, questions] of Object.entries(validBank)) {
    if (questions.length !== 20) {
      console.error("Invalid question count:", stage, questions.length);
      return;
    }
  }

  // Register the subject in the existing quiz engine.
  window.ivStageQuizBankRef["Introduction to Computing"] = validBank;

  console.log("Introduction to Computing: 60 questions registered.");
})();



// ==========================================
// INTRO-VERTED — PART 3
// MATHEMATICS IN THE MODERN WORLD
// 20 BEGINNER + 20 INTERMEDIATE + 20 ADVANCED
// ==========================================

(() => {
  window.ivStageQuizBankRef = window.ivStageQuizBankRef || {};

  const beginner = [
    {
      type: "choice",
      question: "A student deposits ₱5,000 in an account earning 4% simple interest annually. How much interest is earned after one year?",
      choices: ["₱100", "₱200", "₱400", "₱500"],
      answer: 1
    },
    {
      type: "choice",
      question: "Which measure of central tendency is most affected by extremely large or small values?",
      choices: ["Mean", "Median", "Mode", "Quartile"],
      answer: 0
    },
    {
      type: "choice",
      question: "A fair six-sided die is rolled once. What is the probability of obtaining an even number?",
      choices: ["1/6", "1/3", "1/2", "2/3"],
      answer: 2
    },
    {
      type: "choice",
      question: "What is the next term in the sequence 3, 7, 11, 15, ...?",
      choices: ["17", "18", "19", "20"],
      answer: 2
    },
    {
      type: "choice",
      question: "A product priced at ₱800 is discounted by 15%. What is its sale price?",
      choices: ["₱680", "₱700", "₱720", "₱740"],
      answer: 0
    },
    {
      type: "choice",
      question: "Which statement best describes inductive reasoning?",
      choices: [
        "Applying a proven rule to a specific case",
        "Drawing a general conclusion from observed patterns",
        "Rejecting all conclusions based on evidence",
        "Using definitions without examining examples"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Find the median of the data set: 4, 8, 10, 12, 16.",
      choices: ["8", "9", "10", "12"],
      answer: 2
    },
    {
      type: "choice",
      question: "If 5 notebooks cost ₱175, how much will 8 notebooks cost at the same rate?",
      choices: ["₱250", "₱260", "₱270", "₱280"],
      answer: 3
    },
    {
      type: "choice",
      question: "Which of the following is a proposition?",
      choices: [
        "The number 12 is even.",
        "Please close the door.",
        "What time is it?",
        "x + 3 = 7"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "A class has 18 women and 12 men. What percentage of the class are men?",
      choices: ["30%", "40%", "45%", "60%"],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the range of the values 6, 9, 13, 17, and 21?",
      choices: ["13", "14", "15", "16"],
      answer: 2
    },
    {
      type: "choice",
      question: "Which financial concept describes interest earned on both the original principal and accumulated interest?",
      choices: [
        "Simple interest",
        "Discount rate",
        "Depreciation",
        "Compound interest"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "If a map uses a scale of 1:100,000, what real distance is represented by 3 cm on the map?",
      choices: ["3 km", "30 km", "300 m", "300 km"],
      answer: 0
    },
    {
      type: "choice",
      question: "What is the mode of the data set 2, 4, 4, 5, 7, 8?",
      choices: ["2", "4", "5", "7"],
      answer: 1
    },
    {
      type: "choice",
      question: "Which statement is logically equivalent to 'If it rains, the ground becomes wet'?",
      choices: [
        "If the ground is wet, it rained.",
        "If it does not rain, the ground is wet.",
        "If the ground is not wet, it did not rain.",
        "If it rains, the ground is not wet."
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "A salary of ₱20,000 increases by 10%. What is the new salary?",
      choices: ["₱21,000", "₱21,500", "₱21,800", "₱22,000"],
      answer: 3
    },
    {
      type: "choice",
      question: "What is the value of 25% expressed as a decimal?",
      choices: ["0.25", "2.5", "0.025", "25.0"],
      answer: 0
    },
    {
      type: "choice",
      question: "A survey asks 100 students about their preferred learning platform. What is the sample?",
      choices: [
        "All students in the country",
        "The 100 students surveyed",
        "All learning platforms",
        "The survey questions"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Which of the following is an example of a geometric sequence?",
      choices: [
        "2, 5, 8, 11",
        "1, 3, 6, 10",
        "3, 6, 12, 24",
        "4, 7, 10, 13"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "If the probability of an event is 0.8, what is the probability that it will not occur?",
      choices: ["0.2", "0.4", "0.6", "0.8"],
      answer: 0
    }
  ];

  const intermediate = [
    {
      type: "identification",
      question: "What measure divides an ordered data set into two equal halves?",
      answers: ["median"]
    },
    {
      type: "identification",
      question: "What is the statistical measure obtained by subtracting the lowest value from the highest value?",
      answers: ["range"]
    },
    {
      type: "identification",
      question: "What type of reasoning moves from specific observations toward a general conclusion?",
      answers: ["inductive reasoning", "induction"]
    },
    {
      type: "identification",
      question: "What type of reasoning applies a general rule to reach a conclusion about a specific case?",
      answers: ["deductive reasoning", "deduction"]
    },
    {
      type: "identification",
      question: "What is the original amount of money invested or borrowed before interest is added?",
      answers: ["principal", "principal amount"]
    },
    {
      type: "identification",
      question: "What is the statistical term for the average obtained by dividing the sum of values by the number of values?",
      answers: ["arithmetic mean", "mean"]
    },
    {
      type: "identification",
      question: "What is the branch of mathematics concerned with collecting, organizing, analyzing, and interpreting data?",
      answers: ["statistics"]
    },
    {
      type: "identification",
      question: "What is the amount charged for borrowing money, usually expressed as a percentage of the principal?",
      answers: ["interest rate", "rate of interest"]
    },
    {
      type: "identification",
      question: "What is the value that appears most frequently in a data set?",
      answers: ["mode"]
    },
    {
      type: "identification",
      question: "What is the probability of an event that is certain to happen?",
      answers: ["1", "one", "100%", "100 percent"]
    },
    {
      type: "identification",
      question: "What is the process of selecting a smaller group from a population for statistical study?",
      answers: ["sampling"]
    },
    {
      type: "identification",
      question: "What is the mathematical term for a statement that is either true or false, but not both?",
      answers: ["proposition", "logical proposition"]
    },
    {
      type: "identification",
      question: "What is the amount deducted from the original price of an item?",
      answers: ["discount"]
    },
    {
      type: "identification",
      question: "What is the sequence in which each term is obtained by adding a fixed number to the previous term?",
      answers: ["arithmetic sequence", "arithmetic progression"]
    },
    {
      type: "identification",
      question: "What is the sequence in which each term is obtained by multiplying the previous term by a fixed nonzero number?",
      answers: ["geometric sequence", "geometric progression"]
    },
    {
      type: "identification",
      question: "What is the statistical measure describing how spread out values are around the mean?",
      answers: ["standard deviation"]
    },
    {
      type: "identification",
      question: "What is the term for the entire group of individuals or observations being studied?",
      answers: ["population"]
    },
    {
      type: "identification",
      question: "What is the financial process of calculating the present value of a future amount?",
      answers: ["discounting"]
    },
    {
      type: "identification",
      question: "What is the logical operation that is true only when both component propositions are true?",
      answers: ["conjunction", "logical conjunction"]
    },
    {
      type: "identification",
      question: "What is the logical operation that reverses the truth value of a proposition?",
      answers: ["negation", "logical negation"]
    }
  ];

  const advanced = [
    {
      type: "identification",
      question: "What statistical concept describes the average squared distance of observations from the mean?",
      answers: ["variance", "population variance"]
    },
    {
      type: "identification",
      question: "What is the statistical term for the value below which a specified percentage of observations fall?",
      answers: ["percentile"]
    },
    {
      type: "identification",
      question: "What measure of relative dispersion is calculated by dividing the standard deviation by the mean and multiplying by 100?",
      answers: ["coefficient of variation", "cv"]
    },
    {
      type: "identification",
      question: "What is the logical argument form that concludes a statement from a conditional premise and its antecedent?",
      answers: ["modus ponens"]
    },
    {
      type: "identification",
      question: "What is the logical argument form that denies the consequent of a conditional statement to infer the denial of its antecedent?",
      answers: ["modus tollens"]
    },
    {
      type: "identification",
      question: "What financial concept refers to the current worth of money to be received or paid in the future?",
      answers: ["present value", "pv"]
    },
    {
      type: "identification",
      question: "What is the future value of an investment when interest is calculated on both principal and accumulated interest called?",
      answers: ["compound amount", "future value under compound interest"]
    },
    {
      type: "identification",
      question: "What statistical measure represents the difference between the third quartile and the first quartile?",
      answers: ["interquartile range", "iqr"]
    },
    {
      type: "identification",
      question: "What is the logical statement formed by reversing the hypothesis and conclusion of a conditional statement?",
      answers: ["converse"]
    },
    {
      type: "identification",
      question: "What is the logical statement formed by negating both the hypothesis and conclusion of a conditional statement without reversing them?",
      answers: ["inverse"]
    },
    {
      type: "identification",
      question: "What is the logical statement formed by reversing and negating both parts of a conditional statement?",
      answers: ["contrapositive"]
    },
    {
      type: "identification",
      question: "What sampling method divides a population into groups and randomly selects members from each group?",
      answers: ["stratified random sampling", "stratified sampling"]
    },
    {
      type: "identification",
      question: "What is the statistical relationship in which two variables tend to change together, without necessarily implying causation?",
      answers: ["correlation"]
    },
    {
      type: "identification",
      question: "What is the financial term for a series of equal payments made at regular intervals?",
      answers: ["annuity"]
    },
    {
      type: "identification",
      question: "What is the mathematical method of estimating an unknown population parameter using sample data?",
      answers: ["statistical estimation", "estimation"]
    },
    {
      type: "identification",
      question: "What is the probability rule stating that the probability of the union of two mutually exclusive events equals the sum of their probabilities?",
      answers: ["addition rule of probability", "addition rule"]
    },
    {
      type: "identification",
      question: "What is the probability of an event occurring given that another event has already occurred called?",
      answers: ["conditional probability"]
    },
    {
      type: "identification",
      question: "What is the logical principle stating that a proposition and its negation cannot both be true at the same time?",
      answers: ["law of noncontradiction", "law of non contradiction"]
    },
    {
      type: "identification",
      question: "What is the statistical phenomenon in which an extreme observation is likely to be followed by a value closer to the average?",
      answers: ["regression to the mean", "regression toward the mean"]
    },
    {
      type: "identification",
      question: "What is the financial measure of the rate at which an investment's value grows over time, accounting for compounding?",
      answers: ["compound annual growth rate", "cagr"]
    }
  ];

  const bank = {
    Beginner: beginner,
    Intermediate: intermediate,
    Advanced: advanced
  };

  for (const [stage, questions] of Object.entries(bank)) {
    if (questions.length !== 20) {
      console.error("Invalid question count:", stage, questions.length);
      return;
    }
  }

  window.ivStageQuizBankRef["Mathematics in the Modern World"] = bank;

  console.log("Mathematics in the Modern World: 60 questions registered.");
})();


// ==========================================
// INTRO-VERTED — PART 4
// PHYSICS FOR COMPUTING
// 20 BEGINNER + 20 INTERMEDIATE + 20 ADVANCED
// ==========================================

(() => {
  window.ivStageQuizBankRef = window.ivStageQuizBankRef || {};

  const beginner = [
    {
      type: "choice",
      question: "Which SI unit is used to measure electric current?",
      choices: ["Volt", "Ampere", "Ohm", "Watt"],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the SI unit of electrical resistance?",
      choices: ["Joule", "Watt", "Ohm", "Coulomb"],
      answer: 2
    },
    {
      type: "choice",
      question: "Which particle carries a negative electric charge?",
      choices: ["Proton", "Neutron", "Nucleus", "Electron"],
      answer: 3
    },
    {
      type: "choice",
      question: "What happens to the current in a circuit if voltage increases while resistance remains constant?",
      choices: [
        "Current increases",
        "Current decreases",
        "Current becomes zero",
        "Resistance doubles"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which device converts electrical energy into light energy?",
      choices: ["Transformer", "LED", "Resistor", "Capacitor"],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the SI unit of power?",
      choices: ["Volt", "Ampere", "Watt", "Ohm"],
      answer: 2
    },
    {
      type: "choice",
      question: "Which law states that voltage equals current multiplied by resistance?",
      choices: [
        "Newton's First Law",
        "Faraday's Law",
        "Coulomb's Law",
        "Ohm's Law"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "Which material is commonly used as a semiconductor in electronic devices?",
      choices: ["Silicon", "Rubber", "Wood", "Glass"],
      answer: 0
    },
    {
      type: "choice",
      question: "What is the function of a resistor in an electrical circuit?",
      choices: [
        "To store magnetic energy",
        "To limit or control current",
        "To generate electricity",
        "To convert AC into DC"
      ],
      answer: 1
    },
    {
      type: "choice",
      question: "Which form of energy is stored in a charged capacitor?",
      choices: [
        "Mechanical energy",
        "Nuclear energy",
        "Electrical potential energy",
        "Chemical energy"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "What happens when two like electric charges are brought close together?",
      choices: [
        "They attract",
        "They disappear",
        "They become neutral",
        "They repel"
      ],
      answer: 3
    },
    {
      type: "choice",
      question: "Which quantity is measured in volts?",
      choices: [
        "Electric potential difference",
        "Electric current",
        "Resistance",
        "Power"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which type of current periodically changes direction?",
      choices: ["Direct current", "Alternating current", "Static current", "Ground current"],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the primary purpose of a fuse?",
      choices: [
        "To increase voltage",
        "To store charge",
        "To protect a circuit from excessive current",
        "To improve signal frequency"
      ],
      answer: 2
    },
    {
      type: "choice",
      question: "Which electromagnetic wave is commonly used for wireless communication?",
      choices: ["Gamma rays", "X-rays", "Ultraviolet rays", "Radio waves"],
      answer: 3
    },
    {
      type: "choice",
      question: "What is the approximate speed of light in a vacuum?",
      choices: [
        "3 × 10^8 m/s",
        "3 × 10^6 m/s",
        "3 × 10^4 m/s",
        "3 × 10^2 m/s"
      ],
      answer: 0
    },
    {
      type: "choice",
      question: "Which component stores electrical charge temporarily?",
      choices: ["Diode", "Capacitor", "Switch", "Transistor"],
      answer: 1
    },
    {
      type: "choice",
      question: "What is the SI unit of frequency?",
      choices: ["Newton", "Joule", "Hertz", "Pascal"],
      answer: 2
    },
    {
      type: "choice",
      question: "Which device allows current to flow mainly in one direction?",
      choices: ["Resistor", "Inductor", "Capacitor", "Diode"],
      answer: 3
    },
    {
      type: "choice",
      question: "What is the total resistance of two 4-ohm resistors connected in series?",
      choices: ["8 ohms", "4 ohms", "2 ohms", "16 ohms"],
      answer: 0
    }
  ];

  const intermediate = [
    {
      type: "identification",
      question: "What law states that the total current entering a junction equals the total current leaving it?",
      answers: ["kirchhoffs current law", "kirchhoff's current law", "kcl"]
    },
    {
      type: "identification",
      question: "What law states that the algebraic sum of voltage changes around a closed loop is zero?",
      answers: ["kirchhoffs voltage law", "kirchhoff's voltage law", "kvl"]
    },
    {
      type: "identification",
      question: "What is the rate of flow of electric charge through a conductor called?",
      answers: ["electric current", "current"]
    },
    {
      type: "identification",
      question: "What is the opposition to the flow of alternating current caused by resistance and reactance called?",
      answers: ["impedance"]
    },
    {
      type: "identification",
      question: "What is the number of complete cycles of a periodic signal per second?",
      answers: ["frequency"]
    },
    {
      type: "identification",
      question: "What is the time required for one complete cycle of a periodic wave?",
      answers: ["period", "time period"]
    },
    {
      type: "identification",
      question: "What electronic component amplifies or switches electrical signals using a semiconductor?",
      answers: ["transistor"]
    },
    {
      type: "identification",
      question: "What is the opposition offered by an inductor or capacitor to alternating current called?",
      answers: ["reactance"]
    },
    {
      type: "identification",
      question: "What is the process of converting alternating current into direct current?",
      answers: ["rectification"]
    },
    {
      type: "identification",
      question: "What is the process of converting direct current into alternating current?",
      answers: ["inversion", "dc to ac conversion"]
    },
    {
      type: "identification",
      question: "What is the energy transferred per unit time in an electrical circuit?",
      answers: ["electrical power", "power"]
    },
    {
      type: "identification",
      question: "What is the instrument used to measure electric current in a circuit?",
      answers: ["ammeter"]
    },
    {
      type: "identification",
      question: "What instrument measures the potential difference between two points?",
      answers: ["voltmeter"]
    },
    {
      type: "identification",
      question: "What is the semiconductor region formed when p-type and n-type materials are joined?",
      answers: ["pn junction", "p-n junction"]
    },
    {
      type: "identification",
      question: "What is the phenomenon in which a changing magnetic field induces an electromotive force?",
      answers: ["electromagnetic induction", "magnetic induction"]
    },
    {
      type: "identification",
      question: "What is the minimum energy required to remove an electron from a material's surface?",
      answers: ["work function"]
    },
    {
      type: "identification",
      question: "What is the opposition to current flow that occurs in a circuit element?",
      answers: ["resistance", "electrical resistance"]
    },
    {
      type: "identification",
      question: "What is the device used to increase or decrease AC voltage through electromagnetic induction?",
      answers: ["transformer"]
    },
    {
      type: "identification",
      question: "What is the maximum displacement of a wave from its equilibrium position called?",
      answers: ["amplitude"]
    },
    {
      type: "identification",
      question: "What is the distance between two consecutive points in phase on a wave called?",
      answers: ["wavelength"]
    }
  ];

  const advanced = [
    {
      type: "identification",
      question: "What theorem states that a linear circuit can be replaced by an equivalent voltage source in series with a resistance?",
      answers: ["thevenins theorem", "thevenin's theorem"]
    },
    {
      type: "identification",
      question: "What theorem states that a linear circuit can be represented by an equivalent current source in parallel with a resistance?",
      answers: ["nortons theorem", "norton's theorem"]
    },
    {
      type: "identification",
      question: "What principle states that the current through a load is maximum when load resistance equals source resistance in a resistive network?",
      answers: ["maximum power transfer theorem", "maximum power transfer"]
    },
    {
      type: "identification",
      question: "What is the ratio of the useful output power to the input power of a system?",
      answers: ["efficiency", "power efficiency"]
    },
    {
      type: "identification",
      question: "What is the opposition to alternating current that combines resistance and reactance called?",
      answers: ["impedance"]
    },
    {
      type: "identification",
      question: "What is the frequency at which an RLC circuit's inductive and capacitive reactances are equal called?",
      answers: ["resonant frequency", "resonance frequency"]
    },
    {
      type: "identification",
      question: "What is the ratio of the real power to apparent power in an AC circuit?",
      answers: ["power factor"]
    },
    {
      type: "identification",
      question: "What is the semiconductor device commonly used to control current through a gate terminal called?",
      answers: ["mosfet", "metal oxide semiconductor field effect transistor"]
    },
    {
      type: "identification",
      question: "What is the gradual loss of electrical energy in a capacitor due to internal resistance called?",
      answers: ["dielectric loss", "capacitor loss"]
    },
    {
      type: "identification",
      question: "What is the frequency range of a signal containing most of its significant energy called?",
      answers: ["bandwidth"]
    },
    {
      type: "identification",
      question: "What is the minimum sampling frequency required to reconstruct a band-limited signal without aliasing?",
      answers: ["nyquist rate", "nyquist frequency", "twice the maximum frequency"]
    },
    {
      type: "identification",
      question: "What phenomenon causes different frequency components of a signal to appear as lower frequencies after insufficient sampling?",
      answers: ["aliasing"]
    },
    {
      type: "identification",
      question: "What is the ratio of output signal power to noise power called?",
      answers: ["signal to noise ratio", "signal-to-noise ratio", "snr"]
    },
    {
      type: "identification",
      question: "What is the energy band in a semiconductor that contains mobile electrons called?",
      answers: ["conduction band"]
    },
    {
      type: "identification",
      question: "What is the energy band in a semiconductor that is normally occupied by valence electrons called?",
      answers: ["valence band"]
    },
    {
      type: "identification",
      question: "What is the process of adding controlled impurities to a pure semiconductor to change its electrical properties?",
      answers: ["doping", "semiconductor doping"]
    },
    {
      type: "identification",
      question: "What is the time constant of a simple RC circuit equal to?",
      answers: ["resistance times capacitance", "rc", "rc time constant"]
    },
    {
      type: "identification",
      question: "What is the physical quantity measured in webers and representing magnetic flux?",
      answers: ["magnetic flux"]
    },
    {
      type: "identification",
      question: "What is the phenomenon in which an alternating magnetic field induces an opposing electromotive force in a conductor?",
      answers: ["lenzs law", "lenz's law"]
    },
    {
      type: "identification",
      question: "What is the conversion of an analog signal into a digital representation through sampling and quantization called?",
      answers: ["analog to digital conversion", "analog-to-digital conversion", "adc"]
    }
  ];

  const bank = {
    Beginner: beginner,
    Intermediate: intermediate,
    Advanced: advanced
  };

  for (const [stage, questions] of Object.entries(bank)) {
    if (questions.length !== 20) {
      console.error("Invalid question count:", stage, questions.length);
      return;
    }
  }

  window.ivStageQuizBankRef["Physics for Computing"] = bank;

  console.log("Physics for Computing: 60 questions registered.");
})();


/* ==================================================
   INTRO-VERTED — FINAL THREE-STAGE QUIZ ENGINE
   Connects all four subjects and all quiz stages
   ================================================== */

(() => {
  const workspace = document.getElementById("studyWorkspace");
  if (!workspace) return;

  const banks = window.ivStageQuizBankRef || {};

  // Add the missing Computer Programming stages.
  banks["Computer Programming"] = banks["Computer Programming"] || {};

  banks["Computer Programming"].Intermediate = [
    {type:"identification",question:"What is the process of finding and correcting errors in a program?",answers:["debugging"]},
    {type:"identification",question:"What programming structure repeatedly executes a block of instructions while a condition is true?",answers:["while loop","while"]},
    {type:"identification",question:"What is a named storage location used to hold a value that can change during program execution?",answers:["variable"]},
    {type:"identification",question:"What is a collection of related values stored under one identifier and accessed using indexes?",answers:["array"]},
    {type:"identification",question:"What is a reusable block of code designed to perform a particular task called?",answers:["function","method"]},
    {type:"identification",question:"What is the process of converting source code into machine code before execution?",answers:["compilation","compile"]},
    {type:"identification",question:"What error occurs when a program violates the grammar rules of its programming language?",answers:["syntax error"]},
    {type:"identification",question:"What is a named value passed into a function when it is called?",answers:["argument","actual parameter"]},
    {type:"identification",question:"What is the variable listed in a function definition that receives an argument called?",answers:["parameter","formal parameter"]},
    {type:"identification",question:"What programming structure chooses between alternative execution paths based on a condition?",answers:["conditional statement","selection statement","if statement"]},
    {type:"identification",question:"What is the process of dividing a complex problem into smaller manageable parts?",answers:["decomposition","problem decomposition"]},
    {type:"identification",question:"What is the value returned by a function to the code that called it called?",answers:["return value"]},
    {type:"identification",question:"What is a variable declared inside a function and accessible only within its local scope called?",answers:["local variable"]},
    {type:"identification",question:"What is the programming error that occurs while a program is running called?",answers:["runtime error","run time error"]},
    {type:"identification",question:"What is the process of arranging data in a particular order, such as ascending or descending?",answers:["sorting"]},
    {type:"identification",question:"What is the process of locating a particular item within a collection of data?",answers:["searching","search algorithm"]},
    {type:"identification",question:"What is a loop that executes its body at least once before checking its condition?",answers:["do while loop","do-while loop"]},
    {type:"identification",question:"What is the comparison of two values to determine their relationship called?",answers:["relational operation","comparison operation","comparison"]},
    {type:"identification",question:"What is the process of writing instructions in a language that a computer can execute called?",answers:["programming","coding"]},
    {type:"identification",question:"What is a diagram that represents the sequence and decisions of an algorithm using symbols?",answers:["flowchart"]}
  ];

  banks["Computer Programming"].Advanced = [
    {type:"identification",question:"What programming concept allows an object to take different forms through a shared interface?",answers:["polymorphism"]},
    {type:"identification",question:"What object-oriented principle combines data and the methods that operate on that data?",answers:["encapsulation"]},
    {type:"identification",question:"What object-oriented concept allows a class to acquire properties and behaviors from another class?",answers:["inheritance"]},
    {type:"identification",question:"What is the process of calling a function from within its own definition called?",answers:["recursion","recursive call"]},
    {type:"identification",question:"What is the time-complexity notation describing an algorithm's upper bound called?",answers:["big o notation","big-o notation","o notation"]},
    {type:"identification",question:"What data structure follows the Last In, First Out principle?",answers:["stack"]},
    {type:"identification",question:"What data structure follows the First In, First Out principle?",answers:["queue"]},
    {type:"identification",question:"What data structure stores elements as nodes connected through references or pointers?",answers:["linked list"]},
    {type:"identification",question:"What is the process of hiding implementation details while exposing essential functionality called?",answers:["abstraction"]},
    {type:"identification",question:"What is a function that accepts another function as an argument or returns a function called?",answers:["higher order function","higher-order function"]},
    {type:"identification",question:"What is the condition in which two or more threads access shared data without proper coordination called?",answers:["race condition"]},
    {type:"identification",question:"What programming technique allows multiple tasks to make progress during overlapping periods?",answers:["concurrency","concurrent programming"]},
    {type:"identification",question:"What is the process of breaking a program into independent modules with defined responsibilities called?",answers:["modularization","modular programming"]},
    {type:"identification",question:"What is a method that automatically runs when an object is created called?",answers:["constructor"]},
    {type:"identification",question:"What is the process of converting an object into a format suitable for storage or transmission called?",answers:["serialization"]},
    {type:"identification",question:"What is the programming practice of writing tests before implementing the corresponding functionality called?",answers:["test driven development","test-driven development","tdd"]},
    {type:"identification",question:"What is the technique of solving a problem by dividing it into smaller instances of the same problem called?",answers:["divide and conquer","divide-and-conquer"]},
    {type:"identification",question:"What is the data structure that organizes values in parent-child relationships called?",answers:["tree","tree data structure"]},
    {type:"identification",question:"What is the technique of storing previously computed results to avoid repeating expensive operations called?",answers:["memoization"]},
    {type:"identification",question:"What is the process of restructuring code to improve its design without changing its external behavior called?",answers:["refactoring","code refactoring"]}
  ];

// FIX: Ensure Computer Programming Beginner is registered
if (
  typeof ivQuizBanks !== "undefined" &&
  ivQuizBanks["Computer Programming"]
) {
  banks["Computer Programming"] =
    banks["Computer Programming"] || {};

  banks["Computer Programming"].Beginner =
    ivQuizBanks["Computer Programming"].map(item => ({
      type: "choice",
      question: item[0],
      choices: item[1],
      answer: item[2]
    }));
}

  // Validate all subject banks.
  const requiredSubjects = [
    "Computer Programming",
    "Introduction to Computing",
    "Mathematics in the Modern World",
    "Physics for Computing"
  ];

  const requiredStages = ["Beginner", "Intermediate", "Advanced"];

  for (const subject of requiredSubjects) {
    if (!banks[subject]) {
      console.error("Missing subject bank:", subject);
      alert("Missing question bank: " + subject);
      return;
    }

    for (const stage of requiredStages) {
      if (!Array.isArray(banks[subject][stage]) || banks[subject][stage].length !== 20) {
        console.error("Invalid question bank:", subject, stage);
        alert(subject + " — " + stage + " must have exactly 20 questions.");
        return;
      }
    }
  }

  window.ivStageQuizBankRef = banks;

  const STORAGE_KEY = "iv-three-stage-progress-v2";

  let subject = "";
  let stage = "";
  let questions = [];
  let index = 0;
  let score = 0;
  let answered = false;
  let selectedAnswer = null;
  let currentChoices = [];
  let currentCorrect = -1;

  function getSaved() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveStage() {
    const saved = getSaved();
    saved[subject] = saved[subject] || {};
    saved[subject][stage] = {
      score,
      index,
      completed: index >= questions.length,
      updatedAt: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s]/g, "")
      .replace(/\s+/g, " ");
  }

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function addStyles() {
    if (document.getElementById("iv-final-quiz-styles")) return;

    const style = document.createElement("style");
    style.id = "iv-final-quiz-styles";
    style.textContent = `
      .ivq-wrap{max-width:850px;margin:0 auto;padding:20px;color:var(--text-color,#fff)}
      .ivq-panel{padding:22px;border:1px solid rgba(180,150,255,.25);border-radius:20px;background:rgba(120,95,160,.10)}
      .ivq-title{font-size:clamp(22px,5vw,30px);font-weight:800;margin:0 0 8px}
      .ivq-muted{opacity:.75;font-size:14px}
      .ivq-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-top:20px}
      .ivq-btn{width:100%;padding:14px 16px;border:1px solid rgba(190,160,255,.35);border-radius:13px;background:rgba(160,130,220,.13);color:inherit;font:inherit;text-align:left;cursor:pointer;margin-top:10px}
      .ivq-btn:hover{background:rgba(160,130,220,.25)}
      .ivq-primary{background:#9273d8;color:white;border:0;text-align:center;font-weight:700}
      .ivq-option{display:block;width:100%;text-align:left;margin:10px 0;padding:14px;border:1px solid rgba(180,150,255,.35);border-radius:12px;background:rgba(150,120,200,.10);color:inherit;font:inherit;cursor:pointer}
      .ivq-option:disabled{cursor:default;opacity:.9}
      .ivq-option.ivq-selected{border:2px solid #a98bff;background:rgba(150,120,255,.25)}
      .ivq-option.ivq-correct{border:2px solid #43b98b;background:rgba(67,185,139,.16)}
      .ivq-option.ivq-wrong{border:2px solid #d87587;background:rgba(216,117,135,.15)}
      .ivq-input{box-sizing:border-box;width:100%;padding:15px;border-radius:12px;border:1px solid rgba(180,150,255,.4);background:rgba(255,255,255,.08);color:inherit;font:inherit;margin:15px 0}
      .ivq-progress{height:9px;border-radius:20px;background:rgba(150,130,180,.2);overflow:hidden;margin:16px 0}
      .ivq-progress span{display:block;height:100%;background:#a88af0;transition:width .2s}
      .ivq-feedback{padding:13px;border-radius:12px;margin-top:14px}
      .ivq-good{background:rgba(67,185,139,.15)}
      .ivq-bad{background:rgba(216,117,135,.15)}
      .ivq-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
      .ivq-actions button{flex:1;min-width:110px}
      .ivq-back{margin-bottom:18px}
    `;
    document.head.appendChild(style);
  }

  function shell(content) {
    addStyles();
    workspace.innerHTML = `<div class="ivq-wrap">${content}</div>`;
    workspace.scrollIntoView({behavior:"smooth", block:"start"});
  }

  function showSubjects() {
    subject = "";
    const saved = getSaved();

    shell(`
      <div class="ivq-panel">
        <button class="ivq-btn ivq-back" data-ivq-action="exit">← Back</button>
        <h2 class="ivq-title">Study Quiz Center</h2>
        <p class="ivq-muted">Choose a subject to begin your 3-stage assessment.</p>
        <div class="ivq-grid">
          ${requiredSubjects.map(name => {
            const records = saved[name] || {};
            const completed = requiredStages.filter(level => records[level]?.completed).length;
            return `
              <button class="ivq-btn" data-ivq-subject="${escapeHTML(name)}">
                <strong>${escapeHTML(name)}</strong><br>
                <small>${completed}/3 stages completed</small>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `);
  }

  function showStages() {
    const saved = getSaved()[subject] || {};

    shell(`
      <div class="ivq-panel">
        <button class="ivq-btn ivq-back" data-ivq-action="subjects">← Subjects</button>
        <h2 class="ivq-title">${escapeHTML(subject)}</h2>
        <p class="ivq-muted">Each stage contains 20 questions.</p>
        <div class="ivq-grid">
          ${requiredStages.map(level => {
            const record = saved[level];
            const status = record?.completed
              ? `Completed • Score: ${record.score}/20`
              : record
                ? `Saved progress • Score: ${record.score}/20`
                : "Not started";
            return `
              <button class="ivq-btn" data-ivq-stage="${level}">
                <strong>${level}</strong><br>
                <small>${status}</small>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `);
  }

  function startStage(level, reset = false) {
    stage = level;
    questions = [...banks[subject][stage]];
    index = 0;
    score = 0;
    answered = false;
    selectedAnswer = null;

    const saved = getSaved()[subject]?.[stage];

    if (saved && !reset && !saved.completed) {
      index = Math.min(saved.index || 0, questions.length);
      score = saved.score || 0;
    }

    renderQuestion();
  }

  function prepareChoices(question) {
    const entries = question.choices.map((choice, originalIndex) => ({
      text: choice,
      correct: originalIndex === question.answer
    }));

    const shuffled = shuffle(entries);
    currentChoices = shuffled.map(item => item.text);
    currentCorrect = shuffled.findIndex(item => item.correct);
  }

  function renderQuestion() {
    if (index >= questions.length) {
      finishStage();
      return;
    }

    answered = false;
    selectedAnswer = null;

    const question = questions[index];
    const isChoice = question.type === "choice";

    if (isChoice) prepareChoices(question);

    const progress = (index / questions.length) * 100;

    shell(`
      <div class="ivq-panel">
        <button class="ivq-btn ivq-back" data-ivq-action="stages">← Back to stages</button>
        <p class="ivq-muted">${escapeHTML(subject)} • ${stage}</p>
        <h2 class="ivq-title">Question ${index + 1} of 20</h2>
        <div class="ivq-progress"><span style="width:${progress}%"></span></div>
        <p class="ivq-muted">Current score: ${score}/20</p>
        <h3 style="font-size:19px;line-height:1.5;margin:22px 0">${escapeHTML(question.question)}</h3>
        <div id="ivq-answer-area">
          ${isChoice
            ? currentChoices.map((choice, i) => `
                <button class="ivq-option" data-ivq-choice="${i}">
                  ${String.fromCharCode(65 + i)}. ${escapeHTML(choice)}
                </button>
              `).join("")
            : `
                <input class="ivq-input" id="ivq-identification" type="text"
                  placeholder="Type your answer here..." autocomplete="off">
                <button class="ivq-btn ivq-primary" data-ivq-action="check">Check answer</button>
              `
          }
        </div>
        <div id="ivq-feedback"></div>
        <div class="ivq-actions" id="ivq-next-area"></div>
      </div>
    `);
  }

  function showFeedback(correct, acceptedAnswer) {
    const feedback = document.getElementById("ivq-feedback");
    const nextArea = document.getElementById("ivq-next-area");

    feedback.innerHTML = `
      <div class="ivq-feedback ${correct ? "ivq-good" : "ivq-bad"}">
        <strong>${correct ? "Correct!" : "Not quite."}</strong>
        ${correct ? "Well done!" : `Accepted answer: ${escapeHTML(acceptedAnswer)}`}
      </div>
    `;

    nextArea.innerHTML = `
      <button class="ivq-btn ivq-primary" data-ivq-action="next">
        ${index === 19 ? "See Results" : "Next Question →"}
      </button>
    `;
  }

  function checkChoice(choiceIndex) {
    if (answered) return;
    answered = true;

    const correct = choiceIndex === currentCorrect;
    if (correct) score++;

    document.querySelectorAll("[data-ivq-choice]").forEach(button => {
      const i = Number(button.dataset.ivqChoice);
      button.disabled = true;
      if (i === currentCorrect) button.classList.add("ivq-correct");
      else if (i === choiceIndex) button.classList.add("ivq-wrong");
    });

    saveStage();
    showFeedback(correct, currentChoices[currentCorrect]);
  }

  function checkIdentification() {
    if (answered) return;

    const input = document.getElementById("ivq-identification");
    const value = normalize(input?.value);

    if (!value) {
      if (input) input.focus();
      return;
    }

    answered = true;
    const accepted = questions[index].answers || [];
    const correct = accepted.some(answer => normalize(answer) === value);

    if (correct) score++;

    if (input) input.disabled = true;

    const checkButton = workspace.querySelector('[data-ivq-action="check"]');
    if (checkButton) checkButton.disabled = true;

    saveStage();
    showFeedback(correct, accepted[0] || "No answer provided");
  }

  function nextQuestion() {
    if (!answered) return;
    index++;
    saveStage();
    renderQuestion();
  }

  function finishStage() {
    const saved = getSaved();
    saved[subject] = saved[subject] || {};
    saved[subject][stage] = {
      score,
      index: 20,
      completed: true,
      updatedAt: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));

    shell(`
      <div class="ivq-panel" style="text-align:center">
        <h2 class="ivq-title">Stage Completed!</h2>
        <p class="ivq-muted">${escapeHTML(subject)} • ${stage}</p>
        <div style="font-size:48px;font-weight:800;margin:25px 0">${score}/20</div>
        <p>You have completed all 20 questions.</p>
        <div class="ivq-actions">
          <button class="ivq-btn" data-ivq-action="retry">Try Again</button>
          <button class="ivq-btn ivq-primary" data-ivq-action="stages">Back to Stages</button>
        </div>
      </div>
    `);
  }

  // Capture quiz clicks before the older quiz engine.
  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const quizButton = target.closest('[data-study-tool="quiz"]');
    if (quizButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showSubjects();
      return;
    }

    const subjectButton = target.closest("[data-ivq-subject]");
    if (subjectButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      subject = subjectButton.dataset.ivqSubject;
      showStages();
      return;
    }

    const stageButton = target.closest("[data-ivq-stage]");
    if (stageButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      startStage(stageButton.dataset.ivqStage);
      return;
    }

    const choiceButton = target.closest("[data-ivq-choice]");
    if (choiceButton) {
      event.preventDefault();
      event.stopImmediatePropagation();
      checkChoice(Number(choiceButton.dataset.ivqChoice));
      return;
    }

    const actionButton = target.closest("[data-ivq-action]");
    if (!actionButton) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    switch (actionButton.dataset.ivqAction) {
      case "exit":
        workspace.innerHTML = "";
        break;
      case "subjects":
        showSubjects();
        break;
      case "stages":
        showStages();
        break;
      case "check":
        checkIdentification();
        break;
      case "next":
        nextQuestion();
        break;
      case "retry":
        startStage(stage, true);
        break;
    }
  }, true);

  console.log("INTRO-VERTED final three-stage quiz engine loaded.");
})();


/* ==========================================
   INTRO-VERTED — USAGE TRACKING
   ========================================== */

(() => {
  const db = window.ivSupabaseClient;

  if (!db) {
    console.warn("INTRO-VERTED analytics: Supabase unavailable.");
    return;
  }

  let visitorId = localStorage.getItem("iv_visitor_id");

  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem("iv_visitor_id", visitorId);
  }

  let sessionStart = Date.now();
  let activeSection = "Home";
  let saving = false;

  document.querySelectorAll("[data-feature]").forEach(button => {
    button.addEventListener("click", () => {
      activeSection = button.dataset.feature || "Home";
    });
  });

  async function saveUsage() {
    if (saving || !sessionStart) return;

    const duration = Math.floor((Date.now() - sessionStart) / 1000);

    if (duration < 1) return;

    saving = true;
    const startedAt = new Date(sessionStart).toISOString();
    sessionStart = null;

    try {
      const { error } = await db
        .from("iv_usage_sessions")
        .insert({
          visitor_id: visitorId,
          started_at: startedAt,
          ended_at: new Date().toISOString(),
          duration_seconds: duration,
          page_section: activeSection
        });

      if (error) throw error;

      console.log("INTRO-VERTED usage saved!");
    } catch (error) {
      console.error("Usage tracking error:", error);
    } finally {
      saving = false;
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      saveUsage();
    } else if (!sessionStart) {
      sessionStart = Date.now();
    }
  });

  window.addEventListener("pagehide", saveUsage);

  console.log("INTRO-VERTED usage tracking activated!");
})();


// INTRO-VERTED — LOGOUT BUTTON
document.getElementById("ivLogoutButton")?.addEventListener("click", async () => {
  const confirmLogout = confirm("Are you sure you want to log out?");

  if (!confirmLogout) return;

  const button = document.getElementById("ivLogoutButton");
  button.disabled = true;
  button.textContent = "Logging out...";

  try {
    const { error } = await ivAuth.auth.signOut();

    if (error) throw error;

    localStorage.removeItem("introverted-nickname");
    localStorage.removeItem("introverted-mode");

    alert("You have successfully logged out! 💜");
    showScreen(welcome);

  } catch (error) {
    console.error("Logout error:", error);
    alert("Unable to log out. Please try again.");
    button.disabled = false;
    button.textContent = "Log Out";
  }
});

