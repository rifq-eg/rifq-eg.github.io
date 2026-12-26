/* Shop settings. Prices live in js/data/fits.js and colours in js/data/colors.js. */
window.Rifq = window.Rifq || {};

Rifq.config = {
  // WhatsApp username without the @
  whatsappUsername: "abn_farag2003",

  // Optional. Full number with country code and no plus, e.g. "201001234567".
  // When filled in, orders go to this number instead of the username.
  whatsappNumber: "",

  currency: { ar: "جنيه", en: "EGP" },

  sizes: ["M", "L", "XL", "XXL"],
  defaultSize: "L",
  defaultFit: "oversized",
  maxPerItem: 10,

  defaultLanguage: "ar",

  // The hoodies on the ring at the top of the page
  ring: [
    { fit: "oversized", color: "burgundy" },
    { fit: "zipper", color: "white" },
    { fit: "regular", color: "navy" },
    { fit: "boxy", color: "olive" },
    { fit: "zipper", color: "black" },
    { fit: "oversized", color: "beige" },
    { fit: "regular", color: "grey" },
    { fit: "boxy", color: "brown" },
  ],
};
