// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 * @param {string[]} inventory
 * @param {string} artifact
 * @returns {string[]}
 */
export function addArtifact(inventory, artifact) {
  inventory.push(artifact);
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 * @param {string[]} inventory
 * @returns {string | undefined}
 */
export function removeLastArtifact(inventory) {
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 * @param {string[]} inventory
 * @param {number} index
 * @param {string} artifact
 * @returns {string[]}
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory.splice(index, 1, artifact);
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 * @param {string[]} inventory
 * @param {string} name
 * @returns {string | undefined}
 */
export function findArtifact(inventory, name) {
  return inventory.find((artifact) => artifact === name);
}

/**
 * Normalise le nom d'un artefact.
 * @param {string} name
 * @returns {string}
 */
export function normalizeArtifactName(name) {
  return name.trim().toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 * @param {*} code
 * @returns
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-");
}
