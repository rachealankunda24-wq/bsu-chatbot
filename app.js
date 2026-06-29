// BSU Campus Assistant — App Logic

// ── State ────────────────────────────────────────────────────────────────────
let conversationHistory = [];
let apiKey = sessionStorage.getItem("bsu_api_key") || "";
let activeCategory = "all";
let settingsOpen = false;
let sidebarOpen = false;

// ── Init ─────────────────────────────────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  if (apiKey) {
    document.getElementById("apiKeyInput").value = apiKey;
  }
  renderWelcome();
  updateChips();
});

// ── Key management ───────────────────────────────────────────────────────────
function saveKey(val) {
  apiKey = val.trim();
  sessionStorage.setItem("bsu_api_key", apiKey);
}

// ── Sidebar / settings ───────────────────────────────────────────────────────
function toggleSidebar() {
  sidebarOpen = !sidebarOpen;
  document.getElementById("sidebar").classList.toggle("open", sidebarOpen);
}

function toggleSettings() {
  settingsOpen = !settingsOpen;
  const panel = document.getElementById("settingsPanel");
  panel.classList.toggle("open", settingsOpen);
  if (settingsOpen) {
    setTimeout(() => document.getElementById("apiKeyInput").focus(), 50);
  }
}

// Close panels when clicking outside
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.getElementById("settingsPanel");
  const settingsBtn = document.querySelector(".settings-btn");

  if (sidebarOpen && !sidebar.contains(e.target) && !toggle.contains(e.target)) {
    sidebarOpen = false;
    sidebar.classList.remove("open");
  }
  if (settingsOpen && !panel.contains(e.target) && !settingsBtn.contains(e.target)) {
    settingsOpen = false;
    panel.classList.remove("open");
  }
});

// ── Category filter ───────────────────────────────────────────────────────────
function filterCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  event.currentTarget.classList.add("active");
  updateChips();

  const catMsg = cat === "all"
    ? "Sure! Ask me anything about campus — academics, health, finance, tech, housing, and more."
    : `Showing services under <strong>${capitalize(cat)}</strong>. What would you like to know?`;

  appendMessage("bot", catMsg);
  scrollBottom();
}

function updateChips() {
  const chipsBar = document.getElementById("chipsBar");
  const chipsByCategory = {
    all: [
      "Where is financial aid?",
      "How do I get a transcript?",
      "I need mental health support",
      "IT help with Wi-Fi",
      "Campus dining hours",
      "Find a study room"
    ],
    academics: [
      "How do I register for classes?",
      "Where is academic advising?",
      "I need a tutor",
      "Writing center hours",
      "Get official transcripts"
    ],
    finance: [
      "Where is the financial aid office?",
      "How do I pay my tuition bill?",
      "Apply for scholarships",
      "Bursar's office location",
      "Set up a payment plan"
    ],
    health: [
      "I need to see a doctor",
      "Mental health counseling",
      "Rec center hours",
      "Where is the Health Center?",
      "Counseling services"
    ],
    campus: [
      "How do I find housing?",
      "What clubs can I join?",
      "Campus dining options",
      "International student help",
      "Campus safety"
    ],
    tech: [
      "Wi-Fi isn't working",
      "Reset my BSU password",
      "Canvas login help",
      "Where is the IT help desk?",
      "Software for students"
    ]
  };

  const chips = chipsByCategory[activeCategory] || chipsByCategory.all;
  chipsBar.innerHTML =
    `<span class="chips-label">Try asking:</span>` +
    chips.map(c => `<button class="chip" onclick="sendChip(this)">${c}</button>`).join("");
}

// ── Welcome message ───────────────────────────────────────────────────────────
function renderWelcome() {
  const chatArea = document.getElementById("chatArea");
  chatArea.innerHTML = `
    <div class="welcome-block">
      <div class="welcome-icon">🦅</div>
      <h1 class="welcome-title">Hi! I'm your BSU Campus Assistant</h1>
      <p class="welcome-sub">
        I can help you find any campus service, locate offices, check hours, and get website links.
        Just ask in plain language — no special commands needed.
      </p>
      <div class="welcome-cards">
        <div class="w-card" onclick="sendChip(this)" data-msg="Where is the Financial Aid Office?">
          <div class="w-card-icon">💳</div>
          <div class="w-card-label">Financial Aid</div>
        </div>
        <div class="w-card" onclick="sendChip(this)" data-msg="I need mental health counseling">
          <div class="w-card-icon">💚</div>
          <div class="w-card-label">Counseling</div>
        </div>
        <div class="w-card" onclick="sendChip(this)" data-msg="Where is Bracken Library?">
          <div class="w-card-icon">📚</div>
          <div class="w-card-label">Library</div>
        </div>
        <div class="w-card" onclick="sendChip(this)" data-msg="IT help — I can't log in">
          <div class="w-card-icon">💻</div>
          <div class="w-card-label">IT Support</div>
        </div>
      </div>
    </div>`;
}

// ── Sending messages ───────────────────────────────────────────────────────────
function sendChip(el) {
  const text = el.dataset?.msg || el.textContent.trim();
  document.getElementById("userInput").value = text;
  sendMessage();
}

async function sendMessage() {
  const input = document.getElementById("userInput");
  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  clearWelcome();

  appendMessage("user", escapeHtml(text));
  conversationHistory.push({ role: "user", content: text });

  if (!apiKey) {
    appendMessage("bot", `⚠️ To get AI-powered answers, please add your Anthropic API key using the <strong>⚙ Settings</strong> button in the top right.<br><br>You can get a free API key at <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a>.`);
    scrollBottom();
    return;
  }

  const typingId = showTyping();
  scrollBottom();

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: conversationHistory
      })
    });

    removeTyping(typingId);

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const msg = err?.error?.message || `API error ${response.status}`;
      if (response.status === 401) {
        appendMessage("bot", `❌ <strong>Invalid API key.</strong> Please check your key in ⚙ Settings. Make sure you copied it in full from <a href="https://console.anthropic.com" target="_blank" rel="noopener">console.anthropic.com</a>.`);
      } else {
        appendMessage("bot", `❌ Something went wrong: ${escapeHtml(msg)}. Please try again.`);
      }
      scrollBottom();
      return;
    }

    const data = await response.json();
    const reply = data.content?.[0]?.text || "Sorry, I didn't get a response. Please try again.";

    conversationHistory.push({ role: "assistant", content: reply });

    // Trim history to last 10 exchanges (20 messages) to stay within context limits
    if (conversationHistory.length > 20) {
      conversationHistory = conversationHistory.slice(-20);
    }

    appendMessage("bot", formatReply(reply));
    scrollBottom();

  } catch (err) {
    removeTyping(typingId);
    appendMessage("bot", `❌ Network error. Please check your internet connection and try again.`);
    scrollBottom();
    console.error("API error:", err);
  }
}

// ── DOM helpers ────────────────────────────────────────────────────────────────
function clearWelcome() {
  const welcome = document.querySelector(".welcome-block");
  if (welcome) welcome.remove();
}

function appendMessage(role, html) {
  const chatArea = document.getElementById("chatArea");
  const wrapper = document.createElement("div");
  wrapper.className = `msg-row ${role}`;

  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (role === "bot") {
    wrapper.innerHTML = `
      <div class="msg-avatar" aria-hidden="true">🦅</div>
      <div class="msg-col">
        <div class="msg-bubble">${html}</div>
        <div class="msg-time">${time}</div>
      </div>`;
  } else {
    wrapper.innerHTML = `
      <div class="msg-col user-col">
        <div class="msg-bubble user-bubble">${html}</div>
        <div class="msg-time">${time}</div>
      </div>`;
  }

  chatArea.appendChild(wrapper);
}

function showTyping() {
  const id = "typing-" + Date.now();
  const chatArea = document.getElementById("chatArea");
  const wrapper = document.createElement("div");
  wrapper.className = "msg-row bot";
  wrapper.id = id;
  wrapper.innerHTML = `
    <div class="msg-avatar" aria-hidden="true">🦅</div>
    <div class="msg-col">
      <div class="msg-bubble typing-bubble">
        <span class="dot"></span><span class="dot"></span><span class="dot"></span>
      </div>
    </div>`;
  chatArea.appendChild(wrapper);
  return id;
}

function removeTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function scrollBottom() {
  const chatArea = document.getElementById("chatArea");
  chatArea.scrollTop = chatArea.scrollHeight;
}

// ── Text helpers ───────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatReply(text) {
  // Convert markdown-ish formatting to HTML
  let html = escapeHtml(text);

  // Bold: **text**
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  // Italic: *text*
  html = html.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");

  // URLs to links (if not already)
  html = html.replace(
    /(?<!['"=])(https?:\/\/[^\s<>"]+)/g,
    '<a href="$1" target="_blank" rel="noopener">$1</a>'
  );

  // Bullet lines starting with - or •
  html = html.replace(/^[-•]\s+(.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>)/s, "<ul>$1</ul>");

  // Line breaks
  html = html.replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br>");
  html = `<p>${html}</p>`;
  html = html.replace(/<p><\/p>/g, "");

  return html;
}
