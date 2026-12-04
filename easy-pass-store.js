// Keeps the traveller's Easy Pass in this browser only (localStorage).
// The shared part is what websites may read after the traveller agrees.
// The private note is stored separately and is never given to any website or AI.

const SHARED_KEY = "easyPass.v1";
const PRIVATE_KEY = "easyPass.private.v1";

export class EasyPassStore {
  /**
   * Keep only known fields with the right types.
   *
   * :param raw: Any object.
   * :return: A clean shared pass.
   */
  static clean(raw) {
    const r = raw && typeof raw === "object" ? raw : {};
    const budget = Number(r.budgetEuros);
    return {
      name: String(r.name || "").replace(/[^\p{L}\p{M} .'-]/gu, "").trim().slice(0, 40),
      largeText: r.largeText === true,
      highContrast: r.highContrast === true,
      simpleWords: r.simpleWords === true,
      stepFree: r.stepFree === true,
      budgetEuros: r.budgetEuros !== null && r.budgetEuros !== "" && Number.isFinite(budget) && budget >= 0 && budget <= 1000 ? Math.round(budget) : null,
    };
  }

  /**
   * Plain-English list of what the pass shares.
   *
   * :param pass: A clean pass.
   * :return: List of short strings.
   */
  static describe(pass) {
    return [
      pass.largeText && "Big text",
      pass.highContrast && "High contrast",
      pass.simpleWords && "Simple words",
      pass.stepFree && "Step-free access",
      typeof pass.budgetEuros === "number" && `Budget €${pass.budgetEuros}`,
    ].filter(Boolean);
  }

  static save(pass, privateNote) {
    try {
      localStorage.setItem(SHARED_KEY, JSON.stringify(EasyPassStore.clean(pass)));
      localStorage.setItem(PRIVATE_KEY, String(privateNote || "").slice(0, 200));
      return true;
    } catch {
      return false;
    }
  }

  /** The shared pass, or null when there is none. */
  static load() {
    try {
      const text = localStorage.getItem(SHARED_KEY);
      return text ? EasyPassStore.clean(JSON.parse(text)) : null;
    } catch {
      return null;
    }
  }

  /** The private note, for the Easy Pass page only. */
  static loadPrivate() {
    try {
      return localStorage.getItem(PRIVATE_KEY) || "";
    } catch {
      return "";
    }
  }

  static remove() {
    try {
      localStorage.removeItem(SHARED_KEY);
      localStorage.removeItem(PRIVATE_KEY);
    } catch {
      // Nothing to remove.
    }
  }
}
