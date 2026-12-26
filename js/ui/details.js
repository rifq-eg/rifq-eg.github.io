/* Choosing a detail moves the photo to it. */
(() => {
  const list = document.querySelector("#details-list");
  const image = document.querySelector("#details-image");
  let active = Rifq.details[0].id;

  const show = (id) => {
    active = id;
    const { x, y, zoom } = Rifq.details.find((detail) => detail.id === id);
    image.style.setProperty("--x", `${50 - x}%`);
    image.style.setProperty("--y", `${50 - y}%`);
    image.style.setProperty("--zoom", zoom);
    list.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.detail === id);
    });
  };

  Rifq.onLanguage(() => {
    list.innerHTML = Rifq.details
      .map(
        ({ id }) => `
        <li>
          <button type="button" class="details__choice" data-detail="${id}">
            <span class="details__name">${Rifq.t(`details.${id}.name`)}</span>
            <span class="details__text"><span>${Rifq.t(`details.${id}.text`)}</span></span>
          </button>
        </li>`
      )
      .join("");
    show(active);
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-detail]");
    if (button) show(button.dataset.detail);
  });
})();
