# Branding Grurent - Mapa Interactivo

## 🎨 Colores Aplicados

### Color Principal - Naranja Grurent
- **#FFA726** - Color principal (naranja medio)
- **#FF9800** - Naranja estándar
- **#FB8C00** - Naranja oscuro
- **#F57C00** - Naranja más oscuro
- **#FF6F00** - Naranja intenso

### Aplicación de Colores

#### Header/Sidebar
- Borde inferior: `#FFA726` (3px)
- Título: `#FFA726`
- Fondo: Gradiente oscuro con acento naranja

#### Logo
- URL: `https://grurent.it/wp-content/uploads/2024/08/GRURENT-Logosito.png`
- Tamaño: 180px de ancho
- Posición: Centrado en el header

#### Búsqueda
- Resultados destacados: `#FFA726`
- Iconos: Naranja Grurent

#### Categorías
- Títulos: `#FFA726`
- Colores de servicios: Paleta naranja completa

#### Clusters
- Fondo exterior: `rgba(255, 167, 38, 0.6)`
- Fondo interior: `rgba(255, 167, 38, 0.95)`
- Texto: Blanco
- Sombra: `rgba(255, 167, 38, 0.4)`

#### Modal
- Título: `#FFA726`
- Borde de información: `#FFA726`
- Contador animado: `#FFA726`
- Focus en inputs: `#FFA726` con sombra

#### Botones
- Fondo: Gradiente `#FFA726` → `#FF9800`
- Hover: Gradiente `#FF9800` → `#F57C00`
- Texto: Blanco
- Sombra: `rgba(255, 167, 38, 0.3)`

#### Popups
- Títulos: `#FFA726`
- Botón "Richiedi Preventivo": Gradiente naranja
- Servicios destacados: `#FFA726`

## 🎯 Marcadores por Categoría

Todos los marcadores usan tonos de naranja:

| Servicio | Color |
|----------|-------|
| Autogrù | #FFA726 |
| Piattaforme aeree | #FF9800 |
| Sollevatori telescopici | #FB8C00 |
| Escavatori | #F57C00 |
| Pale | #EF6C00 |
| Terne/Articolati | #E65100 |
| Ponteggi | #FFB74D |
| Prefabbricati | #FFCC80 |
| Gruppi elettrogeni | #FFE0B2 |
| Carrelli elevatori | #FF6F00 |
| Più macchinari | #FF8F00 |

## 📐 Elementos de Marca

### Logo
- Ubicación: Header superior del sidebar
- Formato: PNG con fondo transparente
- Dimensiones: 180px × auto
- Margen inferior: 15px

### Tipografía
- Fuente principal: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto)
- Peso del título: 600
- Color del título: `#FFA726`

### Espaciado
- Padding del header: 20px
- Borde inferior: 3px solid `#FFA726`

## 🎨 Gradientes Utilizados

### Botón Principal
```css
background: linear-gradient(135deg, #FFA726 0%, #FF9800 100%);
```

### Botón Hover
```css
background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%);
```

### Header
```css
background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
```

### Información de Ubicaciones
```css
background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
border-left: 4px solid #FFA726;
```

## ✨ Efectos Visuales

### Sombras
- Botones: `0 4px 15px rgba(255, 167, 38, 0.3)`
- Botones hover: `0 6px 20px rgba(255, 167, 38, 0.5)`
- Clusters: `0 2px 8px rgba(255, 167, 38, 0.4)`
- Información: `0 4px 15px rgba(255, 167, 38, 0.2)`

### Animaciones
- Contador: Pulse (scale 1 → 1.1 → 1)
- Botón X: Rotación 90° en hover
- Botones: translateY(-2px) en hover

### Focus States
```css
border-color: #FFA726;
box-shadow: 0 0 0 3px rgba(255, 167, 38, 0.1);
```

## 🔄 Consistencia de Marca

Todos los elementos interactivos usan:
- Color primario: `#FFA726`
- Color hover: `#FF9800` o más oscuro
- Transiciones suaves (0.3s)
- Sombras con el color naranja

## 📱 Responsive

El logo y los colores se mantienen consistentes en todas las resoluciones:
- Desktop: Logo 180px
- Mobile: Logo proporcional al ancho del sidebar

## 🎯 Accesibilidad

- Contraste suficiente entre naranja y fondo oscuro
- Texto blanco sobre botones naranjas
- Sombras para mejorar la legibilidad
- Estados de hover claramente visibles
