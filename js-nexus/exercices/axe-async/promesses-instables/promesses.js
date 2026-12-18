// @ts-check

/**
 * Crée une promesse immédiatement résolue avec un message.
 * @param {string} message
 * @returns {*}
 */
export function createSignal(message) {
  return new Promise((resolve) => {
    resolve(message);
  });
}

/**
 * Retourne une valeur après un délai.
 */
export function delayValue(value, delay) {
  return new Promise((resolve) => {});
}

/**
 * Vérifie un code temporel.
 */
export function checkTemporalCode(code) {
  // TODO
}

/**
 * Prépare un message à partir d'un signal asynchrone.
 */
export function prepareMessage(message) {
  // TODO
}

/**
 * Vérifie un code et transforme un rejet en message de refus.
 */
export function safeTemporalCode(code) {
  // TODO
}
