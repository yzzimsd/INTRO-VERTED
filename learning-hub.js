/* ==========================================
   INTRO-VERTED — LEARNING HUB
   Coding • Laboratory • Capstone • IT
========================================== */

(() => {
  "use strict";

  const categories = [
    {
      id: "coding",
      icon: "💻",
      title: "Coding Academy",
      description: "Learn programming from the basics.",
      topics: [
        ["C++", "Variables, data types, operators, conditions, loops, functions, arrays, and OOP."],
        ["Python", "Syntax, variables, input/output, conditions, loops, functions, lists, and dictionaries."],
        ["Java", "Java basics, classes, objects, methods, inheritance, and exception handling."],
        ["HTML & CSS", "Build webpages using elements, forms, layouts, responsive design, and styling."],
        ["JavaScript", "Variables, functions, DOM, events, arrays, objects, and asynchronous basics."],
        ["SQL", "Database basics, SELECT, INSERT, UPDATE, DELETE, JOIN, and queries."],
        ["C#", "Syntax, variables, conditions, loops, methods, classes, and objects."],
        ["PHP", "PHP syntax, forms, sessions, database connections, and CRUD basics."]
      ]
    },
    {
      id: "laboratory",
      icon: "🧪",
      title: "Laboratory Companion",
      description: "Prepare for hands-on laboratory activities.",
      topics: [
        ["Before the Laboratory", "Understand objectives, requirements, tools, and expected outputs."],
        ["Step-by-Step Activities", "Follow organized practical exercises and instructions."],
        ["Debugging Guide", "Understand common syntax, logic, and runtime errors."],
        ["Troubleshooting", "Learn how to investigate problems and test possible solutions."],
        ["Laboratory Reports", "Organize objectives, procedures, results, screenshots, and conclusions."]
      ]
    },
    {
      id: "capstone",
      icon: "🎓",
      title: "Capstone Project Center",
      description: "Learn how to plan and develop a project.",
      topics: [
        ["Project Ideas", "Explore practical project concepts and identify real-world problems."],
        ["Research Title", "Learn how to create clear and focused project titles."],
        ["Planning", "Define objectives, scope, users, and project requirements."],
        ["System Design", "Understand flowcharts, use-case diagrams, and database models."],
        ["Development", "Organize frontend, backend, database, and testing tasks."],
        ["Documentation", "Prepare project chapters, references, and technical documentation."],
        ["Presentation", "Prepare demonstrations and practice explaining your system."]
      ]
    },
    {
      id: "database",
      icon: "🗄️",
      title: "Database & System Development",
      description: "Understand how information systems work.",
      topics: [
        ["Database Fundamentals", "Tables, records, fields, primary keys, and foreign keys."],
        ["ER Diagrams", "Entities, attributes, relationships, and cardinality."],
        ["SQL Practice", "Create tables and perform basic database operations."],
        ["CRUD Operations", "Create, read, update, and delete records."],
        ["System Development Life Cycle", "Planning, analysis, design, development, testing, and maintenance."]
      ]
    },
    {
      id: "anatomy",
      icon: "🫀",
      title: "Human Anatomy",
      description: "Explore the human body and its systems.",
      topics: [
        ["Skeletal System", "Bones, joints, and body support."],
        ["Muscular System", "Muscle types and movement."],
        ["Circulatory System", "Heart, blood, and circulation."],
        ["Respiratory System", "Lungs and breathing."],
        ["Digestive System", "Organs involved in digestion."],
        ["Nervous System", "Brain, spinal cord, and nerves."],
        ["Other Body Systems", "Explore the urinary, endocrine, immune, and reproductive systems."]
      ]
    },
    {
      id: "it-tools",
      icon: "🛠️",
      title: "IT Tools & Software",
      description: "Get familiar with useful technology tools.",
      topics: [
        ["Development Tools", "Code editors, IDEs, and development environments."],
        ["Version Control", "Git, GitHub, repositories, commits, and branches."],
        ["Operating Systems", "Files, folders, processes, and basic system concepts."],
        ["Networking", "IP addresses, DNS, routers, and network fundamentals."],
        ["Cybersecurity", "Passwords, privacy, safe browsing, and basic security concepts."]
      ]
    },
    {
      id: "documentation",
      icon: "📐",
      title: "Diagrams & Documentation",
      description: "Learn to organize technical information.",
      topics: [
        ["Flowcharts", "Represent processes using standard symbols."],
        ["Use Case Diagrams", "Describe how users interact with a system."],
        ["Class Diagrams", "Understand classes, attributes, and relationships."],
        ["ER Diagrams", "Visualize database structures."],
        ["Technical Writing", "Write clear system descriptions and documentation."]
      ]
    }
  ];
const lessonData = {
  "C++": {
    "Variables and Data Types": {
      title: "Variables and Data Types",
      explanation: `
        Variables are containers used to store information.

        Common C++ data types:

        • int - stores whole numbers
        • float - stores decimal numbers
        • double - stores more precise decimal numbers
        • char - stores a single character
        • string - stores text
        • bool - stores true or false

        Every variable needs a data type and a name.
      `,
      example: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 18;
    string name = "Alex";
    double grade = 95.5;

    cout << name << endl;
    cout << age << endl;
    cout << grade << endl;

    return 0;
}`,
      challenge: "Create a variable named score with a value of 100.",
      answer: "int score = 100;"
    }
  }
};

  const style = document.createElement("style");
  style.textContent = `
    #ivLearningButton {
      display:block;width:100%;margin:16px 0;padding:17px;
      border:1px solid var(--mint);border-radius:18px;
      background:var(--panel);color:var(--text);
      text-align:left;font:inherit;cursor:pointer;
    }
    #ivLearningButton strong,#ivLearningButton small {display:block;}
    #ivLearningButton strong {font-size:16px;margin:5px 0;}
    #ivLearningButton small {color:var(--muted);}
    #ivLearningHub {
      position:fixed;inset:0;z-index:9999;
      display:none;overflow-y:auto;
      padding:20px 16px 40px;
      background:var(--bg);color:var(--text);
      box-sizing:border-box;
    }
    #ivLearningHub.iv-open {display:block;}
    .iv-hub-wrap {max-width:850px;margin:auto;}
    .iv-hub-top {
      display:flex;justify-content:space-between;
      align-items:center;gap:12px;margin-bottom:20px;
    }
    .iv-hub-top h1 {font-size:25px;margin:5px 0;}
    .iv-hub-back,.iv-hub-action {
      border:0;border-radius:12px;padding:11px 15px;
      background:var(--primary);color:var(--text);
      font:inherit;font-weight:700;cursor:pointer;
    }
    .iv-hub-search {
      width:100%;box-sizing:border-box;padding:14px;
      border-radius:14px;border:1px solid var(--mint);
      background:var(--panel);color:var(--text);
      font:inherit;margin:10px 0 18px;
    }
    .iv-hub-grid {
      display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));
      gap:12px;
    }
    .iv-hub-card,.iv-hub-topic {
      padding:16px;border:1px solid var(--mint);
      border-radius:17px;background:var(--panel);
      color:var(--text);text-align:left;font:inherit;
      cursor:pointer;
    }
    .iv-hub-card span {font-size:27px;display:block;margin-bottom:9px;}
    .iv-hub-card strong,.iv-hub-card small {display:block;}
    .iv-hub-card small {color:var(--muted);margin-top:6px;}
    .iv-hub-detail {
      margin-top:16px;padding:18px;
      border:1px solid var(--mint);border-radius:18px;
      background:var(--panel);
    }
    .iv-hub-detail h2 {margin-top:0;}
    .iv-hub-topic {width:100%;margin:7px 0;display:block;}
    .iv-hub-topic small {display:block;color:var(--muted);margin-top:6px;}
    .iv-hub-editor {
      width:100%;min-height:180px;box-sizing:border-box;
      padding:13px;border-radius:12px;
      border:1px solid var(--mint);
      background:var(--bg);color:var(--text);
      font:13px monospace;margin:10px 0;
    }
    .iv-hub-preview {
      width:100%;height:250px;border:1px solid var(--mint);
      border-radius:12px;background:white;
    }
    .iv-hub-note {
      padding:12px;border-radius:12px;
      background:var(--bg);color:var(--muted);
      font-size:13px;line-height:1.6;
    }
  `;
  document.head.appendChild(style);

  function init() {
    const dashboard = document.getElementById("dashboard");
    const learningCard = dashboard?.querySelector('[data-feature="LearningHub"]');

    if (!dashboard || !learningCard || document.getElementById("ivLearningHub")) return;

    const hub = document.createElement("section");
    hub.id = "ivLearningHub";
    hub.innerHTML = `
      <div class="iv-hub-wrap">
        <div class="iv-hub-top">
          <div>
            <p>🌷 YOUR LEARNING SPACE</p>
            <h1>Learning Hub</h1>
            <small>Learn • Practice • Build • Grow</small>
          </div>
          <button class="iv-hub-back" id="ivHubClose">✕ Close</button>
        </div>
        <input id="ivHubSearch" class="iv-hub-search"
          placeholder="Search lessons and topics..." />
        <div id="ivHubCategories" class="iv-hub-grid"></div>
        <div id="ivHubDetail" class="iv-hub-detail">
          <h2>Welcome to your Learning Hub! 💜</h2>
          <p>Choose a category to explore its lessons and topics.</p>
        </div>
      </div>
    `;
    document.body.appendChild(hub);

    const categoryArea = hub.querySelector("#ivHubCategories");
    const detail = hub.querySelector("#ivHubDetail");
    const search = hub.querySelector("#ivHubSearch");

    function renderCategories(filter = "") {
      categoryArea.innerHTML = "";
      const term = filter.toLowerCase();

      categories
        .filter(category =>
          `${category.title} ${category.description} ${category.topics.flat().join(" ")}`
            .toLowerCase().includes(term)
        )
        .forEach(category => {
          const card = document.createElement("button");
          card.className = "iv-hub-card";
          card.innerHTML = `
            <span>${category.icon}</span>
            <strong>${category.title}</strong>
            <small>${category.description}</small>
          `;
          card.addEventListener("click", () => openCategory(category));
          categoryArea.appendChild(card);
        });
    }

    function openCategory(category) {
      detail.innerHTML = `
        <h2>${category.icon} ${category.title}</h2>
        <p>${category.description}</p>
        <div id="ivHubTopics"></div>
        <button class="iv-hub-action" id="ivHubBack">← All Categories</button>
      `;

      const topics = detail.querySelector("#ivHubTopics");

      category.topics.forEach(([title, description]) => {
        const topic = document.createElement("button");
        topic.className = "iv-hub-topic";
        topic.innerHTML = `<strong>${title}</strong><small>${description}</small>`;
        topic.addEventListener("click", () => openTopic(category, title, description));
        topics.appendChild(topic);
      });

      detail.querySelector("#ivHubBack").addEventListener("click", () => {
        detail.innerHTML = `
          <h2>Welcome back! 💜</h2>
          <p>Choose another category to continue learning.</p>
        `;
      });
    }

    function openTopic(category, title, description) {
      detail.innerHTML = `
        <p>${category.icon} ${category.title}</p>
        <h2>${title}</h2>
        <p>${description}</p>
        ${lessonData[category.title === "Coding Academy" ? title : ""] ? `
  <h3>📖 Lesson Explanation</h3>
  <p>${lessonData[title].explanation.replace(/\n/g, "<br>")}</p>

  <h3>💻 Code Example</h3>
  <textarea class="iv-hub-editor" readonly>${lessonData[title].example}</textarea>

  <h3>✍️ Practice Challenge</h3>
  <p>${lessonData[title].challenge}</p>

  <input id="ivHubAnswer" class="iv-hub-search"
    placeholder="Type your answer here...">

  <button class="iv-hub-action" id="ivHubCheck">Check Answer</button>
  <p id="ivHubFeedback"></p>
` : `
  <h3>Learning Guide</h3>
  <p>Start by understanding the basic concepts of ${title}.
  Read the topic description, review examples from your class,
  and practice what you have learned.</p>
`}
        <div class="iv-hub-note">
          📌 Study tip: Write down important terms, try a small example,
          and explain the concept in your own words.
        </div>
        <h3>Practice Checklist</h3>
        <label><input type="checkbox"> I reviewed the lesson.</label><br><br>
        <label><input type="checkbox"> I understand the main concepts.</label><br><br>
        <label><input type="checkbox"> I tried a practice activity.</label><br><br>
        ${category.id === "coding" && ["HTML & CSS", "JavaScript"].includes(title)
          ? `<h3>Code Playground</h3>
             <p>Try a small HTML example below.</p>
             <textarea id="ivHubCode" class="iv-hub-editor"><h1>Hello, INTRO-VERTED!</h1>
<p>My first webpage.</p>
<button onclick="document.querySelector('p').textContent='It works!'">Click me</button></textarea>
             <button class="iv-hub-action" id="ivHubRun">▶ Run Preview</button>
             <iframe class="iv-hub-preview" id="ivHubPreview"
               sandbox="allow-scripts"></iframe>`
          : ""}
        <br><br>
        <button class="iv-hub-action" id="ivHubTopicBack">← Back to Topics</button>
      `;

const checkButton = detail.querySelector("#ivHubCheck");

if (checkButton) {
  checkButton.addEventListener("click", () => {
    const answer = detail.querySelector("#ivHubAnswer").value.trim();
    const feedback = detail.querySelector("#ivHubFeedback");
    const correct = lessonData[title].answer;

    if (answer.toLowerCase() === correct.toLowerCase()) {
      feedback.textContent = "🎉 Correct! Great job!";
      feedback.style.color = "green";
    } else {
      feedback.textContent = "Not quite. Review the example and try again!";
      feedback.style.color = "orange";
    }
  });
}

      const run = detail.querySelector("#ivHubRun");
      if (run) {
        run.addEventListener("click", () => {
          const code = detail.querySelector("#ivHubCode").value;
          detail.querySelector("#ivHubPreview").srcdoc = code;
        });
      }

      detail.querySelector("#ivHubTopicBack").addEventListener("click", () => {
        openCategory(category);
      });
    }

    document.addEventListener("click", (event) => {
  const card = event.target.closest('[data-feature="LearningHub"]');
  if (!card) return;

  event.preventDefault();
  event.stopImmediatePropagation();

  hub.classList.add("iv-open");
  renderCategories();
  search.value = "";

  detail.innerHTML = `
    <h2>Welcome to your Learning Hub! 💜</h2>
    <p>Choose a category to explore its lessons and topics.</p>
  `;
}, true);

    hub.querySelector("#ivHubClose").addEventListener("click", () => {
      hub.classList.remove("iv-open");
    });

    search.addEventListener("input", () => {
      renderCategories(search.value);
    });

    renderCategories();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
