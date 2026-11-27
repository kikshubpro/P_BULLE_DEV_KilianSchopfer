// @ts-check

/**
 * Additionne un nombre variable de fragments d'énergie.
 * @param  {...number} fragments
 * @returns {number}
 */
export function sumFragments(...fragments) {
  // return fragments.reduce((a, b) => a + b, 0);
  let sum = 0;
  for (const fragment of fragments) {
    sum += fragment;
  }
  return sum;
}

/**
 * Compte le nombre de fragments reçus.
 * @param  {...number} fragments
 * @returns {number}
 */
export function countFragments(...fragments) {
  return fragments.length;
}

/**
 * Calcule la moyenne des fragments reçus.
 * @param  {...number} fragments
 * @returns {number}
 */
export function averageFragments(...fragments) {
  return sumFragments(...fragments) / fragments.length;
}

/**
 * Ajoute la somme des fragments à une valeur de base.
 */
/**
 *
 * @param {number} base
 * @param  {...number} fragments
 * @returns {number}
 */
export function totalWithBase(base, ...fragments) {
  return base + sumFragments(...fragments);
}

/**
 * Construit un libellé indiquant le nombre de valeurs.
 */
/**
 *
 * @param {string} name
 * @param  {...number} values
 * @returns {string}
 */
export function formulaLabel(name, ...values) {
  return `${name} : ${countFragments(...values)} valeurs`;
}

/**
 * Prépare un résumé contenant la somme des valeurs.
 */
/**
 *
 * @param {string} name
 * @param  {...number} values
 * @returns {string}
 */
export function prepareMixture(name, ...values) {
  let total = sumFragments(...values);
  return `${name} = ${total}`;
}
