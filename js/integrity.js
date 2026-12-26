(function () {
  "use strict";
  const required = ["authSession", "isAuthenticated", "authenticate", "authLogout", "guardRoute", "applyTheme", "setThemeMode", "render", "go"];
  const references = new Map(required.map(name => [name, window[name]]));
  let reported = false;

  function checkRuntimeIntegrity() {
    const missing = required.filter(name => typeof window[name] !== "function" || window[name] !== references.get(name));
    const app = document.getElementById("app");
    const main = document.getElementById("main-content");
    if (!app || !main) missing.push("application-shell");
    if (!missing.length) return true;
    if (!reported) {
      reported = true;
      const message = document.createElement("div");
      message.className = "integrity-alert";
      message.setAttribute("role", "alert");
      message.textContent = "Phát hiện thay đổi bất thường trong ứng dụng. Hãy tải lại trang để tiếp tục.";
      if (main) main.replaceChildren(message);
      else if (app) app.replaceChildren(message);
    }
    return false;
  }

  window.__olympia = Object.freeze({
    requiredFunctions: Object.freeze(required.slice()),
    check: checkRuntimeIntegrity
  });
  checkRuntimeIntegrity();
  window.setInterval(checkRuntimeIntegrity, 15000);
})();
