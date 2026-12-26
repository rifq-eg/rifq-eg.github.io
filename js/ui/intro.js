/* Plays the opening, then moves the written word into the logo's place in the header. */
(() => {
  const WRITING_TIME = 3300;
  const LEAVING_TIME = 1050;
  const root = document.documentElement;
  const intro = document.querySelector("#intro");
  let leaving = false;

  const finish = () => {
    root.classList.remove("is-intro");
    intro.remove();
  };

  const leave = () => {
    if (leaving) return;
    leaving = true;
    const word = intro.querySelector(".intro__word");
    const from = word.getBoundingClientRect();
    const to = document.querySelector(".header__logo svg").getBoundingClientRect();
    const x = to.left + to.width / 2 - (from.left + from.width / 2);
    const y = to.top + to.height / 2 - (from.top + from.height / 2);
    word.style.transform = `translate(${x}px, ${y}px) scale(${to.width / from.width})`;
    intro.classList.add("is-leaving");
    setTimeout(finish, LEAVING_TIME);
  };

  if (Rifq.prefersStillness()) {
    finish();
    return;
  }

  setTimeout(leave, WRITING_TIME);
  intro.addEventListener("click", leave);
  addEventListener("keydown", leave, { once: true });
})();
