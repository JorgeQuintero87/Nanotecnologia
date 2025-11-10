/**
 * Sistema de Automatización para Google Sheets
 * Genera documentos Word y envía correos con confirmación automática
 *
 * ID del Google Sheet: 16qH9foFCoBr-kWRG_heJuAfCL_uQT9uZ0ZyCYyTX2So
 */

// ============================================
// CONFIGURACIÓN PRINCIPAL
// ============================================

const CONFIG = {
  SHEET_ID: '16qH9foFCoBr-kWRG_heJuAfCL_uQT9uZ0ZyCYyTX2So',
  SHEET_NAME: 'Hoja 1', // Cambiar según el nombre de tu hoja
  TEMPLATE_DOC_ID: '', // ID del documento plantilla de Google Docs

  // Columnas del sheet (índices empiezan en 1)
  COLUMNS: {
    NOMBRE: 1,
    PROYECTO: 2,
    CORREO: 3,
    CONFIRMACION: 4,
    ID_DOCUMENTO: 5, // Columna para guardar el ID del documento generado
    FECHA_ENVIO: 6,   // Columna para guardar la fecha de envío
    FECHA_CONFIRMACION: 7 // Columna para guardar la fecha de confirmación
  }
};

// ============================================
// FUNCIÓN PRINCIPAL - TRIGGER ON EDIT
// ============================================

/**
 * Se ejecuta automáticamente cuando se edita el sheet
 * Detecta nuevas filas con datos completos y sin confirmación
 */
function onEdit(e) {
  try {
    const sheet = e.source.getActiveSheet();

    // Verificar que es la hoja correcta
    if (sheet.getName() !== CONFIG.SHEET_NAME) return;

    const range = e.range;
    const row = range.getRow();

    // Ignorar la fila de encabezados
    if (row === 1) return;

    // Obtener datos de la fila editada
    const rowData = sheet.getRange(row, 1, 1, 7).getValues()[0];

    const nombre = rowData[CONFIG.COLUMNS.NOMBRE - 1];
    const proyecto = rowData[CONFIG.COLUMNS.PROYECTO - 1];
    const correo = rowData[CONFIG.COLUMNS.CORREO - 1];
    const confirmacion = rowData[CONFIG.COLUMNS.CONFIRMACION - 1];
    const idDocumento = rowData[CONFIG.COLUMNS.ID_DOCUMENTO - 1];

    // Verificar si ya se procesó esta fila
    if (idDocumento) return;

    // Verificar que los campos requeridos estén completos
    if (nombre && proyecto && correo && !confirmacion) {
      // Procesar la fila
      procesarNuevaFila(row, nombre, proyecto, correo);
    }
  } catch (error) {
    Logger.log('Error en onEdit: ' + error.toString());
    // Enviar notificación de error al administrador
    MailApp.sendEmail(
      Session.getActiveUser().getEmail(),
      'Error en automatización de Google Sheets',
      'Error: ' + error.toString()
    );
  }
}

// ============================================
// FUNCIÓN PARA PROCESAR NUEVA FILA
// ============================================

/**
 * Procesa una nueva fila: genera documento y envía correo
 */
function procesarNuevaFila(row, nombre, proyecto, correo) {
  try {
    Logger.log(`Procesando fila ${row}: ${nombre}, ${proyecto}, ${correo}`);

    // 1. Generar documento Word
    const documentoId = generarDocumento(nombre, proyecto);

    // 2. Convertir a PDF para adjuntar al correo
    const pdfBlob = convertirDocumentoAPDF(documentoId);

    // 3. Generar URL de confirmación
    const confirmacionUrl = generarURLConfirmacion(row);

    // 4. Enviar correo con el documento y link de confirmación
    enviarCorreo(correo, nombre, proyecto, pdfBlob, confirmacionUrl);

    // 5. Actualizar el sheet con el ID del documento y fecha de envío
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
    const fechaEnvio = new Date();

    sheet.getRange(row, CONFIG.COLUMNS.ID_DOCUMENTO).setValue(documentoId);
    sheet.getRange(row, CONFIG.COLUMNS.FECHA_ENVIO).setValue(fechaEnvio);

    Logger.log(`Fila ${row} procesada exitosamente`);

  } catch (error) {
    Logger.log('Error en procesarNuevaFila: ' + error.toString());
    throw error;
  }
}

// ============================================
// GENERAR DOCUMENTO WORD (GOOGLE DOCS)
// ============================================

/**
 * Genera un nuevo documento de Google Docs basado en plantilla
 * o crea uno nuevo con la información proporcionada
 */
function generarDocumento(nombre, proyecto) {
  try {
    let doc;

    // Si hay una plantilla configurada, copiarla
    if (CONFIG.TEMPLATE_DOC_ID) {
      const template = DriveApp.getFileById(CONFIG.TEMPLATE_DOC_ID);
      const copiedFile = template.makeCopy(`Documento - ${proyecto} - ${nombre}`);
      doc = DocumentApp.openById(copiedFile.getId());

      // Reemplazar marcadores de posición en la plantilla
      const body = doc.getBody();
      body.replaceText('{{NOMBRE}}', nombre);
      body.replaceText('{{PROYECTO}}', proyecto);
      body.replaceText('{{FECHA}}', new Date().toLocaleDateString('es-ES'));

    } else {
      // Crear documento nuevo desde cero
      doc = DocumentApp.create(`Documento - ${proyecto} - ${nombre}`);
      const body = doc.getBody();

      // Agregar contenido al documento
      body.appendParagraph('DOCUMENTO DE PROYECTO').setHeading(DocumentApp.ParagraphHeading.HEADING1);
      body.appendParagraph('');

      body.appendParagraph('Información del Proyecto').setHeading(DocumentApp.ParagraphHeading.HEADING2);
      body.appendParagraph(`Nombre: ${nombre}`);
      body.appendParagraph(`Proyecto: ${proyecto}`);
      body.appendParagraph(`Fecha de generación: ${new Date().toLocaleDateString('es-ES')}`);
      body.appendParagraph('');

      body.appendParagraph('Descripción').setHeading(DocumentApp.ParagraphHeading.HEADING2);
      body.appendParagraph('Este documento ha sido generado automáticamente para el proyecto especificado.');
      body.appendParagraph('');

      body.appendParagraph('Instrucciones').setHeading(DocumentApp.ParagraphHeading.HEADING2);
      body.appendParagraph('Por favor, revise la información y confirme la recepción utilizando el enlace proporcionado en el correo electrónico.');
    }

    doc.saveAndClose();

    Logger.log(`Documento creado con ID: ${doc.getId()}`);
    return doc.getId();

  } catch (error) {
    Logger.log('Error en generarDocumento: ' + error.toString());
    throw error;
  }
}

// ============================================
// CONVERTIR DOCUMENTO A PDF
// ============================================

/**
 * Convierte un documento de Google Docs a PDF
 */
function convertirDocumentoAPDF(documentoId) {
  try {
    const doc = DriveApp.getFileById(documentoId);
    const pdfBlob = doc.getAs('application/pdf');
    pdfBlob.setName(doc.getName() + '.pdf');

    return pdfBlob;

  } catch (error) {
    Logger.log('Error en convertirDocumentoAPDF: ' + error.toString());
    throw error;
  }
}

// ============================================
// GENERAR URL DE CONFIRMACIÓN
// ============================================

/**
 * Genera una URL única para confirmar la recepción
 * La URL apunta a una webapp que actualizará el sheet
 */
function generarURLConfirmacion(row) {
  try {
    // Obtener la URL de la webapp desplegada
    const webAppUrl = ScriptApp.getService().getUrl();

    // Generar token único para esta fila
    const token = generarToken(row);

    // Construir URL con parámetros
    const confirmacionUrl = `${webAppUrl}?action=confirmar&row=${row}&token=${token}`;

    return confirmacionUrl;

  } catch (error) {
    Logger.log('Error en generarURLConfirmacion: ' + error.toString());
    throw error;
  }
}

/**
 * Genera un token único para verificar la confirmación
 */
function generarToken(row) {
  const baseString = `${CONFIG.SHEET_ID}-${row}-${Date.now()}`;
  return Utilities.base64Encode(Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    baseString
  )).substring(0, 20);
}

/**
 * Guarda el token en las propiedades del script
 */
function guardarToken(row, token) {
  const props = PropertiesService.getScriptProperties();
  props.setProperty(`token_row_${row}`, token);
  // El token expira en 30 días
  props.setProperty(`token_row_${row}_expiry`, Date.now() + (30 * 24 * 60 * 60 * 1000));
}

/**
 * Verifica si el token es válido
 */
function verificarToken(row, token) {
  const props = PropertiesService.getScriptProperties();
  const storedToken = props.getProperty(`token_row_${row}`);
  const expiry = props.getProperty(`token_row_${row}_expiry`);

  if (!storedToken || !expiry) return false;
  if (Date.now() > parseInt(expiry)) return false;
  if (storedToken !== token) return false;

  return true;
}

// ============================================
// ENVIAR CORREO ELECTRÓNICO
// ============================================

/**
 * Envía correo electrónico con el documento adjunto y link de confirmación
 */
function enviarCorreo(correo, nombre, proyecto, pdfBlob, confirmacionUrl) {
  try {
    const asunto = `Documento del Proyecto: ${proyecto}`;

    const cuerpoHTML = HtmlService.createHtmlOutputFromFile('EmailTemplate')
      .getContent()
      .replace('{{NOMBRE}}', nombre)
      .replace('{{PROYECTO}}', proyecto)
      .replace('{{CONFIRMACION_URL}}', confirmacionUrl);

    const cuerpoTexto = `
Hola ${nombre},

Adjunto encontrarás el documento correspondiente al proyecto: ${proyecto}

Por favor, confirma la recepción de este documento haciendo clic en el siguiente enlace:
${confirmacionUrl}

Gracias por tu colaboración.

---
Este es un correo automático. Por favor no respondas a este mensaje.
    `;

    MailApp.sendEmail({
      to: correo,
      subject: asunto,
      body: cuerpoTexto,
      htmlBody: cuerpoHTML,
      attachments: [pdfBlob],
      name: 'Sistema de Automatización - Nanotecnología'
    });

    Logger.log(`Correo enviado a: ${correo}`);

  } catch (error) {
    Logger.log('Error en enviarCorreo: ' + error.toString());
    throw error;
  }
}

// ============================================
// WEB APP - ENDPOINT PARA CONFIRMACIÓN
// ============================================

/**
 * Función GET de la webapp
 * Maneja las confirmaciones de los destinatarios
 */
function doGet(e) {
  try {
    const action = e.parameter.action;

    if (action === 'confirmar') {
      const row = parseInt(e.parameter.row);
      const token = e.parameter.token;

      // Verificar token
      if (!verificarToken(row, token)) {
        return HtmlService.createHtmlOutput(`
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                .error { color: #d32f2f; }
              </style>
            </head>
            <body>
              <h1 class="error">Enlace Inválido o Expirado</h1>
              <p>Este enlace de confirmación no es válido o ha expirado.</p>
            </body>
          </html>
        `);
      }

      // Actualizar el sheet
      const confirmado = actualizarConfirmacion(row);

      if (confirmado) {
        return HtmlService.createHtmlOutput(`
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                .success { color: #388e3c; }
              </style>
            </head>
            <body>
              <h1 class="success">¡Confirmación Exitosa!</h1>
              <p>Gracias por confirmar la recepción del documento.</p>
              <p>Tu confirmación ha sido registrada correctamente.</p>
            </body>
          </html>
        `);
      } else {
        return HtmlService.createHtmlOutput(`
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
                .warning { color: #f57c00; }
              </style>
            </head>
            <body>
              <h1 class="warning">Ya Confirmado</h1>
              <p>Este documento ya fue confirmado anteriormente.</p>
            </body>
          </html>
        `);
      }
    }

    // Página por defecto
    return HtmlService.createHtmlOutput(`
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
          </style>
        </head>
        <body>
          <h1>Sistema de Automatización</h1>
          <p>Nanotecnología - Gestión de Documentos</p>
        </body>
      </html>
    `);

  } catch (error) {
    Logger.log('Error en doGet: ' + error.toString());
    return HtmlService.createHtmlOutput(`
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            .error { color: #d32f2f; }
          </style>
        </head>
        <body>
          <h1 class="error">Error</h1>
          <p>Ha ocurrido un error al procesar tu solicitud.</p>
        </body>
      </html>
    `);
  }
}

// ============================================
// ACTUALIZAR CONFIRMACIÓN EN EL SHEET
// ============================================

/**
 * Actualiza el estado de confirmación en el Google Sheet
 */
function actualizarConfirmacion(row) {
  try {
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);

    // Verificar si ya está confirmado
    const confirmacionActual = sheet.getRange(row, CONFIG.COLUMNS.CONFIRMACION).getValue();

    if (confirmacionActual === 'SÍ' || confirmacionActual === 'SI' || confirmacionActual === 'CONFIRMADO') {
      Logger.log(`Fila ${row} ya estaba confirmada`);
      return false;
    }

    // Actualizar confirmación y fecha
    sheet.getRange(row, CONFIG.COLUMNS.CONFIRMACION).setValue('CONFIRMADO');
    sheet.getRange(row, CONFIG.COLUMNS.FECHA_CONFIRMACION).setValue(new Date());

    Logger.log(`Fila ${row} confirmada exitosamente`);

    // Opcional: Enviar notificación al administrador
    notificarConfirmacion(row);

    return true;

  } catch (error) {
    Logger.log('Error en actualizarConfirmacion: ' + error.toString());
    throw error;
  }
}

/**
 * Envía notificación al administrador cuando se confirma un documento
 */
function notificarConfirmacion(row) {
  try {
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
    const rowData = sheet.getRange(row, 1, 1, 7).getValues()[0];

    const nombre = rowData[CONFIG.COLUMNS.NOMBRE - 1];
    const proyecto = rowData[CONFIG.COLUMNS.PROYECTO - 1];
    const correo = rowData[CONFIG.COLUMNS.CORREO - 1];

    const adminEmail = Session.getActiveUser().getEmail();

    MailApp.sendEmail({
      to: adminEmail,
      subject: `Confirmación Recibida - ${proyecto}`,
      body: `
El documento del proyecto "${proyecto}" ha sido confirmado por ${nombre} (${correo}).

Fecha de confirmación: ${new Date().toLocaleString('es-ES')}

---
Sistema de Automatización - Nanotecnología
      `
    });

  } catch (error) {
    Logger.log('Error en notificarConfirmacion: ' + error.toString());
  }
}

// ============================================
// FUNCIONES DE CONFIGURACIÓN E INSTALACIÓN
// ============================================

/**
 * Función para configurar el script por primera vez
 * Ejecutar manualmente desde el editor de Apps Script
 */
function configurarScript() {
  try {
    Logger.log('Iniciando configuración...');

    // Verificar acceso al sheet
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    Logger.log(`✓ Acceso al sheet: ${sheet.getName()}`);

    // Verificar columnas
    const headers = sheet.getSheetByName(CONFIG.SHEET_NAME).getRange(1, 1, 1, 7).getValues()[0];
    Logger.log(`✓ Encabezados: ${headers.join(', ')}`);

    // Configurar trigger onEdit si no existe
    const triggers = ScriptApp.getProjectTriggers();
    let onEditExists = false;

    for (let i = 0; i < triggers.length; i++) {
      if (triggers[i].getHandlerFunction() === 'onEdit') {
        onEditExists = true;
        break;
      }
    }

    if (!onEditExists) {
      ScriptApp.newTrigger('onEdit')
        .forSpreadsheet(CONFIG.SHEET_ID)
        .onEdit()
        .create();
      Logger.log('✓ Trigger onEdit creado');
    } else {
      Logger.log('✓ Trigger onEdit ya existe');
    }

    Logger.log('Configuración completada exitosamente');
    Logger.log('Por favor, despliega el script como Web App siguiendo las instrucciones del README');

  } catch (error) {
    Logger.log('✗ Error en configuración: ' + error.toString());
    throw error;
  }
}

/**
 * Función de prueba para verificar el sistema
 */
function probarSistema() {
  try {
    Logger.log('Iniciando prueba del sistema...');

    // Probar acceso al sheet
    const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
    Logger.log('✓ Acceso al sheet OK');

    // Probar generación de documento
    const docId = generarDocumento('Usuario de Prueba', 'Proyecto de Prueba');
    Logger.log(`✓ Documento generado: ${docId}`);

    // Probar conversión a PDF
    const pdf = convertirDocumentoAPDF(docId);
    Logger.log(`✓ PDF generado: ${pdf.getName()}`);

    // Probar generación de URL
    const url = generarURLConfirmacion(999);
    Logger.log(`✓ URL de confirmación: ${url}`);

    // Limpiar documento de prueba
    DriveApp.getFileById(docId).setTrashed(true);
    Logger.log('✓ Documento de prueba eliminado');

    Logger.log('Sistema funcionando correctamente');

  } catch (error) {
    Logger.log('✗ Error en prueba: ' + error.toString());
    throw error;
  }
}
