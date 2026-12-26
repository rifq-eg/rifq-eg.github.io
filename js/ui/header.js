(() => {
  const count = document.querySelector("#cart-count");
  const cartButton = document.querySelector("#cart-button");

  const render = () => {
    const total = Rifq.cart.count();
    count.textContent = total;
    count.hidden = total === 0;
    cartButton.setAttribute("aria-label", total ? Rifq.t("cart.openCount", { count: total }) : Rifq.t("cart.open"));
  };

  Rifq.onLanguage(render);
  Rifq.cart.onChange(() => {
    render();
    count.classList.remove("is-bumped");
    void count.offsetWidth; // restarts the animation
    count.classList.add("is-bumped");
  });

  document.querySelector("#language-button").addEventListener("click", () => {
    Rifq.setLanguage(Rifq.language() === "ar" ? "en" : "ar");
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    link.href = Rifq.whatsapp.link();
  });
})();
