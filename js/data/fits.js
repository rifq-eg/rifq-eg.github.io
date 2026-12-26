/* The categories. Each fit has its own price and comes in every colour.
   Photos are named assets/img/<fit>-<color>.webp, plus a small -sm copy. */
Rifq.fits = [
  {
    id: "regular",
    price: 800,
    name: { ar: "ريجولر", en: "Regular" },
    text: {
      ar: "القصّة اللي متغلطش. ماشية مع جسمك من غير ما تضيّق عليك، وتلبسها لوحدها أو تحت جاكيت.",
      en: "The cut that never goes wrong. It follows your shape without holding on, alone or under a jacket.",
    },
  },
  {
    id: "boxy",
    price: 850,
    name: { ar: "بوكسي", en: "Boxy" },
    text: {
      ar: "أقصر وأعرض، بخط مستقيم من فوق لتحت. بتبان أحلى مع بنطلون واسع ووسط عالي.",
      en: "Shorter and wider, with one straight line from top to bottom. At its best with loose, high-waisted trousers.",
    },
  },
  {
    id: "oversized",
    price: 850,
    name: { ar: "أوفرسايز", en: "Oversized" },
    text: {
      ar: "واسعة على راحتها. مساحة تتحرك فيها وتدفا، ومنظر مرتاح من غير مجهود.",
      en: "Roomy, with space to move and stay warm. Relaxed without trying.",
    },
  },
  {
    id: "zipper",
    price: 900,
    name: { ar: "سوستة", en: "Zipper" },
    text: {
      ar: "افتحه أو اقفله على مزاجك. طبقة سهلة فوق أي تيشيرت، من أول الصبح لآخر السهرة.",
      en: "Open or closed, as you like it. An easy layer over any T-shirt, from early morning to late evening.",
    },
  },
];

Rifq.findFit = (id) => Rifq.fits.find((fit) => fit.id === id);
