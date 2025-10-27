// Simple conversion utilities. Usable in browser (global) and Node (CommonJS).
(function (global) {
  'use strict';

  function kmToMi(km) {
    return Number(km) * 0.621371;
  }

  function miToKm(mi) {
    return Number(mi) * 1.609344;
  }

  // expose to browser global
  try {
    global.kmToMi = kmToMi;
    global.miToKm = miToKm;
  } catch (e) {
    // ignore
  }

  // expose to CommonJS (Node) if available
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { kmToMi, miToKm };
  }
})(typeof window !== 'undefined' ? window : global);
