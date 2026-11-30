/**
 * Motor de recomendación básico (versión 50%)
 * Filtra y puntúa plantas según perfil del espacio.
 * Normas de referencia: claridad de algoritmos, separacion de responsabilidades.
 */

const WEIGHTS = {
  luz: 30,
  area: 15,
  riego: 10,
  polinizador: 25,
  nativa: 10,
  floracion: 10
};

/**
 * @param {Object} perfil - { luz, area, riego, polinizadoresObjetivo: string[] }
 * @param {Array} plantas - catálogo
 * @returns {Array} plantas ordenadas por puntaje
 */
function recomendarPlantas(perfil, plantas) {
  if (!perfil || !plantas || !Array.isArray(plantas)) {
    return [];
  }

  const candidatas = plantas
    .filter(p => esCompatibleLuz(p, perfil.luz))
    .filter(p => (p.areaMin || 0) <= (perfil.area || 999))
    .map(p => {
      const puntaje = calcularPuntaje(p, perfil);
      return { ...p, puntaje };
    })
    .filter(p => p.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje);

  return candidatas;
}

function esCompatibleLuz(planta, luzEspacio) {
  if (!luzEspacio) return true;
  const luz = (planta.luz || '').toLowerCase();
  const espacio = luzEspacio.toLowerCase();
  if (espacio.includes('sol') && luz.includes('sol')) return true;
  if (espacio.includes('media') && (luz.includes('media') || luz.includes('sol'))) return true;
  if (espacio.includes('sombra') && luz.includes('sombra')) return true;
  return false;
}

function calcularPuntaje(planta, perfil) {
  let score = 0;

  // Luz
  if (esCompatibleLuz(planta, perfil.luz)) score += WEIGHTS.luz;

  // Área
  if ((planta.areaMin || 0) <= (perfil.area || 0)) score += WEIGHTS.area;

  // Riego
  if (planta.riego && perfil.riego &&
      planta.riego.toLowerCase() === perfil.riego.toLowerCase()) {
    score += WEIGHTS.riego;
  }

  // Polinizadores objetivo
  const objetivos = perfil.polinizadoresObjetivo || [];
  if (objetivos.length && planta.polinizadores) {
    const matches = planta.polinizadores.filter(p =>
      objetivos.some(o => p.toLowerCase().includes(o.toLowerCase()) || o.toLowerCase().includes(p.toLowerCase()))
    );
    score += Math.min(WEIGHTS.polinizador, matches.length * 10);
  }

  // Nativa
  if (planta.nativa) score += WEIGHTS.nativa;

  // Floración presente
  if (planta.floracion && planta.floracion.length > 0) score += WEIGHTS.floracion;

  return Math.min(100, score);
}

// Export for browser
if (typeof window !== 'undefined') {
  window.recomendarPlantas = recomendarPlantas;
  window.calcularPuntaje = calcularPuntaje;
}
