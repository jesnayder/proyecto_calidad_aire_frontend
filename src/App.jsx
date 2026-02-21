import { useState, useEffect } from 'react';
import './App.css';
import Grafica from './components/Grafica';
import { obtenerCiudades, obtenerDatosIAPorCiudad, obtenerEstacionesPorCiudad } from './services/api';

function App() {
  const [ciudades, setCiudades] = useState([]);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [estaciones, setEstaciones] = useState([]);
  const [cargandoCiudades, setCargandoCiudades] = useState(true);
  const [cargandoDatos, setCargandoDatos] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Hook para cargar ciudades al montar el componente
   */
  useEffect(() => {
    const cargarCiudades = async () => {
      try {
        setCargandoCiudades(true);
        setError(null);
        const listaCiudades = await obtenerCiudades();
        
        if (Array.isArray(listaCiudades) && listaCiudades.length > 0) {
          setCiudades(listaCiudades);
          // No seleccionar ciudad por defecto - dejar que el usuario elija
          setCiudadSeleccionada('');
          setDescripcion('');
          setEstaciones([]);
        } else {
          setError('No se encontraron ciudades disponibles');
        }
      } catch (err) {
        setError(`Error al cargar ciudades: ${err.message}`);
        console.error('Error:', err);
      } finally {
        setCargandoCiudades(false);
      }
    };

    cargarCiudades();
  }, []);

  /**
   * Carga los datos de una ciudad específica
   */
  const cargarDatosCiudad = async (ciudad) => {
    if (!ciudad) {
      setError('Por favor selecciona una ciudad');
      return;
    }

    try {
      setCargandoDatos(true);
      setError(null);
      
      // Obtener estaciones y descripción de IA
      const datosIA = await obtenerDatosIAPorCiudad(ciudad);
      
      if (datosIA.aiDescription) {
        setDescripcion(datosIA.aiDescription);
      }

      // Obtener estaciones para graficar
      const estacionesList = await obtenerEstacionesPorCiudad(ciudad);
      
      if (Array.isArray(estacionesList)) {
        setEstaciones(estacionesList);
      } else {
        setEstaciones([]);
        setError('Los datos de estaciones no están disponibles');
      }
    } catch (err) {
      setError(`Error al cargar datos: ${err.message}`);
      console.error('Error:', err);
      setEstaciones([]);
    } finally {
      setCargandoDatos(false);
    }
  };

  /**
   * Manejador para cambio de ciudad
   */
  const handleCambiarCiudad = (e) => {
    const nuevaCiudad = e.target.value;
    setCiudadSeleccionada(nuevaCiudad);
    if (nuevaCiudad) {
      cargarDatosCiudad(nuevaCiudad);
    } else {
      // Limpiar datos cuando se deselecciona la ciudad
      setDescripcion('');
      setEstaciones([]);
      setError(null);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌍 Air Quality Monitor - AI Dashboard</h1>
        <p className="subtitle">Monitoreo de estaciones de aire en tiempo real</p>
      </header>

      <main className="app-main">
        {/* Mostrar error de carga de ciudades */}
        {cargandoCiudades && (
          <div className="mensaje-cargando">
            <p>Cargando ciudades disponibles...</p>
            <div className="loader"></div>
          </div>
        )}

        {/* Error general */}
        {error && (
          <div className="mensaje-error">
            <p>⚠️ Error: {error}</p>
            <details>
              <summary>Detalles técnicos</summary>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Verifica que el servidor backend esté ejecutándose en{' '}
                <code>http://localhost:8080</code> (Docker) o{' '}
                <code>http://localhost:5255</code> (desarrollo local).
              </p>
              <p style={{ fontSize: '0.85rem' }}>
                Si usas Docker, ejecuta: <code>docker-compose up</code>
              </p>
            </details>
          </div>
        )}

        {/* Selector de ciudad */}
        {!cargandoCiudades && ciudades.length > 0 && (
          <section className="seccion-selector">
            <label htmlFor="ciudadSelect" className="label-ciudad">
              Selecciona una ciudad:
            </label>
            <select
              id="ciudadSelect"
              value={ciudadSeleccionada}
              onChange={handleCambiarCiudad}
              className="select-ciudad"
              disabled={cargandoDatos}
            >
              <option value="">-- Elige una ciudad --</option>
              {ciudades.map((ciudad) => (
                <option key={ciudad} value={ciudad}>
                  {ciudad}
                </option>
              ))}
            </select>
          </section>
        )}

        {/* Mostrar mensaje de carga de datos */}
        {cargandoDatos && (
          <div className="mensaje-cargando">
            <p>Cargando datos de {ciudadSeleccionada}...</p>
            <div className="loader"></div>
          </div>
        )}

        {/* Mostrar contenido si datos se cargaron correctamente */}
        {!cargandoCiudades && !cargandoDatos && !error && ciudadSeleccionada && (
          <div className="contenido">
              {/* Sección de gráfica (incluye leyenda AQI y análisis IA al lado) */}
              {estaciones && estaciones.length > 0 ? (
                <section className="seccion-grafica">
                  <h2>📈 Datos de Estaciones - {ciudadSeleccionada}</h2>
                  <Grafica datos={estaciones} aiDescription={descripcion} />
                </section>
              ) : (
              <p className="sin-datos">
                No hay datos de estaciones disponibles para {ciudadSeleccionada}.
              </p>
            )}
          </div>
        )}

        {/* Mostrar mensaje cuando no hay ciudad seleccionada */}
        {!cargandoCiudades && !ciudadSeleccionada && !error && (
          <div className="mensaje-cargando">
            <p>📍 Por favor selecciona una ciudad para comenzar</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 AI-API Air Quality Monitor - Diplomado .NET Corporación Universitaria Americana</p>
      </footer>
    </div>
  );
}

export default App;
