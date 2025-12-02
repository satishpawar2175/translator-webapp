// frontend/app.js
const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const sourceSelect = document.getElementById("sourceSelect");
const targetSelect = document.getElementById("targetSelect");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const loader = document.getElementById("loader");
const meta = document.getElementById("meta");

// API base - if backend is served from same host, adjust accordingly.
// Example: when running uvicorn on localhost:8000, use that:
const API_URL = "https://translator-backend-b552.onrender.com";

translateBtn.addEventListener("click", async () => {
  const text = inputText.value.trim();
  if (!text) {
    alert("Please enter text to translate.");
    return;
  }
  if (sourceSelect.value === targetSelect.value) {
    alert("Source and target languages must differ.");
    return;
  }

  loader.classList.remove("hidden");
  outputText.value = "";
  meta.textContent = "";

  try {
    const payload = {
      source: sourceSelect.value,
      target: targetSelect.value,
      text: text
    };

    const resp = await fetch(`${API_BASE}/translate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!resp.ok) {
      const err = await resp.json();
      throw new Error(err.detail || "Translation failed");
    }

    const data = await resp.json();
    outputText.value = data.translation;
    meta.textContent = `Model: ${data.model}`;
  } catch (err) {
    console.error(err);
    alert("Error: " + err.message);
  } finally {
    loader.classList.add("hidden");
  }
});

clearBtn.addEventListener("click", () => {
  inputText.value = "";
  outputText.value = "";
  meta.textContent = "";
});

