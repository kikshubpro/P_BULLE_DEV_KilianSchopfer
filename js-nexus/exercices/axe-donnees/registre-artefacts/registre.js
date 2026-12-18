// @ts-check

// TODO : importer createArtifact et artifactLabel depuis ../fiches-artefacts/artefacts.js
// TODO : importer isArchiveCode et normalizeArtifactName depuis ../inventaire-archives/inventaire.js
import { artifactLabel, createArtifact } from "../fiches-artefacts/artefacts";
import {
  isArchiveCode,
  normalizeArtifactName,
} from "../inventaire-archives/inventaire";

/**
 * Transforme une ligne du registre en fiche d'artefact.
 * @param {*} line
 * @returns {*}
 */
export function parseEntry(line) {
  let seperatedEntry = line.split(";");
  for (let i = 0; i < seperatedEntry.length; i++) {
    seperatedEntry[i] = seperatedEntry[i].trim();
  }

  if (!isArchiveCode(seperatedEntry[0])) {
    throw new Error(`Code invalide : ${seperatedEntry[0]}`);
  } else if (isNaN(seperatedEntry[2])) {
    throw new Error(`Puissance invalide : ${seperatedEntry[1]}`);
  } else {
    return createArtifact(
      parseInt(seperatedEntry[0].slice(4)),
      seperatedEntry[1],
      parseInt(seperatedEntry[2]),
    );
  }
}

/**
 * Construit le registre à partir d'un texte de plusieurs lignes.
 * @param {string} text
 * @returns {array}
 */
export function buildRegistry(text) {
  let seperatedEntry = text.split("\n");
  let array = [];
  for (let i = 0; i < seperatedEntry.length; i++) {
    if (seperatedEntry[i].trim() !== "") {
      array.push(parseEntry(seperatedEntry[i]));
    }
  }
  return array;
}

/**
 * Sélectionne et trie les artefacts les plus puissants, sans modifier le registre.
 * @param {*} registry
 * @param {number} minPower
 * @returns {*}
 */
export function strongestArtifacts(registry, minPower = 0) {
  let array = [];
  for (let i = 0; i < registry.length; i++) {
    if (registry[i].power >= minPower) {
      array.push(registry[i]);
    }
  }

  array.sort((a, b) => {
    if (a.name < b.name) return -1;
    else if (a.name === b.name) return 0;
    else return 1;
  });

  return array.sort((a, b) => b.power - a.power);
}

/**
 * Construit les libellés de tous les artefacts.
 * @param {*} registry
 * @returns {*}
 */
export function registryLabels(registry) {
  for (let i = 0; i < registry.length; i++) {
    registry[i] = artifactLabel(registry[i]);
  }

  return registry.map((a) => a);
}

/**
 * Calcule la puissance totale du registre.
 * @param {*} registry
 * @returns {number}
 */
export function totalPower(registry) {
  let array = [0];

  for (let i = 0; i < registry.length; i++) {
    array.push(registry[i].power);
  }

  return array.reduce((a, b) => a + b);
}

/**
 * Regroupe les noms des artefacts par niveau de puissance.
 * @param {*} registry
 * @returns {object}
 */
export function groupByPowerLevel(registry) {
  let faibles = [];
  let moyens = [];
  let forts = [];

  for (let i = 0; i < registry.length; i++) {
    if (registry[i].power < 50) {
      faibles.push(registry[i].name);
    } else if (registry[i].power < 80) {
      moyens.push(registry[i].name);
    } else {
      forts.push(registry[i].name);
    }
  }

  return {
    faible: faibles,
    moyen: moyens,
    fort: forts,
  };
}

/**
 * Recherche un artefact par son nom, sans tenir compte des majuscules ni des espaces externes.
 * @param {*} registry
 * @param {string} name
 * @returns {object}
 */
export function findByName(registry, name) {
  // let firstLetter = name[0].toUpperCase();
  // name.replace("", firstLetter);
  for (const artifact of registry) {
    if (normalizeArtifactName(artifact.name) === normalizeArtifactName(name)) {
      return artifact;
    }
  }
}
