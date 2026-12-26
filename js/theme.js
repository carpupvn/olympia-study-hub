const THEME_STORAGE_KEY = "olympia_theme";
const THEME_MODES = ["auto", "light", "dark"];
function themeMode() {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return THEME_MODES.includes(value) ? value : "auto";
  } catch { return "auto"; }
}
function applyTheme(mode = themeMode()) {
  const root = document.documentElement;
  const resolved = mode === "auto"
    ? (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : mode;
  root.setAttribute("data-theme", resolved);
  root.style.colorScheme = resolved;
}
function setThemeMode(mode) {
  const next = THEME_MODES.includes(mode) ? mode : "auto";
  try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch {}
  applyTheme(next);
  return next;
}
function cycleThemeMode() {
  const current = themeMode();
  return setThemeMode(THEME_MODES[(THEME_MODES.indexOf(current) + 1) % THEME_MODES.length]);
}
function themeModeLabel(mode = themeMode()) {
  return ({ auto: "Tự động", light: "Sáng", dark: "Tối" })[mode] || "Tự động";
}
applyTheme();
window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
  if (themeMode() === "auto") applyTheme("auto");
});
