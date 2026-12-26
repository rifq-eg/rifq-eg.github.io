/* Turns an order into a WhatsApp message and a link that opens the chat with it typed in. */
(() => {
  const { whatsappUsername, whatsappNumber } = Rifq.config;
  const recipient = whatsappNumber || whatsappUsername;

  const orderLine = (item) => {
    const { fit, color, size, quantity } = item;
    const { name, shade } = Rifq.findColor(color);
    const language = Rifq.language();
    return `• ${Rifq.t("message.item", {
      fit: Rifq.findFit(fit).name[language],
      name: name[language],
      color: shade[language],
      size,
      quantity,
      total: Rifq.money(Rifq.cart.lineTotal(item)),
    })}`;
  };

  const customerLine = (label, value) => (value ? `${Rifq.t(label)}: ${value}` : null);

  Rifq.whatsapp = {
    account: whatsappNumber ? `+${whatsappNumber}` : `@${whatsappUsername}`,

    link: (message) =>
      `https://wa.me/${recipient}${message ? `?text=${encodeURIComponent(message)}` : ""}`,

    message: (order) =>
      [
        Rifq.t("message.hello"),
        `${Rifq.t("message.number")}: ${order.number}`,
        "",
        `*${Rifq.t("message.items")}*`,
        ...order.items.map(orderLine),
        "",
        `*${Rifq.t("message.total")}: ${Rifq.money(order.total)}* (${Rifq.t("message.shipping")})`,
        "",
        `*${Rifq.t("message.customer")}*`,
        customerLine("checkout.name", order.customer.name),
        customerLine("checkout.phone", order.customer.phone),
        customerLine("checkout.phone2", order.customer.phone2),
        customerLine("checkout.governorate", order.customer.governorate),
        customerLine("checkout.city", order.customer.city),
        customerLine("checkout.address", order.customer.address),
        customerLine("checkout.notes", order.customer.notes),
      ]
        .filter((line) => line !== null)
        .join("\n"),
  };
})();
