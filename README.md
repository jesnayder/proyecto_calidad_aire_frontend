# Frontend — React + Vite

## 📖 Descripción
Aplicación web moderna de monitoreo de calidad del aire construida con **React** y **Vite**. Proporciona visualización de datos en tiempo real de estaciones de calidad de aire mediante gráficos interactivos, junto con análisis inteligente generado por IA para cada ciudad seleccionada.

La aplicación permite:
- Seleccionar ciudades y visualizar datos de calidad de aire (AQI)
- Ver gráficos interactivos con datos históricos
- Recibir análisis de IA personalizados para cada ciudad
- Interfaz responsiva y moderna

## 🛠️ Requisitos Previos
- **Node.js** 16+ (recomendado 18+)
- **npm** (incluido con Node.js) o **yarn**
- Acceso a la API backend corriendo en `http://localhost:5000` (por defecto)

## 📦 Instalación

### 1. Clonar o descargar el proyecto
```bash
cd frontend
```

### 2. Instalar dependencias
```bash
npm install
```

Esto instalará todas las dependencias necesarias incluyendo:
- **React 19.2** — Librería de interfaz de usuario
- **Vite** — Herramienta de construcción ultrarrápida
- **Chart.js** — Librería para gráficos
- **react-chartjs-2** — Integración de Chart.js con React

## ⚙️ Configuración

### Variables de Entorno
El frontend requiere configurar la URL de la API mediante la variable de entorno `VITE_API_BASE_URL`.

Crear un archivo `.env` en la carpeta `frontend`:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

**Valores por defecto:**
- Si no se especifica `.env`, el valor por defecto es `http://localhost:5000/api`

**Ejemplo para diferentes entornos:**
```env
# Desarrollo local
VITE_API_BASE_URL=http://localhost:5000/api

# Desarrollo remoto
VITE_API_BASE_URL=https://api.ejemplo.com/api

# Producción
VITE_API_BASE_URL=https://api-prod.ejemplo.com/api
```

## 🚀 Scripts Disponibles

| Script | Comando | Descripción |
|--------|---------|-------------|
| **desarrollo** | `npm run dev` | Inicia el servidor de desarrollo (localhost:5173) con hot-reload |
| **construcción** | `npm run build` | Genera la versión optimizada para producción |
| **vista previa** | `npm run preview` | Previsualiza localmente la versión de producción |
| **linting** | `npm run lint` | Valida el código con ESLint |

### Ejemplo de desarrollo:
```bash
cd frontend
npm install
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

### Construcción para producción:
```bash
npm run build
npm run preview  # Opcional: ver cómo se ve en producción
```

Los archivos optimizados estarán en la carpeta `dist/`.

## 📁 Estructura del Proyecto

```
frontend/
├── public/                  # Archivos estáticos
├── src/
│   ├── components/
│   │   └── Grafica.jsx     # Componente para gráficos de calidad de aire
│   ├── services/
│   │   └── api.js          # Servicio centralizado para llamadas HTTP
│   ├── App.jsx             # Componente principal de la aplicación
│   ├── App.css             # Estilos del componente principal
│   ├── main.jsx            # Punto de entrada de la aplicación
│   └── index.css           # Estilos globales
├── index.html              # HTML principal
├── package.json            # Dependencias y configuración
├── vite.config.js          # Configuración de Vite
├── eslint.config.js        # Configuración de ESLint
└── README.md               # Este archivo
```

## 🔌 Integración con la API

### Servicio API (`src/services/api.js`)
Módulo centralizado que maneja todas las comunicaciones con el backend:

#### Funciones disponibles:

**obtenerCiudades()**
- **Endpoint:** `GET /api/stations/cities`
- **Retorna:** Array con nombres de ciudades disponibles
- **Uso:**
  ```javascript
  const ciudades = await obtenerCiudades();
  ```

**obtenerDatosIAPorCiudad(ciudad)**
- **Endpoint:** `GET /api/stations/ai/{ciudad}`
- **Parámetros:** `ciudad` (string) - nombre de la ciudad
- **Retorna:** Objeto con análisis de IA e información de calidad de aire
- **Uso:**
  ```javascript
  const datos = await obtenerDatosIAPorCiudad('Bogotá');
  // Retorna: { aiDescription: "...", ... }
  ```

**obtenerEstacionesPorCiudad(ciudad)**
- **Endpoint:** `GET /api/stations/{ciudad}`
- **Parámetros:** `ciudad` (string) - nombre de la ciudad
- **Retorna:** Array con datos de estaciones
- **Uso:**
  ```javascript
  const estaciones = await obtenerEstacionesPorCiudad('Bogotá');
  ```

### Manejo de Errores
El servicio incluye validación HTTP y manejo de errores:
- Valida respuestas (status HTTP)
- Parsea JSON automáticamente
- Lanza excepciones descriptivas
- Registra errores en consola

## 🎨 Componentes Principales

### App.jsx
Componente raíz que:
- Carga la lista de ciudades al montarse
- Gestiona el estado de ciudades, descripciones e estaciones
- Proporciona interfaz para seleccionar ciudades
- Muestra análisis de IA y gráficos

**Estados principales:**
- `ciudades` — Lista de ciudades disponibles
- `ciudadSeleccionada` — Ciudad seleccionada actualmente
- `descripcion` — Análisis de IA de la ciudad
- `estaciones` — Datos de estaciones para graficar
- `cargandoDatos` — Indica si se están cargando datos
- `error` — Mensaje de error si ocurre

### Grafica.jsx
Componente de visualización que:
- Muestra gráficos interactivos de datos AQI
- Usa Chart.js para renderizar gráficos
- Es responsivo y se adapta a diferentes tamaños de pantalla
- Permite mostrar/ocultar análisis de IA

## ✨ Características Principales

### 1. Selección de Ciudades
- Menú desplegable con ciudades disponibles
- Carga automática al iniciar la aplicación
- Interfaz clara y accesible

### 2. Visualización de Datos
- Gráficos interactivos con Chart.js
- Escala de calidad del aire (AQI)
- Datos de múltiples estaciones por ciudad

### 3. Análisis Inteligente con IA
- Análisis automático generado por el backend
- Descripción detallada de la calidad del aire
- Control para mostrar/ocultar el panel de IA
- Datos solicitados al servidor bajo demanda

### 4. Gestión de Estados
- Indicadores de carga (`Cargando...`)
- Manejo de errores con mensajes claros
- Retroalimentación visual al usuario

## 🔧 Configuración del Backend

Asegúrate de que el backend esté:
1. **Ejecutándose** en `http://localhost:5000` (o la URL configurada)
2. **Exponiendo los endpoints:**
   - `GET /api/stations/cities` — Lista de ciudades
   - `GET /api/stations/ai/{ciudad}` — Análisis de IA
   - `GET /api/stations/{ciudad}` — Estaciones por ciudad
3. **Configurando CORS** para permitir solicitudes desde el frontend

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge (últimas versiones)
- ✅ Responsive (móvil, tablet, desktop)
- ✅ JavaScript moderno (ES6+)

## 🐛 Troubleshooting

### "No se encontraron ciudades disponibles"
**Causas posibles:**
- Backend no está ejecutándose
- La URL de la API es incorrecta en `.env`
- El endpoint `/api/stations/cities` no existe

**Solución:**
```bash
# Verifica que el backend esté corriendo
# Asegúrate que VITE_API_BASE_URL sea correcta
# Revisa la consola del navegador (F12) para más detalles
```

### "Error al cargar datos"
**Causas posibles:**
- El servidor respondió con error (HTTP 5xx)
- La ciudad tiene un nombre diferente
- Problema de conexión de red

**Solución:**
- Revisa los logs del backend
- Verifica que la ciudad existe en la base de datos
- Comprueba la conexión a internet

### Puerto 5173 ya está en uso
**Solución:**
```bash
npm run dev -- --port 3000  # Usa otro puerto
```

### CORS errors
**Solución:**
Configura CORS en el backend para aceptar solicitudes del frontend:
```csharp
// En .NET Backend (ejemplo)
services.AddCors(options => {
    options.AddPolicy("AllowFrontend", builder => {
        builder.WithOrigins("http://localhost:5173")
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});
```

## 📚 Documentación Adicional

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Chart.js Documentation](https://www.chartjs.org)
- [JavaScript Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 🤝 Contribuciones

Para contribuir al proyecto:
1. Crea una rama nueva (`git checkout -b feature/nueva-feature`)
2. Realiza tus cambios
3. Haz commit de tus cambios (`git commit -am 'Agrega nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Crea un Pull Request

## 📄 Licencia

Proyecto del **Diplomado .NET** — Corporación Universitaria Americana (2026)

---

**Última actualización:** Febrero 20, 2026
