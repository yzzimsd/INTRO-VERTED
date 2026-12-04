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

