/* One hoodie up close. Fit, colour, size and quantity can all be changed here. */
(() => {
  const dialog = document.querySelector("#product-dialog");
  const layout = dialog.querySelector(".product-dialog__layout");
  let state = { fit: null, color: null, size: Rifq.config.defaultSize, quantity: 1 };

  const fitChoices = () =>
    Rifq.fits
      .map(
        ({ id, name }) =>
          `<label><input type="radio" name="fit" value="${id}" ${id === state.fit ? "checked" : ""}>${name[Rifq.language()]}</label>`
      )
      .join("");

  const colorChoices = () =>
    Rifq.colors
      .map(({ id, name, shade, swatch }) => {
        const label = Rifq.t("product.nameAndColor", { name: name[Rifq.language()], color: shade[Rifq.language()] });
        return `<label style="--swatch: ${swatch}" title="${label}"><input type="radio" name="color" value="${id}"
          aria-label="${label}" ${id === state.color ? "checked" : ""}></label>`;
      })
      .join("");

  const render = () => {
    if (!state.fit) return;
    const language = Rifq.language();
    const fit = Rifq.findFit(state.fit);
    const { stage, name, shade, text } = Rifq.findColor(state.color);
    layout.innerHTML = `
      <button type="button" class="product-dialog__stage" style="--stage: ${stage}" aria-label="${Rifq.t("product.zoom")}">
        <img src="${Rifq.photo(state.fit, state.color)}" width="1080" height="1116" alt="">
      </button>
      <div class="product-dialog__body">
        <div>
          <h2 class="product-dialog__name" id="product-dialog-name">${name[language]}</h2>
          <p>${shade[language]}</p>
        </div>
        <p class="product-dialog__price">${Rifq.money(fit.price)}</p>
        <p>${text[language]}</p>
        <fieldset class="product-dialog__option">
          <legend>${Rifq.t("product.fit")}</legend>
          <div class="sizes">${fitChoices()}</div>
          <p class="note">${fit.text[language]}</p>
        </fieldset>
        <fieldset class="product-dialog__option">
          <legend>${Rifq.t("product.color")}</legend>
          <div class="swatches">${colorChoices()}</div>
        </fieldset>
        <fieldset class="product-dialog__option">
          <legend>${Rifq.t("product.size")}</legend>
          <div class="sizes">${Rifq.sizeChips("size", state.size)}</div>
        </fieldset>
        <div class="product-dialog__option">
          <span>${Rifq.t("product.quantity")}</span>
          <div>${Rifq.stepper(state.quantity)}</div>
        </div>
        <button type="button" class="button button--wide" data-add>${Rifq.t("product.add")}</button>
      </div>`;
  };

  const zoomAt = (stage, event) => {
    const box = stage.getBoundingClientRect();
    const x = event.clientX ? ((event.clientX - box.left) / box.width) * 100 : 50;
    const y = event.clientY ? ((event.clientY - box.top) / box.height) * 100 : 36;
    stage.firstElementChild.style.transformOrigin = `${x}% ${y}%`;
  };

  Rifq.openProduct = (fit, color) => {
    state = { fit, color, size: state.size, quantity: 1 };
    render();
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  Rifq.onLanguage(render);

  dialog.addEventListener("change", ({ target }) => {
    if (!(target.name in state)) return;
    state[target.name] = target.value;
    render();
    layout.querySelector(`[name="${target.name}"]:checked`).focus({ preventScroll: true });
  });

  dialog.addEventListener("click", (event) => {
    const stage = event.target.closest(".product-dialog__stage");
    const step = event.target.closest("[data-step]");

    if (stage) {
      zoomAt(stage, event);
      stage.classList.toggle("is-zoomed");
    } else if (step) {
      state.quantity = Math.min(Math.max(state.quantity + Number(step.dataset.step), 1), Rifq.config.maxPerItem);
      dialog.querySelector(".stepper output").textContent = state.quantity;
    } else if (event.target.closest("[data-add]")) {
      Rifq.addToCart({ ...state, image: dialog.querySelector(".product-dialog__stage img") });
      dialog.close();
    }
  });

  dialog.addEventListener("pointermove", (event) => {
    const stage = event.target.closest(".product-dialog__stage.is-zoomed");
    if (stage) zoomAt(stage, event);
  });

  /* Any element with data-product="fit/color" opens that hoodie. */
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-product]");
    if (trigger) Rifq.openProduct(...trigger.dataset.product.split("/"));
  });
})();
