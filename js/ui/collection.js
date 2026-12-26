/* The shop: a tab for each fit, and under it that fit in every colour. */
(() => {
  const LARGE = 2; // the first row holds two large cards
  const tabs = document.querySelector("#fit-tabs");
  const intro = document.querySelector("#fit-intro");
  const grid = document.querySelector("#collection-grid");
  const sizeOf = {};
  let active = Rifq.config.defaultFit;

  const tab = ({ id, name, price }) => `
    <button type="button" class="fit-tab" role="tab" id="tab-${id}" data-fit="${id}" aria-controls="collection-grid"
      aria-selected="${id === active}" tabindex="${id === active ? 0 : -1}">
      <img src="${Rifq.photo(id, "burgundy", true)}" width="600" height="620" alt="">
      <span class="fit-tab__name">${name[Rifq.language()]}</span>
      <span class="fit-tab__price">${Rifq.money(price)}</span>
    </button>`;

  const card = (fit, { id, stage, name, shade, text }, index) => {
    const language = Rifq.language();
    const title = name[language];
    return `
      <article class="product ${index < LARGE ? "product--large" : ""}" data-color="${id}">
        <button type="button" class="product__stage" style="--stage: ${stage}" data-product="${fit.id}/${id}"
          aria-label="${Rifq.t("product.open", { name: title })}">
          <img src="${Rifq.photo(fit.id, id, index >= LARGE)}" width="1080" height="1116" loading="lazy" alt="">
        </button>
        <div class="product__body">
          <div class="product__line">
            <h3 class="product__name">${title} <span>${shade[language]}</span></h3>
            <p class="product__price">${Rifq.money(fit.price)}</p>
          </div>
          <p class="product__text">${text[language]}</p>
          <div class="product__buy">
            <fieldset class="sizes">
              <legend class="sr-only">${Rifq.t("product.sizeFor", { name: title })}</legend>
              ${Rifq.sizeChips(`size-${id}`, sizeOf[id] ?? Rifq.config.defaultSize)}
            </fieldset>
            <button type="button" class="button" data-add>${Rifq.t("product.add")}</button>
          </div>
          <button type="button" class="button product__choose" data-product="${fit.id}/${id}">${Rifq.t("product.choose")}</button>
        </div>
      </article>`;
  };

  const renderGrid = () => {
    const fit = Rifq.findFit(active);
    intro.textContent = fit.text[Rifq.language()];
    grid.setAttribute("aria-labelledby", `tab-${active}`);
    grid.innerHTML = Rifq.colors.map((color, index) => card(fit, color, index)).join("");
  };

  const showFit = (id) => {
    active = id;
    tabs.querySelectorAll("[role=tab]").forEach((button) => {
      const selected = button.dataset.fit === id;
      button.setAttribute("aria-selected", selected);
      button.tabIndex = selected ? 0 : -1;
    });
    renderGrid();
  };

  Rifq.onLanguage(() => {
    tabs.innerHTML = Rifq.fits.map(tab).join("");
    renderGrid();
  });

  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-fit]");
    if (button) showFit(button.dataset.fit);
  });

  tabs.addEventListener("keydown", (event) => {
    const forward = Rifq.language() === "ar" ? "ArrowLeft" : "ArrowRight";
    const move = { ArrowLeft: -1, ArrowRight: 1 }[event.key] && (event.key === forward ? 1 : -1);
    if (!move) return;
    const index = Rifq.fits.findIndex((fit) => fit.id === active);
    showFit(Rifq.fits[(index + move + Rifq.fits.length) % Rifq.fits.length].id);
    tabs.querySelector("[aria-selected=true]").focus();
  });

  grid.addEventListener("change", (event) => {
    sizeOf[event.target.closest("[data-color]").dataset.color] = event.target.value;
  });

  grid.addEventListener("click", (event) => {
    if (!event.target.closest("[data-add]")) return;
    const product = event.target.closest("[data-color]");
    Rifq.addToCart({
      fit: active,
      color: product.dataset.color,
      size: product.querySelector(".sizes :checked").value,
      quantity: 1,
      image: product.querySelector("img"),
    });
  });
})();
