/**
 * Servicio para consumir la API de backend
 */

// URL del API - Prioriza la variable de entorno Vite `VITE_API_BASE_URL`.
// Crea un archivo `.env` en la carpeta `frontend` con: VITE_API_BASE_URL="http://localhost:5000/api"
// Valor por defecto: http://localhost:5000/api
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Obtiene la lista de ciudades disponibles
 * @returns {Promise<Array>} Array con nombres de ciudades
 */
export async function obtenerCiudades() {
  try {
    const response = await fetch(`${API_BASE_URL}/stations/cities`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const ciudades = await response.json();
    return ciudades || [];
  } catch (error) {
    console.error('Error al obtener ciudades:', error);
    throw error;
  }
}

/**
 * Obtiene estaciones y descripción de IA para una ciudad
 * @param {string} ciudad - Nombre de la ciudad
 * @returns {Promise<Object>} Objeto con AiDescription y datos
 */
export async function obtenerDatosIAPorCiudad(ciudad) {
  try {
    const response = await fetch(`${API_BASE_URL}/stations/ai/${encodeURIComponent(ciudad)}`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error al obtener datos de IA:', error);
    throw error;
  }
}

/**
 * Obtiene estaciones para una ciudad específica
 * @param {string} ciudad - Nombre de la ciudad
 * @returns {Promise<Array>} Array con estaciones
 */
export async function obtenerEstacionesPorCiudad(ciudad) {
  try {
    const response = await fetch(`${API_BASE_URL}/stations/by-city/${encodeURIComponent(ciudad)}`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const estaciones = await response.json();
    return estaciones || [];
  } catch (error) {
    console.error('Error al obtener estaciones:', error);
    throw error;
  }
}

