/* Small interface helpers used by more than one section. */
(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const toast = document.querySelector("#toast");
  const toastText = document.querySelector("#toast-text");
  let toastTimer;

  Rifq.prefersStillness = () => reducedMotion.matches;

  Rifq.sizeChips = (group, selected) =>
    Rifq.config.sizes
      .map(
        (size) => `<label><input type="radio" name="${group}" value="${size}" ${size === selected ? "checked" : ""}>${size}</label>`
      )
      .join("");

  Rifq.stepper = (quantity, attributes = "") => `
    <div class="stepper" ${attributes}>
      <button type="button" data-step="-1" aria-label="${Rifq.t("quantity.less")}">−</button>
      <output>${quantity}</output>
      <button type="button" data-step="1" aria-label="${Rifq.t("quantity.more")}" ${
        quantity >= Rifq.config.maxPerItem ? "disabled" : ""
      }>+</button>
    </div>`;

  Rifq.showToast = (text) => {
    toastText.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4000);
  };

  Rifq.hideToast = () => toast.classList.remove("is-visible");

  /* Every dialog closes from its close button and from a click outside it. */
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog || event.target.closest("[data-close]")) dialog.close();
    });
  });

  /* Sends a copy of the photo to the cart button. */
  Rifq.flyToCart = (image) => {
    if (Rifq.prefersStillness() || !image.animate) return;
    const from = image.getBoundingClientRect();
    const to = document.querySelector("#cart-button").getBoundingClientRect();
    const copy = image.cloneNode();
    copy.className = "flying-hoodie";
    copy.alt = "";
    Object.assign(copy.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px` });
    document.body.append(copy);

    const x = to.left + to.width / 2 - (from.left + from.width / 2);
    const y = to.top + to.height / 2 - (from.top + from.height / 2);
    copy.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${x * 0.45}px, ${y * 0.75 - 60}px) scale(0.45)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${x}px, ${y}px) scale(0.05)`, opacity: 0.4 },
      ],
      { duration: 850, easing: "cubic-bezier(0.5, 0, 0.3, 1)" }
    ).onfinish = () => copy.remove();
  };

  Rifq.addToCart = ({ image, ...item }) => {
    Rifq.flyToCart(image);
    Rifq.cart.add(item);
    Rifq.showToast(Rifq.t("cart.added", { name: Rifq.findColor(item.color).name[Rifq.language()], size: item.size }));
  };
})();
