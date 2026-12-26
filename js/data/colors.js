/* The colours and their characters. "swatch" is the fabric, "stage" is the colour
   behind the photo. To stop selling a colour, delete its block here and remove it
   from "ring" in js/config.js. */
Rifq.colors = [
  {
    id: "burgundy",
    swatch: "#4b1022",
    stage: "#e3c9b2",
    name: { ar: "رُمّان", en: "Rumman" },
    shade: { ar: "برجندي", en: "Burgundy" },
    text: {
      ar: "لون الرُمّان لما يستوي. غامق ودافي، وبيدّي يومك شخصية من غير ما يعلّي صوته.",
      en: "The colour of a pomegranate at its ripest. Deep and warm, it gives your day character without raising its voice.",
    },
  },
  {
    id: "white",
    swatch: "#efece5",
    stage: "#7a3345",
    name: { ar: "ياسمين", en: "Yasmin" },
    shade: { ar: "أبيض", en: "White" },
    text: {
      ar: "أبيض ناعم زي ياسمينة على الشباك. نضيف ومنوّر، وبيفتّح أي لبس معاه.",
      en: "Soft white, like jasmine on a windowsill. Clean and bright, it lifts whatever you wear with it.",
    },
  },
  {
    id: "black",
    swatch: "#111114",
    stage: "#dcc6a1",
    name: { ar: "ليل", en: "Layl" },
    shade: { ar: "أسود", en: "Black" },
    text: {
      ar: "أسود صافي من غير أي زيادة. بيمشي مع كل حاجة، وسكوته أنيق.",
      en: "Pure black with nothing extra. It goes with everything, and its silence is elegant.",
    },
  },
  {
    id: "beige",
    swatch: "#cbb592",
    stage: "#5c1e2f",
    name: { ar: "رمل", en: "Raml" },
    shade: { ar: "بيج", en: "Beige" },
    text: {
      ar: "بيج دافي زي رمل البحر آخر النهار. لون هادي بيليق على كل البشرات وكل المواسم.",
      en: "Warm beige, like beach sand at the end of the day. A calm shade that suits every skin tone and every season.",
    },
  },
  {
    id: "navy",
    swatch: "#141a33",
    stage: "#e6d3b3",
    name: { ar: "بحر", en: "Bahr" },
    shade: { ar: "كحلي", en: "Navy" },
    text: {
      ar: "كحلي عميق زي البحر بالليل. أهدى من الأسود، ويناسب المشاوير والشغل والقعدة مع الصحاب.",
      en: "Deep navy, like the sea at night. Softer than black, for errands, work and evenings with friends.",
    },
  },
  {
    id: "olive",
    swatch: "#50502f",
    stage: "#ead9ba",
    name: { ar: "زيتون", en: "Zaytoun" },
    shade: { ar: "زيتي", en: "Olive" },
    text: {
      ar: "زيتي هادي زي شجرة زيتون قديمة. لون من الأرض، مختلف وسهل في نفس الوقت.",
      en: "A quiet olive, like an old olive tree. A colour from the earth, different and easy at once.",
    },
  },
  {
    id: "grey",
    swatch: "#5f5e63",
    stage: "#5c1e2f",
    name: { ar: "غيم", en: "Ghaym" },
    shade: { ar: "رمادي", en: "Grey" },
    text: {
      ar: "رمادي هادي زي سما قبل المطر. بيريّح العين، وبيمشي مع كل اللي في دولابك.",
      en: "A quiet grey, like the sky just before rain. Easy on the eye and at home with everything you own.",
    },
  },
  {
    id: "brown",
    swatch: "#38211a",
    stage: "#dfc7a6",
    name: { ar: "بُنّ", en: "Bunn" },
    shade: { ar: "بني", en: "Brown" },
    text: {
      ar: "بني محمّص زي أول فنجان قهوة في الصبح. دفا وبساطة في لون واحد.",
      en: "Roasted brown, like the first coffee of the morning. Warmth and simplicity in one colour.",
    },
  },
];

Rifq.findColor = (id) => Rifq.colors.find((color) => color.id === id);
Rifq.photo = (fit, color, small) => `assets/img/${fit}-${color}${small ? "-sm" : ""}.webp`;
