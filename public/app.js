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

function appendMessage(sender, text) {
  const line = document.createElement("p");
  line.textContent = `${sender}: ${text}`;
  chatLog.appendChild(line);
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  appendMessage("You", message);
  chatInput.value = "";
  appendMessage("Capsule", "Thinking...");
  const pendingLine = chatLog.lastElementChild;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    pendingLine.textContent = data.ok
      ? `Capsule: ${data.reply}`
      : `Capsule (Error): ${data.error}`;
  } catch {
    pendingLine.textContent = "Capsule (Error): Network request failed.";
  }
});