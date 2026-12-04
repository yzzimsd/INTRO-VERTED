
const intro = document.getElementById("intro");
const welcome = document.getElementById("welcome");
const dashboard = document.getElementById("dashboard");

const themeToggle = document.getElementById("themeToggle");
const soundToggle = document.getElementById("soundToggle");

let soundEnabled = true;
let introTimer;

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

// ORIGINAL SOUND EFFECT USING WEB AUDIO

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
      0.08,
      audio.currentTime + 0.08 + index * 0.08
    );
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      audio.currentTime + 1.3
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(audio.currentTime);
    oscillator.stop(audio.currentTime + 1.4);
  });

  setTimeout(() => audio.close(), 2000);
}

soundToggle.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  soundToggle.textContent = soundEnabled
    ? "🔊 Sound On"
    : "🔇 Sound Off";

  if (soundEnabled) playChime();
});

// PARTICLE EFFECTS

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
  welcome.classList.add("hidden");
  dashboard.classList.add("hidden");

  screen.classList.remove("hidden");
}

function enterWelcome() {
  clearTimeout(introTimer);
  showScreen(welcome);
}

document.getElementById("enterBtn").addEventListener(
  "click",
  () => {
    playChime();
    enterWelcome();
  }
);

document.getElementById("skipBtn").addEventListener(
  "click",
  enterWelcome
);

// CINEMATIC INTRO AUTO DURATION

introTimer = setTimeout(() => {
  enterWelcome();
}, 12000);

// LOGIN AND SIGNUP PLACEHOLDERS

document.getElementById("loginBtn").addEventListener(
  "click",
  () => {
    alert("Login system will be added in the next development stage.");
  }
);

document.getElementById("signupBtn").addEventListener(
  "click",
  () => {
    alert("Account registration will be added in the next development stage.");
  }
);

// GUEST MODE

document.getElementById("guestBtn").addEventListener(
  "click",
  () => {
    localStorage.setItem("introverted-mode", "guest");
    showScreen(dashboard);
  }
);

// FEATURE NAVIGATION PLACEHOLDERS

document.querySelectorAll("[data-feature]").forEach(button => {
  button.addEventListener("click", () => {
    const feature = button.dataset.feature;

    if (feature === "Home") {
      showScreen(dashboard);
      return;
    }

    alert(feature + " is coming soon!");
  });
});

document.getElementById("aiButton").addEventListener(
  "click",
  () => {
    alert("LoopAI is coming soon!");
  }
);
