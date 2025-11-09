# Mapa Interactivo Grurent con Clustering y Formulario

## 🎯 Nuevas Funcionalidades

### ✅ Clustering de Marcadores
- Los puntos cercanos se agrupan automáticamente en clusters
- Los clusters muestran el número de ubicaciones en la zona
- Al hacer clic en un cluster, se abre el formulario con todas las sedes de esa zona

### ✅ Formulario de Contacto Integrado
- Modal que se abre al hacer clic en un cluster o marcador individual
- Muestra todas las sedes disponibles en la zona seleccionada
- Detección automática de región y ciudad
- Envío de datos al webhook con información de las sedes

### ✅ Detección Automática de Zona
- Los campos "Regione" y "Città" se rellenan automáticamente
- El webhook recibe información de cuántas sedes hay en la zona
- Se envían los nombres de todas las sedes interesadas

## 🚀 Cómo Funciona

### 1. Clustering Automático
Cuando hay múltiples ubicaciones cercanas:
- Se agrupan en un círculo amarillo con el número de sedes
- Al hacer zoom, los clusters se dividen en marcadores individuales
- Al hacer clic en el cluster, se abre el formulario

### 2. Formulario de Contacto
Al hacer clic en un cluster o marcador:
1. Se abre un modal con el formulario
2. Muestra la lista de sedes disponibles en la zona
3. Los campos de región y ciudad se rellenan automáticamente
4. El usuario completa sus datos
5. Al enviar, se crea un lead en el webhook con toda la información

### 3. Datos Enviados al Webhook

```json
{
  "Nome": "Nombre del usuario",
  "Email": "email@ejemplo.com",
  "Telefono": "+39 123456789",
  "Partita IVA": "IT12345678901",
  "Messaggio": "Mensaje del usuario",
  "Regione": "Lombardia",
  "Citta": "Milano",
  "Noleggiare": "ESCAVATORI",
  "Sedi Interessate": "Grurent Milano Centro, Grurent Milano Nord, Grurent Milano Sud",
  "Numero Sedi": 3,
  "Date": "6 de Novembre de 2025",
  "Time": "16:24",
  "Page URL": "http://localhost:8000",
  "form_id": "grurent_map_contact_form",
  "form_name": "Formulario Mappa Grurent"
}
```

## 📋 Estructura del JSON Actualizada

Cada ubicación ahora incluye el campo `region`:

```json
{
  "id": 1,
  "name": "Grurent Milano Centro",
  "address": "Via Roma 123",
  "city": "Milano",
  "region": "Lombardia",
  "lat": 45.4642,
  "lng": 9.1900,
  "phone": "+39 02 1234567",
  "email": "milano@grurent.it",
  "services": ["autogrù", "piattaforme-aeree", "escavatori"]
}
```

## 🎨 Personalización del Clustering

### Cambiar el radio de agrupación
En `app.js`, línea 48:

```javascript
markerClusterGroup = L.markerClusterGroup({
    maxClusterRadius: 80, // Cambia este valor (default: 80)
    // Valores más altos = más agrupación
    // Valores más bajos = menos agrupación
});
```

### Cambiar colores de los clusters
En `styles.css`:

```css
.marker-cluster-small,
.marker-cluster-medium,
.marker-cluster-large {
    background-color: rgba(251, 191, 36, 0.6); /* Color exterior */
}

.marker-cluster-small div,
.marker-cluster-medium div,
.marker-cluster-large div {
    background-color: rgba(251, 191, 36, 0.9); /* Color interior */
    color: #1a202c; /* Color del texto */
}
```

## 🔧 Configuración del Webhook

El webhook está configurado en `app.js`, línea 6:

```javascript
const CONFIG = {
    webhookUrl: 'https://webhook.nimboxtalk.chat/webhook/create-lead2',
    // ... otras configuraciones
};
```

## 📱 Funcionalidades del Modal

### Abrir modal manualmente
```javascript
// Desde la consola o tu código
window.GrurentMap.openContactModal([location1, location2, ...]);
```

### Cerrar modal
- Clic en la X
- Clic fuera del modal
- Después de enviar exitosamente (automático)

## 🎯 Casos de Uso

### Caso 1: Usuario hace clic en un cluster
1. Se abre el modal
2. Muestra "Sedi disponibili nella zona: 3"
3. Lista las 3 sedes
4. Región y ciudad se rellenan automáticamente
5. Usuario completa el formulario
6. Se envía al webhook con información de las 3 sedes

### Caso 2: Usuario hace clic en un marcador individual
1. Se abre el popup con información de la sede
2. Usuario hace clic en "Richiedi Preventivo"
3. Se abre el modal con esa sede específica
4. Proceso igual al caso 1

### Caso 3: Usuario busca una ubicación
1. Escribe en el buscador
2. El mapa se centra en los resultados
3. Los clusters se actualizan automáticamente
4. Usuario puede hacer clic en cluster o marcador

## 🔍 Datos Importantes en el Webhook

El webhook recibe información clave para el seguimiento:

- **Sedi Interessate**: Nombres de todas las sedes en la zona
- **Numero Sedi**: Cantidad de sedes (útil para estadísticas)
- **Regione**: Detectada automáticamente
- **Citta**: Detectada automáticamente
- **form_id**: `grurent_map_contact_form` (para identificar origen)

## 🐛 Solución de Problemas

### Los clusters no aparecen
- Verifica que la librería `leaflet.markercluster` esté cargada
- Revisa la consola del navegador para errores
- Asegúrate de que hay múltiples ubicaciones cercanas

### El formulario no se abre
- Verifica que el modal esté en el HTML
- Revisa que los event listeners estén inicializados
- Comprueba la consola para errores de JavaScript

### El webhook no recibe datos
- Verifica la URL del webhook en CONFIG
- Revisa la consola de red (Network tab)
- Comprueba que todos los campos requeridos estén completos

## 📊 Estadísticas del Mapa

Actualmente el mapa incluye:
- **23 ubicaciones** en total
- **10 ciudades** principales
- **8 regiones** de Italia
- Múltiples sedes en: Milano (4), Roma (3), Torino (2), Napoli (2), etc.

## 🚀 Próximos Pasos

Para usar tu propio JSON online:
1. Sube tu archivo JSON a un servidor
2. Actualiza `CONFIG.jsonUrl` en `app.js`
3. Asegúrate de que incluya el campo `region` en cada ubicación
4. El clustering y formulario funcionarán automáticamente

## 📝 Notas Importantes

- El clustering es automático y no requiere configuración adicional
- La detección de zona usa el primer marcador del cluster
- Si todas las sedes están en la misma ciudad/región, se usa esa información
- El formulario valida todos los campos antes de enviar
- Los datos se envían en formato JSON al webhook
