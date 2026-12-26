/* Two languages. Markup asks for text with data-i18n (content) or
   data-i18n-attr="attribute:key" (attributes). Scripts use Rifq.t(key, values). */
(() => {
  const STORAGE_KEY = "rifq-language";
  const listeners = [];
  const saved = Rifq.storage.read("localStorage", STORAGE_KEY, null);
  let language = Rifq.strings[saved] ? saved : Rifq.config.defaultLanguage;

  const translate = (key, values = {}) =>
    (Rifq.strings[language][key] ?? key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");

  const money = (amount) => `${amount.toLocaleString("en-US")} ${Rifq.config.currency[language]}`;

  const applyToPage = () => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === "ar" ? "rtl" : "ltr";
    document.title = translate("page.title");
    const shared = { year: new Date().getFullYear() };

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = translate(node.dataset.i18n, shared);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
      const [attribute, key] = node.dataset.i18nAttr.split(":");
      node.setAttribute(attribute, translate(key));
    });
  };

  Rifq.t = translate;
  Rifq.language = () => language;
  Rifq.money = money;

  /* Runs now and again after every language change. */
  Rifq.onLanguage = (render) => {
    listeners.push(render);
    render();
  };

  Rifq.setLanguage = (next) => {
    language = next;
    Rifq.storage.write("localStorage", STORAGE_KEY, language);
    applyToPage();
    listeners.forEach((render) => render());
  };

  applyToPage();
})();
