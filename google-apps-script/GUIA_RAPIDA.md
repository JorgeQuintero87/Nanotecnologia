# 🚀 Guía Rápida de Instalación

## Configuración en 10 minutos

### 1. Preparar Google Sheets (2 min)

Abre: https://docs.google.com/spreadsheets/d/16qH9foFCoBr-kWRG_heJuAfCL_uQT9uZ0ZyCYyTX2So

Crea estas columnas:

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Nombre | Proyecto | Correo | Confirmación | ID Documento | Fecha Envío | Fecha Confirmación |

---

### 2. Crear Apps Script (3 min)

1. En Google Sheets → **Extensiones** → **Apps Script**
2. Pega el código de `Code.gs`
3. Crea archivo HTML → llámalo `EmailTemplate` → pega código de `EmailTemplate.html`
4. **Guarda** (Ctrl/Cmd + S)

---

### 3. Configurar (2 min)

En `Code.gs`, línea 11, cambia:

```javascript
SHEET_NAME: 'Hoja 1', // ⚠️ Pon el nombre real de tu hoja
```

---

### 4. Ejecutar Setup (2 min)

1. Selecciona función: `configurarScript`
2. Click **▶ Ejecutar**
3. Acepta permisos (solo la primera vez)

---

### 5. Desplegar Web App (1 min)

1. **Implementar** → **Nueva implementación**
2. Tipo: **Aplicación web**
3. Acceso: **Cualquier persona**
4. Click **Implementar**

---

## ✅ Listo para Usar

Ahora simplemente:

1. **Escribe** nombre, proyecto y correo en el Sheet
2. **Espera** unos segundos
3. El sistema automáticamente:
   - ✉️ Genera documento
   - 📧 Envía correo
   - ✔️ Espera confirmación
   - 🔄 Actualiza estado

---

## 🧪 Probar

1. Selecciona función: `probarSistema`
2. Click **▶ Ejecutar**
3. Verifica que diga: "Sistema funcionando correctamente"

---

## 💡 Ejemplo de Uso

Escribe en el Sheet:

| Nombre | Proyecto | Correo | Confirmación |
|--------|----------|--------|--------------|
| María López | NANO-001 | maria@email.com | |

El sistema automáticamente:
- Genera un documento PDF
- Envía correo a maria@email.com
- María recibe el correo con un botón de confirmación
- Al hacer click, el Sheet se actualiza con "CONFIRMADO"

---

## ❓ Problemas

- **No funciona**: Verifica el nombre de la hoja en `SHEET_NAME`
- **No llegan correos**: Revisa que el correo sea válido
- **Error de permisos**: Ejecuta `configurarScript` de nuevo

---

## 📖 Más Información

Lee el archivo `README.md` completo para:
- Personalización avanzada
- Uso de plantillas
- Solución de problemas detallada
- Seguridad y mantenimiento

---

**¡Eso es todo! 🎉**
