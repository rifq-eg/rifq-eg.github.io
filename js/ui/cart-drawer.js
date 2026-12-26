(() => {
  const drawer = document.querySelector("#cart");
  const list = document.querySelector("#cart-items");
  const foot = document.querySelector("#cart-foot");
  const total = document.querySelector("#cart-total");

  const row = (item) => {
    const { fit, color, size, quantity } = item;
    const { stage, name, shade } = Rifq.findColor(color);
    const language = Rifq.language();
    return `
      <li class="cart-item" data-key="${Rifq.cart.keyOf(item)}">
        <div class="cart-item__stage" style="--stage: ${stage}">
          <img src="${Rifq.photo(fit, color, true)}" width="600" height="620" alt="">
        </div>
        <div>
          <div class="cart-item__line">
            <span class="cart-item__name">${name[language]}</span>
            <span>${Rifq.money(Rifq.cart.lineTotal(item))}</span>
          </div>
          <p class="cart-item__meta">${Rifq.t("cart.meta", { fit: Rifq.findFit(fit).name[language], color: shade[language], size })}</p>
          <div class="cart-item__tools">
            ${Rifq.stepper(quantity)}
            <button type="button" class="text-button" data-remove>${Rifq.t("cart.remove")}</button>
          </div>
        </div>
      </li>`;
  };

  const emptyState = () => `
    <div class="cart__empty">
      <svg viewBox="0 0 1300 1130" aria-hidden="true"><use href="#logo"/></svg>
      <p>${Rifq.t("cart.empty")}</p>
      <button type="button" class="button" data-browse>${Rifq.t("cart.browse")}</button>
    </div>`;

  const render = () => {
    const items = Rifq.cart.items();
    list.innerHTML = items.length ? `<ul>${items.map(row).join("")}</ul>` : emptyState();
    total.textContent = Rifq.money(Rifq.cart.total());
    foot.hidden = items.length === 0;
  };

  const open = () => {
    Rifq.hideToast();
    drawer.showModal();
  };

  Rifq.onLanguage(render);
  Rifq.cart.onChange(render);

  document.querySelectorAll("[data-open-cart]").forEach((button) => button.addEventListener("click", open));

  list.addEventListener("click", (event) => {
    if (event.target.closest("[data-browse]")) {
      drawer.close();
      document.querySelector("#hoodies").scrollIntoView();
      return;
    }

    const item = event.target.closest(".cart-item");
    const step = event.target.closest("[data-step]");
    const remove = event.target.closest("[data-remove]");
    if (!item || !(step || remove)) return;

    const { key } = item.dataset;
    Rifq.cart.setQuantity(key, remove ? 0 : Rifq.cart.find(key).quantity + Number(step.dataset.step));

    /* The row was redrawn, so put keyboard focus back where it was. */
    const again = list.querySelector(`[data-key="${key}"] [data-step="${step?.dataset.step}"]:enabled`);
    (again ?? drawer.querySelector("[data-close]")).focus();
  });

  document.querySelector("#cart-checkout").addEventListener("click", () => {
    drawer.close();
    Rifq.openCheckout();
  });
})();
