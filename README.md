# Mapa Interactivo Grurent

Aplicación de mapa interactivo con filtros y búsqueda que se alimenta de un archivo JSON.

## 🚀 Características

- **Mapa interactivo** con tema oscuro usando Leaflet
- **Panel lateral** con filtros categorizados
- **Búsqueda** de ubicaciones por nombre, dirección o ciudad
- **Filtros dinámicos** por tipo de servicio
- **Marcadores personalizados** con colores según categoría
- **Popups informativos** con detalles de cada ubicación
- **Geolocalización** del usuario
- **Modo pantalla completa**
- **Diseño responsive**

## 📋 Estructura del Proyecto

```
map/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos con tema oscuro
├── app.js             # Lógica JavaScript
├── locations.json     # Datos de ubicaciones (REEMPLAZAR CON TU JSON)
└── README.md          # Este archivo
```

## 🔧 Configuración

### 1. Estructura del JSON

El archivo `locations.json` debe tener la siguiente estructura:

```json
[
  {
    "id": 1,
    "name": "Nombre de la sede",
    "address": "Dirección completa",
    "city": "Ciudad",
    "lat": 45.4642,
    "lng": 9.1900,
    "phone": "+39 02 1234567",
    "email": "contacto@ejemplo.it",
    "services": ["autogrù", "piattaforme-aeree", "escavatori"]
  }
]
```

### Campos disponibles:

- **id** (número): Identificador único
- **name** (string): Nombre de la ubicación
- **address** (string): Dirección
- **city** (string): Ciudad
- **lat** (número): Latitud
- **lng** (número): Longitud
- **phone** (string, opcional): Teléfono
- **email** (string, opcional): Email
- **services** (array): Lista de servicios disponibles

### Servicios disponibles:

**Sollevamento:**
- `autogrù`
- `piattaforme-aeree`
- `sollevatori-telescopici`

**Movimento terra:**
- `escavatori`
- `pale`
- `terne-articolati`

**Cantieri:**
- `ponteggi`
- `prefabbricati`
- `gruppi-elettrogeni`

**Logistica:**
- `carrelli-elevatori`

**Multipla:**
- `piu-macchinari`

## 🌐 Uso con JSON Online

### Opción 1: Modificar la URL en el código

Edita `app.js` línea 5:

```javascript
const CONFIG = {
    mapCenter: [45.4642, 9.1900],
    mapZoom: 6,
    jsonUrl: 'https://tu-servidor.com/ruta/a/locations.json', // Cambia esta URL
    darkTileLayer: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
};
```

### Opción 2: Cargar dinámicamente desde JavaScript

```javascript
// Después de cargar la página
window.GrurentMap.loadLocations('https://tu-servidor.com/ruta/a/locations.json');
```

### Opción 3: Usar GitHub/GitLab como hosting

1. Sube tu JSON a un repositorio público
2. Usa la URL raw:
   - GitHub: `https://raw.githubusercontent.com/usuario/repo/main/locations.json`
   - GitLab: `https://gitlab.com/usuario/repo/-/raw/main/locations.json`

### Opción 4: Servicios de hosting JSON

- **JSONBin.io**: https://jsonbin.io
- **My JSON Server**: https://my-json-server.typicode.com
- **Pastebin**: https://pastebin.com (modo raw)

## 🚀 Cómo ejecutar

### Método 1: Servidor local simple

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (con npx)
npx http-server

# PHP
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

### Método 2: Extensión de VS Code

Instala "Live Server" y haz clic derecho en `index.html` → "Open with Live Server"

### Método 3: Abrir directamente

⚠️ **Nota**: Algunos navegadores bloquean CORS al abrir archivos locales. Usa un servidor local para mejor compatibilidad.

## 🎨 Personalización

### Cambiar colores de categorías

Edita el objeto `categoryColors` en `app.js`:

```javascript
const categoryColors = {
    'autogrù': '#ff9800',  // Naranja
    'escavatori': '#f44336', // Rojo
    // ... añade más
};
```

### Cambiar centro del mapa

Edita `CONFIG.mapCenter` en `app.js`:

```javascript
mapCenter: [45.4642, 9.1900], // [latitud, longitud]
mapZoom: 6, // Nivel de zoom inicial
```

### Cambiar estilo del mapa

Edita `CONFIG.darkTileLayer` con otros proveedores:

```javascript
// Claro
'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'

// Oscuro (actual)
'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'

// OpenStreetMap estándar
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
```

## 📱 Funcionalidades

### Búsqueda
- Escribe en el campo de búsqueda
- Presiona Enter o haz clic en el botón de búsqueda
- El mapa se centrará en el primer resultado

### Filtros
- Haz clic en las categorías para expandirlas
- Marca los servicios que deseas ver
- Los marcadores se actualizan automáticamente

### Controles del mapa
- **Ubicación**: Centra el mapa en tu posición actual
- **Pantalla completa**: Expande el mapa a pantalla completa
- **Zoom +/-**: Acerca o aleja el mapa

### API JavaScript

```javascript
// Cargar nuevas ubicaciones
window.GrurentMap.loadLocations('url-del-json');

// Centrar mapa
window.GrurentMap.setMapCenter(lat, lng, zoom);

// Limpiar filtros
window.GrurentMap.clearFilters();
```

## 🔒 CORS y Seguridad

Si tu JSON está en otro dominio, asegúrate de que el servidor permita CORS:

```
Access-Control-Allow-Origin: *
```

O usa un proxy CORS como:
- https://cors-anywhere.herokuapp.com/
- https://api.allorigins.win/raw?url=

## 📝 Notas

- Los marcadores muestran el número de servicios disponibles
- El color del marcador corresponde al primer servicio de la lista
- Los popups muestran todos los servicios con sus colores respectivos
- La aplicación es completamente responsive

## 🐛 Solución de problemas

**El mapa no carga:**
- Verifica la conexión a internet
- Revisa la consola del navegador (F12)
- Asegúrate de usar un servidor local

**El JSON no carga:**
- Verifica que la URL sea correcta
- Comprueba que el JSON tenga el formato correcto
- Revisa problemas de CORS

**Los marcadores no aparecen:**
- Verifica que las coordenadas sean correctas (lat/lng)
- Asegúrate de que los servicios existan en `categoryColors`

## 📄 Licencia

Este proyecto es de código abierto y puede ser usado libremente.
