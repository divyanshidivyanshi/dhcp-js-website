fetch("/api/health")
  .then((res) => res.json())
  .then((data) => {
    document.getElementById("status").textContent =
      `Step ${data.step} live (${data.app}).`;
  });

const form = document.getElementById("risk-form");
const resultEl = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  resultEl.textContent = "Calculating...";
  const res = await fetch("/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  resultEl.textContent = JSON.stringify(data, null, 2);
});
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatLog = document.getElementById("chat-log");

function formatMarkdown(text) {
  // 1. Escape raw HTML first for safety
  let safe = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // 2. Bold (**text**) and italic (*text*)
  safe = safe
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");

  // 3. Parse headings (##, ###), bullet lists (- or *), and paragraphs
  const lines = safe.split("\n");
  let html = "";
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^[-*]\s+/.test(trimmed)) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${trimmed.replace(/^[-*]\s+/, "")}</li>`;
      continue;
    }

    if (inList) {
      html += "</ul>";
      inList = false;
    }

    if (/^###\s+/.test(trimmed)) {
      html += `<h4>${trimmed.replace(/^###\s+/, "")}</h4>`;
    } else if (/^##\s+/.test(trimmed)) {
      html += `<h3>${trimmed.replace(/^##\s+/, "")}</h3>`;
    } else if (trimmed) {
      html += `<p>${trimmed}</p>`;
    }
  }

  if (inList) html += "</ul>";
  return html;
}

function appendMessage(sender, text, isHtml = false) {
  const bubble = document.createElement("div");
  bubble.className = sender === "You" ? "chat-msg user-msg" : "chat-msg bot-msg";

  const label = document.createElement("div");
  label.className = "chat-sender";
  label.textContent = sender;

  const body = document.createElement("div");
  body.className = "chat-body";
  if (isHtml) {
    body.innerHTML = formatMarkdown(text);
  } else {
    body.textContent = text;
  }

  bubble.appendChild(label);
  bubble.appendChild(body);
  chatLog.appendChild(bubble);
  chatLog.scrollTop = chatLog.scrollHeight;
  return body;
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  appendMessage("You", message);
  chatInput.value = "";
  const pendingBody = appendMessage("Capsule", "Thinking...");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    if (data.ok) {
      pendingBody.innerHTML = formatMarkdown(data.reply);
    } else {
      pendingBody.textContent = `Error: ${data.error}`;
    }
  } catch {
    pendingBody.textContent = "Error: Network request failed.";
  }
  chatLog.scrollTop = chatLog.scrollHeight;
});