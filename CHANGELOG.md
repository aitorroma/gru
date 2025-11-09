# Changelog - Mapa Grurent

## [1.4.0] - 2025-11-06

### Cambiado
- **Formulario Rediseñado**: Nuevo diseño según especificaciones
  - Título: "Contatta Sede" (antes "Richiedi Preventivo")
  - Mensaje informativo más sutil
  - Campos reorganizados

### Agregado
- **Nuevos Campos**:
  - Inizio Noleggio (fecha)
  - Fine Noleggio (fecha)
  - Nome Completo
  - Nome Azienda
  - P.IVA
- **Campos Ocultos**: Región y ciudad se envían automáticamente sin mostrarse

### Eliminado
- Checkbox de Privacy Policy
- Select "Noleggiare" visible (ahora campo oculto con valor "generale")

### Mejorado
- Labels más sutiles (color #a0aec0)
- Inputs con mejor contraste (#2d3748)
- Soporte completo para inputs de fecha en tema oscuro
- Validación simplificada (solo nombre, email y teléfono requeridos)

## [1.3.0] - 2025-11-06

### Agregado
- **Logo Grurent**: Logo oficial en el header del sidebar
- **Branding Completo**: Esquema de colores naranja de Grurent aplicado en toda la aplicación

### Cambiado
- **Colores Principales**: De amarillo (#fbbf24) a naranja Grurent (#FFA726)
- **Paleta de Servicios**: Todos los servicios usan tonos de naranja
- **Clusters**: Naranja con mejor contraste y sombras
- **Botones**: Gradiente naranja con hover mejorado
- **Modal**: Acentos naranjas en títulos y bordes
- **Focus States**: Borde naranja con sombra sutil

### Mejorado
- Contraste visual con el esquema de colores corporativo
- Consistencia de marca en todos los elementos
- Efectos visuales con colores Grurent
- Legibilidad con texto blanco sobre naranja

## [1.2.0] - 2025-11-06

### Agregado
- **Buscador Mejorado**: Funcionalidad completa de búsqueda
  - Búsqueda por ciudad, región, nombre y dirección
  - Botón de limpiar búsqueda (X rojo)
  - Resultados visuales con contador
  - Zoom inteligente según número de resultados
  - Mensajes informativos de resultados

### Mejorado
- Placeholder del buscador más descriptivo
- Búsqueda case-insensitive con trim automático
- Zoom adaptativo: cercano para 1 resultado, ajustado para múltiples
- Botón de limpiar aparece/desaparece automáticamente

## [1.1.0] - 2025-11-06

### Cambiado
- **Modal de Formulario**: En lugar de mostrar la lista de nombres de sedes, ahora muestra un mensaje destacado:
  - "Il preventivo sarà inviato a X aziende nella zona"
  - El número se muestra en color amarillo (#fbbf24) con animación pulse
  - Diseño más limpio y enfocado en la acción

### Mejoras Visuales
- Gradiente de fondo en el mensaje de empresas
- Animación pulse en el número de empresas
- Icono de papel volando (📧) para indicar envío
- Mensaje de éxito actualizado: "Il tuo preventivo sarà inviato a X aziende"

### Datos Enviados al Webhook
El webhook sigue recibiendo la información completa:
- `Sedi Interessate`: Nombres de todas las sedes (para uso interno)
- `Numero Sedi`: Cantidad de empresas
- Todos los demás campos del formulario

## [1.0.0] - 2025-11-06

### Agregado
- Clustering automático de marcadores
- Modal de formulario de contacto
- Detección automática de región y ciudad
- Integración con webhook de Nimboxtalk
- 23 ubicaciones en 10 ciudades italianas
- Filtros por categoría de servicio
- Búsqueda de ubicaciones
- Controles de mapa (zoom, ubicación, pantalla completa)

### Características Principales
- Leaflet.js para el mapa interactivo
- Leaflet.markercluster para agrupación de puntos
- Tema oscuro moderno
- Diseño responsive
- Validación de formularios
- Envío asíncrono al webhook
