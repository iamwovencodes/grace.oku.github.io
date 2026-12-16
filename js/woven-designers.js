/* ========================================
   WOVEN DESIGNERS — INTERACTIVE GALLERY
   ======================================== */

(() => {
  // 01. Find the gallery

  const gallery = document.querySelector(".woven-page .woven-gallery");

  if (!gallery) return;

  // 02. Find all interactive tiles

  const links = [...gallery.querySelectorAll("[data-woven-panel]")];

  // 03. Connect each tile to its content

  const entries = links.map((link) => ({
    link,

    panel: document.getElementById(link.dataset.wovenPanel),
  }));

  // Stop if any content panel is missing

  if (entries.some((entry) => !entry.panel)) return;

  // Track the currently open panel

  let active = null;

  // 04. Function to close the active post

  function closePost(restoreFocus = false) {
    if (!active) return;

    const previous = active;

    previous.panel.hidden = true;

    previous.button.setAttribute("aria-expanded", "false");

    active = null;

    if (restoreFocus) {
      previous.button.focus();
    }
  }

  // 05. Make each tile interactive

  entries.forEach((entry) => {
    const { link, panel } = entry;

    // Convert the link into a button

    const button = document.createElement("button");

    button.type = "button";

    button.className = link.className;

    button.innerHTML = link.innerHTML;

    button.setAttribute("aria-controls", panel.id);

    button.setAttribute("aria-expanded", "false");

    entry.button = button;

    link.replaceWith(button);

    // Hide the content initially

    panel.hidden = true;

    // 06. Create a close button

    const close = document.createElement("button");

    close.type = "button";

    close.className = "woven-close";

    close.textContent = "Close ×";

    close.setAttribute("aria-label", "Close expanded post");

    panel.prepend(close);

    close.addEventListener("click", () => {
      closePost(true);
    });

    // 07. Open or close a selected post

    button.addEventListener("click", () => {
      // Clicking the active tile closes it

      if (active === entry) {
        closePost();

        return;
      }

      // Close any previously opened panel

      closePost();

      // Display the selected content

      panel.hidden = false;

      button.setAttribute("aria-expanded", "true");

      active = entry;

      // Move keyboard focus to the heading

      const heading = panel.querySelector("h2");

      heading.tabIndex = -1;

      heading.focus();
    });
  });

  // 08. Allow the Escape key to close a post

  gallery.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && active) {
      closePost(true);
    }
  });
})();
