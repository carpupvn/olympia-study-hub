const AUTH_SESSION_KEY = "olympia_session";
const AUTH_ATTEMPT_KEY = "olympia_login_attempts";

function authStorage() {
  try { return window.sessionStorage; } catch { return null; }
}
function authCookieFlags() {
  return window.location?.protocol === "https:" ? "; Secure" : "";
}
function authReadCookie() {
  const entry = document.cookie.split(";").map(part => part.trim()).find(part => part.startsWith(AUTH_SESSION_KEY + "="));
  if (!entry) return null;
  try { return JSON.parse(decodeURIComponent(entry.slice(AUTH_SESSION_KEY.length + 1))); }
  catch { return null; }
}
function authWriteCookie(session) {
  const maxAge = OLYMPIA_AUTH_CONFIG.sessionDays * 24 * 60 * 60;
  document.cookie = AUTH_SESSION_KEY + "=" + encodeURIComponent(JSON.stringify(session)) +
    "; Max-Age=" + maxAge + "; Path=/; SameSite=Strict" + authCookieFlags();
}
function authClearCookie() {
  document.cookie = AUTH_SESSION_KEY + "=; Max-Age=0; Path=/; SameSite=Strict" + authCookieFlags();
}
function authSavedSession() {
  try {
    const value = authReadCookie();
    if (!value || typeof value.expiresAt !== "number" || value.expiresAt <= Date.now() ||
        typeof value.token !== "string" || value.token.length < 32) {
      authClearCookie();
      return null;
    }
    return value;
  } catch { return null; }
}
function authSession() {
  return authSavedSession();
}
function isAuthenticated() {
  return Boolean(authSavedSession());
}
function authAttempts() {
  const storage = authStorage();
  if (!storage) return { count: 0, since: Date.now(), lockedUntil: 0 };
  try {
    const value = JSON.parse(storage.getItem(AUTH_ATTEMPT_KEY) || "null");
    if (!value) return { count: 0, since: Date.now(), lockedUntil: 0 };
    if (value.lockedUntil > Date.now()) return value;
    if (Date.now() - value.since >= 5 * 60 * 1000) return { count: 0, since: Date.now(), lockedUntil: 0 };
    return value;
  } catch {
    return { count: 0, since: Date.now(), lockedUntil: 0 };
  }
}
async function authPasswordDigest(password) {
  const cryptoApi = window.crypto;
  if (!cryptoApi?.subtle || !window.isSecureContext) throw new Error("secure-context-required");
  const saltBytes = Uint8Array.from(atob(OLYMPIA_AUTH_CONFIG.salt), character => character.charCodeAt(0));
  const key = await cryptoApi.subtle.importKey(
    "raw", new TextEncoder().encode(String(password)), "PBKDF2", false, ["deriveBits"]
  );
  const bits = await cryptoApi.subtle.deriveBits({
    name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations: OLYMPIA_AUTH_CONFIG.iterations
  }, key, 256);
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, "0")).join("");
}
function authEqual(left, right) {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index++) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}
async function authenticate(password) {
  const storage = authStorage();
  if (!storage) return { ok: false, unavailable: true };
  const attempts = authAttempts();
  if (attempts.lockedUntil > Date.now()) return { ok: false, locked: true, retryAt: attempts.lockedUntil };
  try {
    const digest = await authPasswordDigest(password);
    if (authEqual(digest, OLYMPIA_AUTH_CONFIG.hash)) {
      const tokenBytes = new Uint8Array(32);
      window.crypto.getRandomValues(tokenBytes);
      const token = Array.from(tokenBytes, byte => byte.toString(16).padStart(2, "0")).join("");
      const now = Date.now();
      const session = { issuedAt: now, expiresAt: now + OLYMPIA_AUTH_CONFIG.sessionDays * 24 * 60 * 60 * 1000, token };
      authWriteCookie(session);
      storage?.removeItem(AUTH_ATTEMPT_KEY);
      return { ok: true, session };
    }
  } catch (error) {
    if (error?.message === "secure-context-required") return { ok: false, unavailable: true };
  }
  const next = { count: attempts.count + 1, since: attempts.count ? attempts.since : Date.now(), lockedUntil: 0 };
  if (next.count >= OLYMPIA_AUTH_CONFIG.maxAttempts) next.lockedUntil = Date.now() + OLYMPIA_AUTH_CONFIG.lockMinutes * 60 * 1000;
  try { storage?.setItem(AUTH_ATTEMPT_KEY, JSON.stringify(next)); } catch {}
  return { ok: false, locked: Boolean(next.lockedUntil), retryAt: next.lockedUntil || 0 };
}
function authLogout() {
  try { authClearCookie(); } catch {}
}
