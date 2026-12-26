/* Cart contents: [{ fit, color, size, quantity }], kept in localStorage. */
(() => {
  const STORAGE_KEY = "rifq-cart";
  const listeners = [];
  const { sizes, maxPerItem } = Rifq.config;

  const isValid = (item) =>
    Rifq.findFit(item?.fit) &&
    Rifq.findColor(item.color) &&
    sizes.includes(item.size) &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0;

  const stored = Rifq.storage.read("localStorage", STORAGE_KEY, []);
  let items = Array.isArray(stored) ? stored.filter(isValid) : [];

  const commit = (next) => {
    items = next;
    Rifq.storage.write("localStorage", STORAGE_KEY, items);
    listeners.forEach((listener) => listener());
  };

  const keyOf = ({ fit, color, size }) => `${fit}-${color}-${size}`;
  const clamp = (quantity) => Math.min(quantity, maxPerItem);
  const lineTotal = ({ fit, quantity }) => quantity * Rifq.findFit(fit).price;

  Rifq.cart = {
    keyOf,
    lineTotal,
    items: () => items,
    find: (key) => items.find((item) => keyOf(item) === key),
    count: () => items.reduce((sum, item) => sum + item.quantity, 0),
    total: () => items.reduce((sum, item) => sum + lineTotal(item), 0),

    add({ fit, color, size, quantity }) {
      const key = keyOf({ fit, color, size });
      commit(
        items.some((item) => keyOf(item) === key)
          ? items.map((item) => (keyOf(item) === key ? { ...item, quantity: clamp(item.quantity + quantity) } : item))
          : [...items, { fit, color, size, quantity: clamp(quantity) }]
      );
    },

    setQuantity(key, quantity) {
      commit(
        quantity < 1
          ? items.filter((item) => keyOf(item) !== key)
          : items.map((item) => (keyOf(item) === key ? { ...item, quantity: clamp(quantity) } : item))
      );
    },

    clear: () => commit([]),
    onChange: (listener) => listeners.push(listener),
  };
})();
