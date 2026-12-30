/* Light and dark theme. The first theme is set by the inline script in
   index.html, before the page paints. A saved choice beats the device setting. */
const KEY = "nonya-theme";

function saved() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

export function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector("[data-theme-toggle]");
  const meta = document.querySelector('meta[name="theme-color"]');

  const apply = (theme) => {
    root.dataset.theme = theme;
    button?.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    meta?.setAttribute("content", getComputedStyle(root).getPropertyValue("--paper").trim());
  };

  apply(root.dataset.theme === "dark" ? "dark" : "light");

  button?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem(KEY, next); } catch { /* storage is blocked: keep it for this visit */ }
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
    if (!saved()) apply(event.matches ? "dark" : "light");
  });
}
