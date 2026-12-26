const AUTH_ONLY_ROUTES = new Set(["flash", "library", "practice", "timer", "results", "study", "rounds", "profile", "stats", "history", "settings"]);
function guardRoute(route) {
  if (route === "login" && isAuthenticated()) return "profile";
  if (AUTH_ONLY_ROUTES.has(route) && !isAuthenticated()) return "login";
  return route;
}
function visibleNavigation() {
  const primary = new Set(["home", "flash", "library", "mock", "timer", "results", "study", "rounds", "profile"]);
  return NAV.filter(item => isAuthenticated()
    ? primary.has(item[0])
    : ["mock", "login"].includes(item[0]));
}
