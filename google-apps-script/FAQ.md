# ❓ Preguntas Frecuentes (FAQ)

## 📚 Índice

- [General](#general)
- [Instalación](#instalación)
- [Uso](#uso)
- [Personalización](#personalización)
- [Problemas Comunes](#problemas-comunes)
- [Seguridad](#seguridad)
- [Límites y Cuotas](#límites-y-cuotas)

---

## General

### ¿Qué hace este sistema?

El sistema automatiza completamente el proceso de:
1. Generar documentos Word cuando se llena información en Google Sheets
2. Enviar estos documentos por correo electrónico
3. Recibir confirmaciones de los destinatarios
4. Actualizar automáticamente el estado en Google Sheets

### ¿Necesito conocimientos de programación?

No. Solo necesitas:
- Saber copiar y pegar código
- Seguir las instrucciones paso a paso
- Tener acceso a Google Sheets y Gmail

### ¿Tiene costo?

No. El sistema usa servicios gratuitos de Google:
- Google Sheets (gratuito)
- Google Apps Script (gratuito)
- Gmail (gratuito con límites)
- Google Drive (gratuito con límites de almacenamiento)

### ¿Funciona 24/7?

Sí. Una vez configurado, el sistema funciona automáticamente las 24 horas del día, 7 días a la semana.

---

## Instalación

### ¿Cuánto tiempo toma la instalación?

Aproximadamente 10 minutos siguiendo la guía rápida.

### ¿Necesito instalar algo en mi computadora?

No. Todo funciona en la nube de Google. Solo necesitas un navegador web.

### ¿Puedo usar mi cuenta personal de Gmail?

Sí, pero ten en cuenta los límites de envío (100 correos por día para cuentas gratuitas).

### ¿Qué permisos necesita el script?

El script necesita permisos para:
- Leer y escribir en Google Sheets
- Crear y modificar documentos en Google Drive
- Enviar correos electrónicos vía Gmail
- Ejecutarse como Web App

Estos permisos se solicitan la primera vez que ejecutas el script.

### ¿Cómo sé si la instalación fue exitosa?

Ejecuta la función `probarSistema()`. Si ves "Sistema funcionando correctamente" en los logs, está todo bien.

---

## Uso

### ¿Qué pasa si dejo una columna vacía?

El sistema solo procesa filas donde:
- Nombre esté lleno
- Proyecto esté lleno
- Correo esté lleno
- Confirmación esté vacía
- No tenga ID de documento

Si falta algún dato, el sistema espera hasta que esté completo.

### ¿Puedo editar una fila después de procesarla?

Sí, pero el sistema no la procesará de nuevo (detecta que ya tiene ID de documento).

### ¿Cuánto tarda en enviarse el correo?

Típicamente entre 5 y 15 segundos después de completar la información en el Sheet.

### ¿Puedo enviar a múltiples personas a la vez?

Sí. Simplemente llena múltiples filas. El sistema procesará cada una independientemente.

### ¿Qué pasa si el destinatario no confirma?

El documento se envía igual y queda registrado. La columna de confirmación simplemente permanece vacía hasta que el destinatario confirme.

### ¿Los destinatarios pueden confirmar después de días?

Sí. Los enlaces de confirmación son válidos por 30 días.

### ¿Puedo cancelar un envío?

No. Una vez que se envía el correo, no se puede cancelar. Pero puedes borrar la fila del sheet y el destinatario no podrá confirmar (aunque sí recibirá el correo).

---

## Personalización

### ¿Puedo cambiar el diseño del correo?

Sí. Edita el archivo `EmailTemplate.html` y personaliza:
- Colores
- Textos
- Estilos
- Logo (agregando imágenes)

### ¿Puedo usar mi propio documento como plantilla?

Sí. Crea un documento de Google Docs, usa los marcadores `{{NOMBRE}}`, `{{PROYECTO}}`, `{{FECHA}}`, y copia su ID en `CONFIG.TEMPLATE_DOC_ID`.

### ¿Puedo agregar más columnas al sheet?

Sí, pero si quieres que el sistema las use, necesitarás modificar el código para incluirlas.

### ¿Puedo cambiar el asunto del correo?

Sí. En `Code.gs`, función `enviarCorreo`, cambia:
```javascript
const asunto = `Tu asunto personalizado: ${proyecto}`;
```

### ¿Puedo enviar el documento en otro formato?

El sistema envía PDF por defecto. Para enviar el documento original de Google Docs, modifica la función `enviarCorreo` para adjuntar el documento directamente en lugar del PDF.

### ¿Puedo agregar más marcadores de posición?

Sí. En la función `generarDocumento`, agrega más `replaceText`:
```javascript
body.replaceText('{{TU_MARCADOR}}', tuVariable);
```

---

## Problemas Comunes

### El sistema no envía correos

**Posibles causas:**
1. El correo en la columna C no es válido
2. Alcanzaste el límite de Gmail (100 correos/día)
3. El script no tiene permisos de Gmail
4. Hay un error en el código

**Solución:**
- Verifica el correo
- Revisa los registros (Ver → Registros)
- Ejecuta `configurarScript()` de nuevo
- Ejecuta `probarSistema()` para diagnosticar

### No se genera el documento

**Posibles causas:**
1. El ID de la plantilla es incorrecto
2. No tienes permisos sobre la plantilla
3. Error en el código

**Solución:**
- Verifica el `TEMPLATE_DOC_ID`
- Deja `TEMPLATE_DOC_ID` vacío para generar sin plantilla
- Revisa los registros para ver el error específico

### El trigger no funciona

**Posibles causas:**
1. El trigger no está instalado
2. El nombre de la hoja es incorrecto
3. Estás editando otra hoja

**Solución:**
- Ejecuta `configurarScript()` de nuevo
- Verifica `CONFIG.SHEET_NAME`
- Asegúrate de editar la hoja correcta

### Los enlaces de confirmación no funcionan

**Posibles causas:**
1. El script no está desplegado como Web App
2. El acceso de la Web App no está configurado correctamente
3. El token expiró (30 días)

**Solución:**
- Ve a Implementar → Gestionar implementaciones
- Verifica que el acceso sea "Cualquier persona"
- Genera un nuevo enlace procesando la fila de nuevo (borra el ID de documento)

### "Error de permisos" al ejecutar

**Solución:**
1. Haz clic en "Revisar permisos"
2. Selecciona tu cuenta
3. Haz clic en "Avanzado"
4. Haz clic en "Ir a [proyecto] (no seguro)"
5. Acepta todos los permisos

### El sheet no se actualiza después de confirmar

**Posibles causas:**
1. El token no es válido
2. La fila ya estaba confirmada
3. Error en el script de actualización

**Solución:**
- Verifica que el enlace sea el correcto
- Revisa la columna D para ver si ya dice "CONFIRMADO"
- Revisa los registros del script

---

## Seguridad

### ¿Es seguro este sistema?

Sí. El sistema:
- Usa tokens únicos SHA-256 para cada confirmación
- Los tokens expiran después de 30 días
- No expone datos sensibles en URLs
- Solo el dueño del script puede acceder a los datos

### ¿Los destinatarios pueden acceder al Sheet?

No. Los destinatarios solo pueden confirmar la recepción a través del enlace único. No tienen acceso al Google Sheet.

### ¿Alguien podría confirmar sin tener el enlace?

No. Cada confirmación requiere un token único que solo se genera cuando se envía el correo.

### ¿Puedo revocar una confirmación?

Sí. Simplemente borra el contenido de la columna D (Confirmación) y la columna G (Fecha Confirmación).

### ¿Los datos están encriptados?

Los datos están protegidos por la seguridad de Google. Las comunicaciones usan HTTPS (encriptado).

---

## Límites y Cuotas

### ¿Cuántos correos puedo enviar?

**Cuenta gratuita de Gmail:** 100 correos por día
**Google Workspace:** 1,500 correos por día

### ¿Cuántos documentos puedo crear?

No hay límite específico, pero estás sujeto al espacio de almacenamiento de tu Google Drive.

### ¿Qué pasa si supero el límite de correos?

Gmail bloqueará temporalmente el envío de correos (típicamente por 24 horas). El script registrará un error en los logs.

### ¿Cuánto espacio ocupan los documentos?

Cada documento de Google Docs ocupa muy poco espacio (típicamente < 1 KB). Los PDFs pueden ser más grandes dependiendo del contenido.

### ¿Puedo procesar miles de filas?

Sí, pero considera:
- El límite de correos por día
- El tiempo de procesamiento (cada fila toma ~10 segundos)
- El almacenamiento en Drive

---

## Avanzado

### ¿Puedo integrar esto con otros sistemas?

Sí. Puedes:
- Usar la API de Google Sheets para leer/escribir datos
- Llamar a la Web App desde otros servicios
- Modificar el código para integrarse con APIs externas

### ¿Puedo usar múltiples plantillas?

Sí. Modifica el código para seleccionar diferentes plantillas según criterios (ej: tipo de proyecto).

### ¿Puedo enviar a múltiples destinatarios por fila?

Sí. Modifica la función `enviarCorreo` para aceptar múltiples correos separados por coma.

### ¿Puedo agregar adjuntos adicionales?

Sí. Modifica `enviarCorreo` para incluir más adjuntos:
```javascript
attachments: [pdfBlob, otroArchivo]
```

### ¿Puedo cambiar el tiempo de expiración del token?

Sí. En la función `guardarToken`, cambia:
```javascript
Date.now() + (30 * 24 * 60 * 60 * 1000) // 30 días
```

### ¿Puedo enviar recordatorios automáticos?

Sí. Necesitarías crear un trigger adicional que se ejecute diariamente y verifique filas pendientes de confirmación.

### ¿Puedo usar esto para otros idiomas?

Sí. Todo el texto es personalizable. Cambia los mensajes en:
- `Code.gs` (funciones de correo y confirmación)
- `EmailTemplate.html` (plantilla de correo)

---

## Soporte

### ¿Dónde puedo ver los logs?

En el editor de Apps Script: **Ver** → **Registros** o **Ver** → **Ejecuciones**

### ¿Cómo reporto un bug?

1. Copia los logs del error
2. Describe qué estabas haciendo
3. Contacta al administrador del sistema

### ¿Puedo contribuir mejoras?

Sí. Si tienes mejoras o nuevas funcionalidades, documéntalas y compártelas con el equipo.

### ¿Hay una comunidad de usuarios?

Este es un sistema interno. Consulta con tu departamento de IT o con el administrador del proyecto.

---

## Casos de Uso

### ¿Para qué más puedo usar este sistema?

- Certificados automáticos
- Contratos para firmar
- Reportes periódicos
- Notificaciones de eventos
- Confirmaciones de asistencia
- Envío de facturas
- Distribución de documentación

### ¿Puedo usarlo para eventos?

Sí. Perfecto para:
- Invitaciones con confirmación
- Credenciales de acceso
- Materiales del evento
- Certificados de participación

### ¿Funciona para educación?

Sí. Ideal para:
- Tareas con confirmación de entrega
- Certificados de curso
- Materiales de estudio
- Comunicación con estudiantes

---

## Tips y Trucos

### Tip 1: Usa fórmulas en el Sheet

Calcula estadísticas automáticamente:
```
=COUNTIF(D:D, "CONFIRMADO") / COUNTA(E:E) * 100
```

### Tip 2: Formato condicional

Resalta filas según estado:
- Verde: Confirmado
- Amarillo: Enviado pero no confirmado
- Blanco: Sin procesar

### Tip 3: Prueba primero

Antes de usar en producción:
1. Crea un sheet de prueba
2. Usa tu propio correo
3. Verifica todo el flujo

### Tip 4: Guarda backups

Exporta el código regularmente por si necesitas restaurar.

### Tip 5: Documenta cambios

Si personalizas el código, documenta tus cambios para futuras referencias.

---

**¿Más preguntas?**

Consulta el README.md completo o contacta al administrador del sistema.
