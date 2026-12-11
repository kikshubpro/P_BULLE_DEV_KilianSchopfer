// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
  /**
   * Crée une nouvelle découverte.
   */
  constructor(name, date, importance) {
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   */
  isImportant() {
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   */
  year() {
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 * @param {Date} date1
 * @param {Date} date2
 * @returns {number}
 */
export function daysBetween(date1, date2) {
  return (date2.getTime() - date1.getTime()) / 1000 / 60 / 60 / 24;
}

/**
 * Recherche une découverte par son nom.
 * @param {*[]} discoveries
 * @param {string} name
 * @returns {* | undefined}
 */
export function findDiscovery(discoveries, name) {
  return discoveries.find((discovery) => discovery.name === name);
}

/**
 * Construit un résumé d'une découverte.
 * @param {*} discovery
 * @returns {string}
 */
export function discoverySummary(discovery) {
  return `${discovery.name} - ${discovery.date.getFullYear()}`;
}
