# Sistema de Automatización para Google Sheets
## Generación y Envío Automático de Documentos con Confirmación

Este sistema automatiza completamente el proceso de:
1. ✅ Detectar nuevas entradas en Google Sheets
2. 📄 Generar documentos Word (Google Docs) automáticamente
3. 📧 Enviar correos electrónicos con documentos adjuntos
4. ✔️ Recibir confirmaciones de los destinatarios
5. 🔄 Actualizar automáticamente el estado en Google Sheets

---

## 📋 Características

- **Automatización completa**: Sin intervención manual
- **Generación de documentos**: Crea documentos basados en plantillas o desde cero
- **Envío de correos**: Correos HTML profesionales con documentos PDF adjuntos
- **Sistema de confirmación**: Enlaces únicos para confirmar recepción
- **Actualización automática**: El Google Sheet se actualiza cuando confirman
- **Notificaciones**: Alertas al administrador sobre confirmaciones
- **Seguridad**: Tokens únicos con expiración para cada confirmación

---

## 🚀 Configuración Inicial

### Paso 1: Preparar Google Sheets

1. Abre tu Google Sheet: https://docs.google.com/spreadsheets/d/16qH9foFCoBr-kWRG_heJuAfCL_uQT9uZ0ZyCYyTX2So
2. Asegúrate de que tenga las siguientes columnas (en este orden):

| A - Nombre | B - Proyecto | C - Correo | D - Confirmación | E - ID Documento | F - Fecha Envío | G - Fecha Confirmación |
|------------|--------------|------------|------------------|------------------|-----------------|------------------------|
| Juan Pérez | Nano-001 | juan@email.com | | | | |

**Nota**: Las columnas E, F y G se llenarán automáticamente por el sistema.

### Paso 2: Crear el Proyecto de Google Apps Script

1. Abre tu Google Sheet
2. Ve a **Extensiones** → **Apps Script**
3. Elimina el código predeterminado
4. Copia el contenido del archivo `Code.gs` y pégalo en el editor
5. Crea un nuevo archivo HTML:
   - Haz clic en el botón **+** junto a "Archivos"
   - Selecciona **HTML**
   - Nómbralo `EmailTemplate`
   - Copia el contenido del archivo `EmailTemplate.html` y pégalo
6. Guarda el proyecto (Ctrl + S o Cmd + S)

### Paso 3: Configurar el Script

1. En el archivo `Code.gs`, busca la sección de configuración:

```javascript
const CONFIG = {
  SHEET_ID: '16qH9foFCoBr-kWRG_heJuAfCL_uQT9uZ0ZyCYyTX2So',
  SHEET_NAME: 'Hoja 1', // ⚠️ CAMBIAR al nombre real de tu hoja
  TEMPLATE_DOC_ID: '', // Opcional: ID de documento plantilla
  ...
};
```

2. **Importante**: Cambia `SHEET_NAME` al nombre real de tu hoja (ej: "Datos", "Registro", etc.)

3. **(Opcional)** Si quieres usar una plantilla de documento:
   - Crea un documento de Google Docs con tu plantilla
   - Usa marcadores: `{{NOMBRE}}`, `{{PROYECTO}}`, `{{FECHA}}`
   - Copia el ID del documento (está en la URL)
   - Pégalo en `TEMPLATE_DOC_ID`

### Paso 4: Ejecutar Configuración Inicial

1. En el editor de Apps Script, selecciona la función `configurarScript` en el menú desplegable
2. Haz clic en **▶ Ejecutar**
3. La primera vez te pedirá permisos:
   - Haz clic en **Revisar permisos**
   - Selecciona tu cuenta de Google
   - Haz clic en **Avanzado**
   - Haz clic en **Ir a [nombre del proyecto] (no seguro)**
   - Haz clic en **Permitir**
4. Verifica en **Ver** → **Registros** que diga "Configuración completada exitosamente"

### Paso 5: Desplegar como Web App

1. En el editor de Apps Script, haz clic en **Implementar** → **Nueva implementación**
2. Haz clic en el ícono de configuración ⚙️ junto a "Selecciona tipo"
3. Selecciona **Aplicación web**
4. Configura:
   - **Descripción**: "Sistema de Confirmación de Documentos"
   - **Ejecutar como**: "Yo (tu email)"
   - **Quién tiene acceso**: "Cualquier persona"
5. Haz clic en **Implementar**
6. Copia la **URL de la aplicación web** (la necesitarás más adelante)
7. Haz clic en **Listo**

### Paso 6: Probar el Sistema

1. En el editor de Apps Script, selecciona la función `probarSistema`
2. Haz clic en **▶ Ejecutar**
3. Verifica en los registros que todas las pruebas pasen:
   - ✓ Acceso al sheet OK
   - ✓ Documento generado
   - ✓ PDF generado
   - ✓ URL de confirmación
   - ✓ Sistema funcionando correctamente

---

## 📝 Uso del Sistema

### Flujo Automático

1. **Llenar datos en Google Sheets**:
   - Escribe el nombre en la columna A
   - Escribe el proyecto en la columna B
   - Escribe el correo en la columna C
   - Deja la columna D (Confirmación) vacía

2. **El sistema automáticamente**:
   - Detecta la nueva fila cuando termines de editarla
   - Genera un documento de Google Docs
   - Convierte el documento a PDF
   - Envía un correo con el PDF adjunto
   - Incluye un enlace de confirmación único
   - Actualiza las columnas E y F con el ID del documento y fecha de envío

3. **El destinatario**:
   - Recibe el correo con el documento PDF
   - Hace clic en el botón "Confirmar Recepción"
   - Ve una página de confirmación exitosa

4. **El sistema actualiza**:
   - Marca la columna D como "CONFIRMADO"
   - Registra la fecha de confirmación en la columna G
   - Envía una notificación al administrador

### Ejemplo de Uso

```
| Nombre      | Proyecto  | Correo            | Confirmación | ID Documento | Fecha Envío  | Fecha Confirmación |
|-------------|-----------|-------------------|--------------|--------------|--------------|-------------------|
| Ana García  | NANO-2024 | ana@empresa.com   |              |              |              |                   |
```

Después de editar la fila:

```
| Nombre      | Proyecto  | Correo            | Confirmación | ID Documento      | Fecha Envío      | Fecha Confirmación |
|-------------|-----------|-------------------|--------------|-------------------|------------------|-------------------|
| Ana García  | NANO-2024 | ana@empresa.com   |              | 1xYz...AbC123     | 10/11/2025 14:30 |                   |
```

Después de la confirmación:

```
| Nombre      | Proyecto  | Correo            | Confirmación | ID Documento      | Fecha Envío      | Fecha Confirmación |
|-------------|-----------|-------------------|--------------|-------------------|------------------|-------------------|
| Ana García  | NANO-2024 | ana@empresa.com   | CONFIRMADO   | 1xYz...AbC123     | 10/11/2025 14:30 | 10/11/2025 15:45  |
```

---

## 🎨 Personalización

### Personalizar la Plantilla de Correo

Edita el archivo `EmailTemplate.html`:

```html
<div class="header">
    <h1>📄 Tu Título Aquí</h1>
    <p>Tu Subtítulo</p>
</div>
```

### Personalizar el Documento

#### Opción 1: Sin Plantilla (Documento Generado Automáticamente)

Edita la función `generarDocumento` en `Code.gs` alrededor de la línea 155:

```javascript
body.appendParagraph('TU TÍTULO').setHeading(DocumentApp.ParagraphHeading.HEADING1);
body.appendParagraph(`Tu contenido: ${nombre}`);
```

#### Opción 2: Con Plantilla

1. Crea un documento de Google Docs
2. Usa marcadores de posición:
   - `{{NOMBRE}}` - Se reemplazará con el nombre
   - `{{PROYECTO}}` - Se reemplazará con el proyecto
   - `{{FECHA}}` - Se reemplazará con la fecha actual
3. Copia el ID del documento
4. Pégalo en `CONFIG.TEMPLATE_DOC_ID`

### Personalizar Mensajes de Confirmación

Edita la función `doGet` en `Code.gs` alrededor de la línea 420:

```javascript
return HtmlService.createHtmlOutput(`
  <html>
    <body>
      <h1>¡Tu mensaje personalizado!</h1>
    </body>
  </html>
`);
```

---

## 🔧 Solución de Problemas

### El sistema no detecta nuevas filas

1. Verifica que el nombre de la hoja en `CONFIG.SHEET_NAME` sea correcto
2. Asegúrate de que el trigger esté instalado:
   - Ve a **Activadores** (icono del reloj) en Apps Script
   - Debe haber un trigger `onEdit`
3. Ejecuta manualmente `configurarScript` de nuevo

### No se envían correos

1. Verifica que el correo en la columna C sea válido
2. Revisa la cuota de envío de Gmail (100 correos/día para cuentas gratuitas)
3. Verifica los registros en **Ver** → **Registros** para ver errores

### Los enlaces de confirmación no funcionan

1. Asegúrate de haber desplegado el script como Web App
2. Verifica que el acceso sea "Cualquier persona"
3. Ejecuta `generarURLConfirmacion(1)` manualmente para probar

### El documento no se genera correctamente

1. Si usas plantilla, verifica que el ID sea correcto
2. Ejecuta `probarSistema()` para verificar permisos
3. Revisa los registros para ver errores específicos

---

## 🔒 Seguridad

- **Tokens únicos**: Cada enlace de confirmación tiene un token único
- **Expiración**: Los tokens expiran después de 30 días
- **Verificación**: Se verifica la autenticidad antes de actualizar
- **Sin acceso directo**: Los destinatarios no tienen acceso al Sheet

---

## 📊 Monitoreo

### Ver Registros

1. En Apps Script, ve a **Ver** → **Registros**
2. Verás información sobre:
   - Filas procesadas
   - Documentos generados
   - Correos enviados
   - Confirmaciones recibidas

### Ver Ejecuciones

1. En Apps Script, ve a **Ejecuciones** (icono del reloj)
2. Verás el historial de todas las ejecuciones

---

## 📈 Estadísticas y Análisis

Puedes agregar fórmulas en tu Google Sheet para obtener estadísticas:

### Total de Documentos Enviados
```
=COUNTIF(E:E, "<>")
```

### Total de Confirmaciones
```
=COUNTIF(D:D, "CONFIRMADO")
```

### Tasa de Confirmación
```
=COUNTIF(D:D, "CONFIRMADO") / COUNTIF(E:E, "<>") * 100
```

### Pendientes de Confirmación
```
=COUNTIFS(E:E, "<>", D:D, "")
```

---

## 🛠️ Mantenimiento

### Actualizar el Script

1. Edita los archivos en Apps Script
2. Guarda los cambios
3. Si modificaste la Web App, crea una **Nueva implementación**

### Limpiar Registros Antiguos

Los registros se limpian automáticamente después de un tiempo. Para limpiar manualmente:

1. Ve a **Ver** → **Registros**
2. Haz clic en **Borrar registros**

### Backup

Es recomendable hacer copias de seguridad periódicas:
- Copia el código de `Code.gs` a un archivo local
- Copia el código de `EmailTemplate.html` a un archivo local
- Haz una copia del Google Sheet

---

## 📞 Soporte

Si tienes problemas:

1. Revisa la sección **Solución de Problemas** arriba
2. Verifica los **Registros** en Apps Script
3. Ejecuta `probarSistema()` para diagnosticar
4. Contacta al administrador del sistema

---

## 📄 Licencia

Este proyecto es de uso interno para el equipo de Nanotecnología.

---

## 🎯 Mejoras Futuras

Posibles mejoras que se pueden implementar:

- [ ] Dashboard de estadísticas
- [ ] Múltiples plantillas de documentos
- [ ] Recordatorios automáticos para pendientes
- [ ] Integración con otros servicios
- [ ] Firma digital en documentos
- [ ] Historial de versiones de documentos

---

## 📝 Notas Importantes

1. **Permisos**: El script necesita permisos para acceder a Drive, Gmail y Sheets
2. **Cuotas**: Google tiene límites en el envío de correos (100/día para cuentas gratuitas)
3. **Rendimiento**: El script se ejecuta cada vez que se edita el Sheet
4. **Privacidad**: Los datos se mantienen dentro de tu cuenta de Google

---

## 🔄 Changelog

### Versión 1.0 (2025-11-10)
- ✨ Implementación inicial
- 📄 Generación automática de documentos
- 📧 Sistema de envío de correos
- ✔️ Sistema de confirmación con enlaces únicos
- 🔄 Actualización automática del Sheet
- 📊 Notificaciones al administrador

---

**Desarrollado para el proyecto de Nanotecnología**
*Sistema de Automatización v1.0*
