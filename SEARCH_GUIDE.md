# Guía de Búsqueda - Mapa Grurent

## 🔍 Funcionalidades del Buscador

### ✅ Búsqueda Mejorada

El buscador ahora funciona completamente con las siguientes características:

**1. Búsqueda por múltiples campos:**
- Nombre de la sede
- Ciudad
- Región
- Dirección

**2. Resultados visuales:**
- Muestra el número de resultados encontrados
- Indica si no hay resultados
- Mensaje con iconos informativos

**3. Botón de limpiar:**
- Aparece automáticamente al escribir
- Limpia la búsqueda y restaura el mapa
- Animación de rotación al hacer hover

**4. Zoom inteligente:**
- 1 resultado → Zoom cercano (nivel 13)
- Múltiples resultados → Ajusta el mapa para mostrar todos

## 🎯 Ejemplos de Búsqueda

### Buscar por Ciudad
```
Milano
```
**Resultado:** Muestra las 4 sedes en Milano

### Buscar por Región
```
Lombardia
```
**Resultado:** Muestra todas las sedes en Lombardia (Milano + Sesto San Giovanni)

### Buscar por Nombre
```
Centro
```
**Resultado:** Muestra todas las sedes con "Centro" en el nombre

### Buscar por Dirección
```
Via Roma
```
**Resultado:** Muestra sedes en Via Roma

## 🎨 Interfaz Visual

### Mensaje de Resultados Encontrados
```
✓ Trovati 4 risultati per "Milano"
```

### Mensaje Sin Resultados
```
⚠ Nessun risultato trovato per "xyz"
```

## ⌨️ Atajos de Teclado

- **Enter** → Ejecuta la búsqueda
- **Esc** → (Próximamente) Limpia la búsqueda

## 🔧 Características Técnicas

### Búsqueda Case-Insensitive
```javascript
// Funciona igual:
"milano" = "Milano" = "MILANO"
```

### Trim Automático
```javascript
// Espacios al inicio/final se eliminan automáticamente
"  Milano  " → "Milano"
```

### Búsqueda Parcial
```javascript
// Encuentra coincidencias parciales:
"Mil" → Encuentra "Milano"
"Gen" → Encuentra "Genova"
```

## 📊 Estadísticas de Búsqueda

Puedes buscar en:
- **23 ubicaciones** totales
- **10 ciudades** diferentes
- **8 regiones** de Italia

## 🎯 Casos de Uso

### Caso 1: Usuario busca una ciudad específica
1. Escribe "Roma" en el buscador
2. Presiona Enter o clic en buscar
3. Ve "Trovati 3 risultati para 'Roma'"
4. El mapa se ajusta para mostrar las 3 sedes de Roma
5. Los clusters se actualizan automáticamente

### Caso 2: Usuario busca una región
1. Escribe "Lombardia"
2. Ve "Trovati 4 risultati"
3. El mapa muestra todas las sedes de Lombardia
4. Puede hacer zoom para ver los detalles

### Caso 3: Usuario quiere limpiar la búsqueda
1. Hace clic en el botón X rojo
2. El mapa vuelve a la vista inicial
3. Se muestran todas las ubicaciones

## 🐛 Solución de Problemas

### El buscador no encuentra resultados
- Verifica la ortografía
- Prueba con términos más generales (ej: "Milan" en vez de "Milano Centro")
- Busca por región en vez de ciudad

### El botón de limpiar no aparece
- Escribe algo en el campo de búsqueda
- Aparecerá automáticamente

### El zoom no funciona correctamente
- El zoom se ajusta automáticamente según el número de resultados
- Para 1 resultado: zoom cercano
- Para múltiples: muestra todos en pantalla

## 🚀 Mejoras Futuras

- [ ] Autocompletado de búsqueda
- [ ] Historial de búsquedas
- [ ] Búsqueda por código postal
- [ ] Filtros combinados con búsqueda
- [ ] Búsqueda por servicios disponibles
