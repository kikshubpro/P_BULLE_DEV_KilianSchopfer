// @ts-check

/**
 * Crée une fiche d'artefact.
 * @param {*} id
 * @param {string} name
 * @param {number} power
 * @returns {*}
 */
export function createArtifact(id, name, power) {
  return {
    id: id,
    name: name,
    power: power,
  };
}

/**
 * Construit le libellé d'un artefact.
 * @param {*} artifact
 * @returns {string}
 */
export function artifactLabel(artifact) {
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 * @param {*} artifact
 * @param {number} bonus
 * @returns {*}
 */
export function upgradeArtifact(artifact, bonus) {
  return {
    id: artifact.id,
    name: artifact.name,
    power: artifact.power + bonus,
  };
}

/**
 * Crée une copie archivée d'un artefact.
 * @param {*} artifact
 * @returns {*}
 */
export function archiveArtifact(artifact) {
  return {
    id: artifact.id,
    name: artifact.name,
    power: artifact.power,
    archived: true,
  };
}

/**
 * Convertit un artefact en chaîne JSON.
 * @param {JSON} artifact
 * @returns {*}
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 * @param {*} text
 * @returns {JSON}
 */
export function fromJson(text) {
  return JSON.parse(text);
}
