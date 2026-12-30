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