/* Delivery form: checks the details, then hands the order to WhatsApp. */
(() => {
  const DRAFT_KEY = "rifq-checkout-draft";
  const dialog = document.querySelector("#checkout");
  const form = document.querySelector("#checkout-form");
  const orderView = document.querySelector("#checkout-order");
  const doneView = document.querySelector("#checkout-done");
  const summary = document.querySelector("#checkout-summary");
  const total = document.querySelector("#checkout-total");
  const messageBox = document.querySelector("#checkout-message");
  const whatsappLink = document.querySelector("#checkout-open");
  const { governorate } = form.elements;
  let orderNumber;

  /* Accepts Arabic digits, spaces and +20, and returns 01xxxxxxxxx. */
  const cleanPhone = (value) =>
    value
      .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
      .replace(/\D/g, "")
      .replace(/^(00)?20(?=1)/, "0");

  const isPhone = (value) => /^01[0125]\d{8}$/.test(cleanPhone(value));

  const rules = {
    name: { error: "error.name", test: (value) => value.split(/\s+/).length >= 2 },
    phone: { error: "error.phone", test: isPhone },
    phone2: { error: "error.phone", test: (value) => !value || isPhone(value) },
    governorate: { error: "error.governorate", test: Boolean },
    city: { error: "error.city", test: (value) => value.length >= 2 },
    address: { error: "error.address", test: (value) => value.length >= 8 },
  };

  const check = (name) => {
    const field = form.elements[name];
    const valid = rules[name].test(field.value.trim());
    field.setAttribute("aria-invalid", !valid);
    document.querySelector(`#${field.id}-error`).textContent = valid ? "" : Rifq.t(rules[name].error);
    return valid;
  };

  const newOrderNumber = () => {
    const now = new Date();
    const day = `${now.getMonth() + 1}`.padStart(2, "0") + `${now.getDate()}`.padStart(2, "0");
    return `RFQ-${day}-${Math.floor(1000 + Math.random() * 9000)}`;
  };

  const readCustomer = () => {
    const values = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    return {
      ...values,
      phone: cleanPhone(values.phone),
      phone2: cleanPhone(values.phone2),
      governorate: governorate.selectedOptions[0].textContent,
    };
  };

  const renderGovernorates = () => {
    const selected = governorate.value;
    governorate.innerHTML =
      `<option value="">${Rifq.t("checkout.governorateEmpty")}</option>` +
      Rifq.governorates.map((place) => `<option value="${place.en}">${place[Rifq.language()]}</option>`).join("");
    governorate.value = selected;
  };

  const renderSummary = () => {
    const language = Rifq.language();
    summary.innerHTML = Rifq.cart
      .items()
      .map((item) => {
        const { fit, color, size, quantity } = item;
        const line = Rifq.t("checkout.line", {
          fit: Rifq.findFit(fit).name[language],
          name: Rifq.findColor(color).name[language],
          size,
          quantity,
        });
        return `<li><span>${line}</span><span>${Rifq.money(Rifq.cart.lineTotal(item))}</span></li>`;
      })
      .join("");
    total.textContent = Rifq.money(Rifq.cart.total());
  };

  const showView = (done) => {
    orderView.hidden = done;
    doneView.hidden = !done;
    dialog.scrollTop = 0;
  };

  Rifq.openCheckout = () => {
    orderNumber = newOrderNumber();
    renderSummary();
    showView(false);
    dialog.showModal();
  };

  Rifq.onLanguage(() => {
    renderGovernorates();
    renderSummary();
    document.querySelector("#checkout-done-text").textContent = Rifq.t("done.text", { account: `\u2066${Rifq.whatsapp.account}\u2069` });
  });

  /* Keeps what was typed if the page reloads, for this tab only. */
  Object.entries(Rifq.storage.read("sessionStorage", DRAFT_KEY, {})).forEach(([name, value]) => {
    if (form.elements[name]) form.elements[name].value = value;
  });

  form.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") check(event.target.name);
    Rifq.storage.write("sessionStorage", DRAFT_KEY, Object.fromEntries(new FormData(form)));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = Object.keys(rules).filter((name) => !check(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }

    const message = Rifq.whatsapp.message({
      number: orderNumber,
      items: Rifq.cart.items(),
      total: Rifq.cart.total(),
      customer: readCustomer(),
    });
    messageBox.textContent = message;
    whatsappLink.href = Rifq.whatsapp.link(message);
    showView(true);
    whatsappLink.focus();
    window.open(whatsappLink.href, "_blank", "noopener");
  });

  document.querySelector("#checkout-copy").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(messageBox.textContent);
      button.textContent = Rifq.t("done.copied");
    } catch {
      button.textContent = Rifq.t("done.copyFailed");
    }
    setTimeout(() => (button.textContent = Rifq.t("done.copy")), 3000);
  });

  document.querySelector("#checkout-back").addEventListener("click", () => showView(false));

  document.querySelector("#checkout-clear").addEventListener("click", () => {
    Rifq.cart.clear();
    dialog.close();
  });
})();
