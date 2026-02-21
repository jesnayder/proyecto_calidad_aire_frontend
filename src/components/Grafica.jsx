import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Registrar los componentes necesarios de Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

/**
 * Función para obtener el color según el valor del AQI
 * @param {number} aqi - Valor del Índice de Calidad del Aire
 * @returns {object} Objeto con backgroundColor y borderColor
 */
function obtenerColorPorAQI(aqi) {
  // Escala estándar de AQI
  if (aqi <= 50) {
    // Verde - Bueno (Best)
    return {
      backgroundColor: 'rgba(0, 200, 0, 0.7)',
      borderColor: 'rgba(0, 180, 0, 1)'
    };
  } else if (aqi <= 100) {
    // Amarillo - Moderado
    return {
      backgroundColor: 'rgba(255, 255, 0, 0.7)',
      borderColor: 'rgba(255, 215, 0, 1)'
    };
  } else if (aqi <= 150) {
    // Naranja - Poco saludable para grupos sensibles
    return {
      backgroundColor: 'rgba(255, 165, 0, 0.7)',
      borderColor: 'rgba(255, 140, 0, 1)'
    };
  } else if (aqi <= 200) {
    // Rojo - Poco saludable
    return {
      backgroundColor: 'rgba(255, 0, 0, 0.7)',
      borderColor: 'rgba(220, 0, 0, 1)'
    };
  } else if (aqi <= 300) {
    // Púrpura - Muy poco saludable
    return {
      backgroundColor: 'rgba(128, 0, 128, 0.7)',
      borderColor: 'rgba(100, 0, 100, 1)'
    };
  } else {
    // Marrón/Rojo oscuro - Peligroso
    return {
      backgroundColor: 'rgba(139, 0, 0, 0.7)',
      borderColor: 'rgba(100, 0, 0, 1)'
    };
  }
}

/**
 * Componente que renderiza un gráfico de barras con datos de estaciones
 * @param {Array} datos - Array con los datos de estaciones del backend
 */
function Grafica({ datos, aiDescription }) {
  if (!datos || datos.length === 0) {
    return (
      <div className="grafica-container">
        <p style={{ color: '#999' }}>No hay datos disponibles para mostrar la gráfica.</p>
      </div>
    );
  }

  // Extraer valores de AQI
  const valoresAQI = datos.map((item) => {
    if (item.aqiValue && typeof item.aqiValue === 'number') return item.aqiValue;
    if (item.aqi && typeof item.aqi === 'string') {
      const parsed = parseInt(item.aqi, 10);
      return !isNaN(parsed) ? parsed : 0;
    }
    if (item.aqi && typeof item.aqi === 'number') return item.aqi;
    if (item.airQualityIndex) return item.airQualityIndex;
    if (item.pm25) return item.pm25;
    return 0;
  });

  // Transformar los datos recibidos del backend
  // Los datos pueden tener propiedades como: name, aqi, pm25, pm10, o2, no2, co, so2, etc.
  const chartData = {
    labels: datos.map((item, index) => {
      // Intentar obtener el nombre de la estación, sino usar un índice
      if (item.name) return item.name;
      if (item.city) return item.city;
      if (item.stationName) return item.stationName;
      return `Estación ${index + 1}`;
    }),
    datasets: [
      {
        label: 'AQI (Air Quality Index)',
        data: valoresAQI,
        backgroundColor: valoresAQI.map(aqi => obtenerColorPorAQI(aqi).backgroundColor),
        borderColor: valoresAQI.map(aqi => obtenerColorPorAQI(aqi).borderColor),
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };

  const opciones = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'x',
    plugins: {
      legend: {
        position: 'top',
        labels: {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          padding: 10,
          borderRadius: 4,
        },
      },
      title: {
        display: true,
        text: 'Calidad del Aire por Estación',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `AQI: ${Math.round(context.parsed.y)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 50,
        },
        title: {
          display: true,
          text: 'Índice (AQI)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Estaciones',
        },
      },
    },
  };

  return (
    <div className="grafica-container">
      <div className="chart-wrap">
        <Bar data={chartData} options={opciones} />
      </div>

      {/* División entre la gráfica y los paneles */}
      <div className="grafica-divider" aria-hidden="true" />

      {/* Contenedor con leyenda AQI y análisis de IA lado a lado */}
      <div className="leyenda-aqi-row">
        <div className="leyenda-aqi">
          <h3>Escala de Calidad del Aire (AQI)</h3>
          <div className="items-leyenda">
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(0, 200, 0, 0.7)' }}></div>
              <span>0-50: Bueno (Good)</span>
            </div>
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(255, 255, 0, 0.7)' }}></div>
              <span>51-100: Moderado (Moderate)</span>
            </div>
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(255, 165, 0, 0.7)' }}></div>
              <span>101-150: Poco saludable para sensibles (USG)</span>
            </div>
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(255, 0, 0, 0.7)' }}></div>
              <span>151-200: Poco saludable (Unhealthy)</span>
            </div>
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(128, 0, 128, 0.7)' }}></div>
              <span>201-300: Muy poco saludable (Very Unhealthy)</span>
            </div>
            <div className="item-leyenda">
              <div className="color-box" style={{ backgroundColor: 'rgba(139, 0, 0, 0.7)' }}></div>
              <span>301+: Peligroso (Hazardous)</span>
            </div>
          </div>
        </div>

        {aiDescription && (
          <div className="ai-analisis">
            <div className="ai-analisis-header">
              <h3>Análisis de IA</h3>
            </div>
            <div className="ai-analisis-body">
              <p>{aiDescription}</p>
            </div>
          </div>
        )}
      </div>

      <p className="grafica-info">
        Se muestran {datos.length} estación(es) monitoreada(s)
      </p>
    </div>
  );
}

export default Grafica;
