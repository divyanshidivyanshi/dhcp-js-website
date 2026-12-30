fetch("/api/health")
  .then((res) => res.json())
  .then((data) => {
    document.getElementById("status").textContent =
      `Step ${data.step} is running (${data.app}).`;
  })
  .catch(() => {
    document.getElementById("status").textContent = "Could not reach /api/health.";
  });