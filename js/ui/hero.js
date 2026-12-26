/* The hoodies stand on a ring. Drag, swipe, use the arrows or press one to turn it. */
(() => {
  const ORDER = Rifq.config.ring;
  const STEP = (Math.PI * 2) / ORDER.length;
  const DRAG_START = 6; // pixels before a press counts as a drag
  const lineup = document.querySelector("#lineup");

  let turn = 0; // current angle of the ring
  let target = 0; // angle it is moving to
  let grown = false; // is the front hoodie enlarged?
  let frame = 0;
  let drag = null;
  let dragged = false;
  let wheelTimer;

  const frontIndex = () => {
    const steps = Math.round(-target / STEP);
    return ((steps % ORDER.length) + ORDER.length) % ORDER.length;
  };

  const place = () => {
    lineup.querySelectorAll(".lineup__item").forEach((item, index) => {
      const angle = turn + index * STEP;
      const near = (Math.cos(angle) + 1) / 2; // 1 in front, 0 at the back
      item.style.setProperty("--x", Math.sin(angle).toFixed(4));
      item.style.setProperty("--near", near.toFixed(4));
      item.style.zIndex = Math.round(near * 100);
    });
  };

  const describeFront = () => {
    const language = Rifq.language();
    const front = frontIndex();
    const { fit, color } = ORDER[front];
    lineup.querySelectorAll(".lineup__item").forEach((item, index) => {
      item.classList.toggle("is-grown", grown && index === front);
      item.setAttribute("aria-pressed", grown && index === front);
    });
    lineup.querySelector(".lineup__name").textContent = Rifq.t("product.nameAndColor", {
      name: Rifq.findColor(color).name[language],
      color: Rifq.findFit(fit).name[language],
    });
    lineup.querySelector(".lineup__open").dataset.product = `${fit}/${color}`;
  };

  const animate = () => {
    const distance = target - turn;
    const arrived = Math.abs(distance) < 0.001 || Rifq.prefersStillness();
    turn = arrived ? target : turn + distance * 0.12;
    place();
    frame = arrived ? 0 : requestAnimationFrame(animate);
    lineup.classList.toggle("is-turning", !arrived);
  };

  const turnTo = (angle, grow) => {
    target = Math.round(angle / STEP) * STEP;
    grown = grow;
    describeFront();
    if (!frame) animate();
  };

  const followHand = (angle) => {
    cancelAnimationFrame(frame);
    frame = 0;
    turn = target = angle;
    grown = false;
    lineup.classList.add("is-turning");
    place();
    describeFront();
  };

  const press = (index) => {
    const isFront = index === frontIndex();
    const angle = target + index * STEP;
    const shortest = Math.atan2(Math.sin(angle), Math.cos(angle));
    turnTo(target - shortest, isFront ? !grown : true);
  };

  Rifq.onLanguage(() => {
    const language = Rifq.language();
    const items = ORDER.map(
      ({ fit, color }, index) => `
        <button type="button" class="lineup__item" data-index="${index}" aria-label="${Rifq.findColor(color).name[language]}">
          <img src="${Rifq.photo(fit, color, true)}" width="600" height="620" alt="" draggable="false">
        </button>`
    ).join("");

    lineup.innerHTML = `
      <div class="lineup__ring">${items}</div>
      <div class="lineup__bar">
        <button type="button" class="lineup__arrow" data-turn="1" aria-label="${Rifq.t("hero.left")}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>
        </button>
        <p class="lineup__caption">
          <span class="lineup__name" aria-live="polite"></span>
          <button type="button" class="text-button lineup__open">${Rifq.t("hero.open")}</button>
        </p>
        <button type="button" class="lineup__arrow" data-turn="-1" aria-label="${Rifq.t("hero.right")}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>
        </button>
      </div>`;
    place();
    describeFront();
  });

  lineup.addEventListener("click", (event) => {
    const arrow = event.target.closest("[data-turn]");
    const item = event.target.closest(".lineup__item");
    if (arrow) turnTo(target + Number(arrow.dataset.turn) * STEP, false);
    else if (item && !dragged) press(Number(item.dataset.index));
  });

  lineup.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") turnTo(target + STEP, false);
    if (event.key === "ArrowRight") turnTo(target - STEP, false);
  });

  lineup.addEventListener("pointerdown", (event) => {
    dragged = false;
    if (event.button === 0 && event.target.closest(".lineup__ring")) {
      drag = { x: event.clientX, turn, speed: 0, last: event.clientX };
    }
  });

  addEventListener("pointermove", (event) => {
    if (!drag) return;
    const moved = event.clientX - drag.x;
    if (!dragged && Math.abs(moved) < DRAG_START) return;
    dragged = true;
    drag.speed = event.clientX - drag.last;
    drag.last = event.clientX;
    followHand(drag.turn + (moved / lineup.clientWidth) * Math.PI);
  });

  const release = () => {
    if (drag && dragged) turnTo(turn + Math.max(-STEP, Math.min(STEP, drag.speed * 0.05)), false);
    drag = null;
  };
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);

  /* Sideways scrolling on a trackpad. Vertical scrolling still moves the page. */
  lineup.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      followHand(turn - event.deltaX * 0.004);
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => turnTo(turn, false), 140);
    },
    { passive: false }
  );
})();
