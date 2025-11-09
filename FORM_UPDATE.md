# Actualización del Formulario - Contatta Sede

## 🎨 Cambios Visuales

### Título del Modal
- **Antes:** "Richiedi Preventivo"
- **Ahora:** "Contatta Sede"

### Mensaje Informativo
- **Antes:** "Il preventivo sarà inviato a X aziende nella zona" (con icono de papel)
- **Ahora:** "Invieremo la tua richiesta a X sedi in quest'area" (con icono de información)
- Color más sutil (#a0aec0)

## 📝 Campos del Formulario

### Nuevos Campos Agregados
1. **Inizio Noleggio** - Fecha de inicio del alquiler
2. **Fine Noleggio** - Fecha de fin del alquiler
3. **Nome Completo** - Nombre completo (antes solo "Nome")
4. **Nome Azienda** - Nombre de la empresa
5. **P.IVA** - Partita IVA

### Campos Eliminados
- ❌ Checkbox de Privacy Policy
- ❌ Select "Noleggiare" (ahora es campo oculto)

### Campos Ocultos (Hidden)
Los siguientes campos se envían automáticamente sin mostrarse al usuario:
- `regione` - Región detectada automáticamente
- `citta` - Ciudad detectada automáticamente
- `servizio` - Valor fijo "generale"

## 📋 Estructura del Formulario

### Fila 1: Fechas de Noleggio
```
[Inizio Noleggio] [Fine Noleggio]
```

### Fila 2: Nombre Completo
```
[Nome Completo]
```

### Fila 3: Datos de la Empresa
```
[Nome Azienda] [P.IVA]
```

### Fila 4: Contacto
```
[Email] [Telefono]
```

### Fila 5: Mensaje
```
[Messaggio]
```

### Botón de Envío
```
[Invia Richiesta]
```

## 🎨 Estilos Aplicados

### Labels
- Color: `#a0aec0` (gris claro)
- Tamaño: 13px
- Peso: 400 (normal)

### Inputs
- Fondo: `#2d3748` (gris oscuro)
- Borde: `#4a5568`
- Color texto: `#ffffff`
- Border radius: 6px
- Padding: 12px 15px

### Inputs de Fecha
- Color scheme: dark
- Icono de calendario invertido para tema oscuro

### Focus State
- Borde: `#FFA726` (naranja Grurent)
- Sombra: `rgba(255, 167, 38, 0.1)`

## 📤 Datos Enviados al Webhook

El formulario envía los siguientes datos:

```json
{
  "Nome": "string",
  "Email": "string",
  "Telefono": "string",
  "Nome Azienda": "string",
  "Partita IVA": "string",
  "Messaggio": "string",
  "Regione": "string (auto)",
  "Citta": "string (auto)",
  "Inizio Noleggio": "date",
  "Fine Noleggio": "date",
  "Noleggiare": "generale",
  "Sedi Interessate": "string (lista)",
  "Numero Sedi": "number",
  "Date": "string",
  "Time": "string",
  "Page URL": "string",
  "User Agent": "string",
  "Remote IP": "N/A",
  "form_id": "grurent_map_contact_form",
  "form_name": "Formulario Mappa Grurent"
}
```

## ✅ Validaciones

### Campos Requeridos
- ✅ Nome Completo
- ✅ Email
- ✅ Telefono

### Campos Opcionales
- Inizio Noleggio
- Fine Noleggio
- Nome Azienda
- P.IVA
- Messaggio

## 🔄 Comportamiento

### Al Abrir el Modal
1. Se muestra el número de sedes en la zona
2. Los campos `regione` y `citta` se rellenan automáticamente (ocultos)
3. El formulario está listo para completar

### Al Enviar
1. Botón cambia a "Invio in corso..."
2. Se envían todos los datos al webhook
3. Mensaje de éxito: "Messaggio inviato con successo! Il tuo preventivo sarà inviato a X aziende"
4. El modal se cierra automáticamente después de 3 segundos

### En Caso de Error
1. Se muestra mensaje de error
2. El botón vuelve a "Invia Richiesta"
3. El usuario puede intentar de nuevo

## 🎯 Mejoras Implementadas

1. **Más información del cliente**: Campos de empresa y P.IVA
2. **Fechas de alquiler**: Para planificación anticipada
3. **Interfaz más limpia**: Sin checkbox de privacy
4. **Campos automáticos ocultos**: Región y ciudad se envían sin molestar al usuario
5. **Mejor UX**: Labels más sutiles, mejor contraste
6. **Tema oscuro completo**: Inputs de fecha con color scheme dark
