/* Browser storage that never throws, for example in private windows. */
Rifq.storage = {
  read(area, key, fallback) {
    try {
      return JSON.parse(window[area].getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },

  write(area, key, value) {
    try {
      window[area].setItem(key, JSON.stringify(value));
    } catch {
      /* The page still works, it just will not remember. */
    }
  },
};
