
async function init() {
  const boxes = Object.keys(DEFAULTS).map(key => ({
    key,
    box: document.getElementById(key)
  }));

  const status = document.createElement("p");

  status.setAttribute("role", "alert");
  status.hidden = true;

  document.body.appendChild(status);

  function showError(message, error) {
    status.textContent = message;
    status.hidden = false;
    console.error(message, error);
  }

  for (const { box } of boxes) {
    box.disabled = true;
  }

  let stored;

  try {
    stored = await browser.storage.local.get(DEFAULTS);
  } catch (error) {
    showError("Unable to load settings.", error);
    return;
  }

  for (const { key, box } of boxes) {
    box.checked = stored[key];
    box.disabled = false;

    box.addEventListener("change", async () => {
      const previous = stored[key];
      const value = box.checked;

      box.disabled = true;
      status.hidden = true;

      try {
        await browser.storage.local.set({ [key]: value });
        stored[key] = value;
      } catch (error) {
        box.checked = previous;
        showError("Unable to save setting.", error);
      } finally {
        box.disabled = false;
      }
    });
  }
}

init();
