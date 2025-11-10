# 📊 Diagrama de Flujo del Sistema

## Flujo Completo del Proceso

```
┌─────────────────────────────────────────────────────────────────────┐
│                        INICIO DEL PROCESO                            │
│                                                                      │
│  Usuario llena datos en Google Sheets:                              │
│  ┌──────────┬──────────┬─────────────┬──────────────┐              │
│  │  Nombre  │ Proyecto │   Correo    │ Confirmación │              │
│  ├──────────┼──────────┼─────────────┼──────────────┤              │
│  │ Juan P.  │ NANO-001 │ juan@e.com  │              │              │
│  └──────────┴──────────┴─────────────┴──────────────┘              │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      TRIGGER AUTOMÁTICO                              │
│                                                                      │
│  ⚡ Se detecta edición en el Sheet                                  │
│  ✓ Verifica que los campos estén completos                          │
│  ✓ Confirma que no se haya procesado antes                          │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  GENERACIÓN DE DOCUMENTO                             │
│                                                                      │
│  📄 Crea documento de Google Docs                                   │
│  ├─ Opción A: Usa plantilla predefinida                             │
│  │   └─ Reemplaza {{NOMBRE}}, {{PROYECTO}}, {{FECHA}}              │
│  └─ Opción B: Genera documento desde cero                           │
│                                                                      │
│  Resultado: Documento generado con ID único                         │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     CONVERSIÓN A PDF                                 │
│                                                                      │
│  📑 Convierte Google Docs → PDF                                     │
│  ✓ Optimizado para email                                            │
│  ✓ Conserva formato original                                        │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│              GENERACIÓN DE TOKEN DE CONFIRMACIÓN                     │
│                                                                      │
│  🔐 Genera token único y seguro                                     │
│  ├─ Token: SHA-256 hash                                             │
│  ├─ Almacena en propiedades del script                              │
│  └─ Establece expiración (30 días)                                  │
│                                                                      │
│  🔗 Crea URL de confirmación:                                       │
│  https://script.google.com/...?action=confirmar&row=2&token=abc123  │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      ENVÍO DE CORREO                                 │
│                                                                      │
│  📧 Envía email con:                                                │
│  ├─ Asunto: "Documento del Proyecto: NANO-001"                      │
│  ├─ Cuerpo: HTML profesional personalizado                          │
│  ├─ Adjunto: Documento en formato PDF                               │
│  └─ Botón: "Confirmar Recepción" con enlace único                   │
│                                                                      │
│  Destinatario: juan@e.com                                            │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│               ACTUALIZACIÓN DEL SHEET (Envío)                        │
│                                                                      │
│  ┌──────┬─────────┬────────┬──────┬────────┬───────────┬────────┐  │
│  │ Nom. │ Proyecto│ Correo │ Conf.│ Doc ID │ F. Envío  │ F.Conf.│  │
│  ├──────┼─────────┼────────┼──────┼────────┼───────────┼────────┤  │
│  │Juan P│ NANO-001│juan@...│      │1xYz... │10/11/2025 │        │  │
│  └──────┴─────────┴────────┴──────┴────────┴───────────┴────────┘  │
│                                                                      │
│  ✓ Columna E: ID del documento generado                             │
│  ✓ Columna F: Fecha y hora de envío                                 │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              │ [ESPERA...]
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  DESTINATARIO RECIBE CORREO                          │
│                                                                      │
│  📬 Juan Pérez abre su correo                                       │
│  👀 Lee la información del proyecto                                 │
│  📎 Descarga el documento PDF adjunto                               │
│  🖱️  Hace click en "Confirmar Recepción"                            │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  WEB APP - VERIFICACIÓN                              │
│                                                                      │
│  🌐 Se abre la página de confirmación                               │
│  🔍 El sistema verifica:                                            │
│     ├─ ✓ Token válido                                               │
│     ├─ ✓ Token no expirado                                          │
│     ├─ ✓ Token corresponde a la fila correcta                       │
│     └─ ✓ No confirmado previamente                                  │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│            ACTUALIZACIÓN DEL SHEET (Confirmación)                    │
│                                                                      │
│  ┌──────┬─────────┬────────┬───────────┬────────┬────────┬────────┐│
│  │ Nom. │ Proyecto│ Correo │  Conf.    │ Doc ID │F.Envío │F.Conf. ││
│  ├──────┼─────────┼────────┼───────────┼────────┼────────┼────────┤│
│  │Juan P│ NANO-001│juan@...│CONFIRMADO │1xYz... │10/11...│10/11...││
│  └──────┴─────────┴────────┴───────────┴────────┴────────┴────────┘│
│                                                                      │
│  ✓ Columna D: "CONFIRMADO"                                          │
│  ✓ Columna G: Fecha y hora de confirmación                          │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│              NOTIFICACIÓN AL ADMINISTRADOR                           │
│                                                                      │
│  📧 Email al administrador:                                         │
│                                                                      │
│  Asunto: Confirmación Recibida - NANO-001                           │
│  Mensaje: El documento del proyecto "NANO-001"                      │
│           ha sido confirmado por Juan Pérez                          │
│           (juan@e.com)                                               │
│           Fecha: 10/11/2025 15:30                                    │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  PÁGINA DE CONFIRMACIÓN                              │
│                                                                      │
│  ┌────────────────────────────────────────────────┐                 │
│  │                                                │                 │
│  │         ✅ ¡Confirmación Exitosa!              │                 │
│  │                                                │                 │
│  │   Gracias por confirmar la recepción          │                 │
│  │   del documento.                               │                 │
│  │                                                │                 │
│  │   Tu confirmación ha sido registrada           │                 │
│  │   correctamente en el sistema.                 │                 │
│  │                                                │                 │
│  └────────────────────────────────────────────────┘                 │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                     ┌────────────────┐
                     │  FIN EXITOSO   │
                     └────────────────┘
```

---

## 🔄 Casos Especiales

### Caso 1: Documento Ya Confirmado

```
Usuario hace click en el enlace de nuevo
           │
           ▼
    Sistema verifica
           │
           ▼
    Ya confirmado anteriormente
           │
           ▼
 Muestra mensaje: "Ya Confirmado"
 (No actualiza el sheet)
```

### Caso 2: Token Inválido o Expirado

```
Usuario hace click en enlace antiguo
           │
           ▼
    Sistema verifica token
           │
           ▼
    Token inválido/expirado
           │
           ▼
 Muestra mensaje: "Enlace Inválido"
 (No actualiza el sheet)
```

### Caso 3: Fila Ya Procesada

```
Usuario edita una fila con ID de documento
           │
           ▼
    Trigger detecta edición
           │
           ▼
    Ya tiene ID de documento
           │
           ▼
    No hace nada (evita duplicados)
```

---

## 🎯 Puntos Clave del Sistema

1. **Trigger Automático**: Se ejecuta cada vez que se edita el sheet
2. **Verificación Inteligente**: No procesa filas ya procesadas
3. **Generación de Documentos**: Flexible (con o sin plantilla)
4. **Seguridad**: Tokens únicos con expiración
5. **Actualización Bidireccional**: Sheet → Email → Confirmación → Sheet
6. **Notificaciones**: Tanto al destinatario como al administrador
7. **Sin Intervención Manual**: Todo es automático

---

## 📈 Métricas del Sistema

| Métrica | Cálculo |
|---------|---------|
| Documentos Enviados | Count(Columna E) |
| Confirmaciones Recibidas | Count("CONFIRMADO") |
| Pendientes | Enviados - Confirmados |
| Tasa de Confirmación | (Confirmados / Enviados) × 100% |

---

## ⏱️ Tiempos Estimados

| Proceso | Tiempo |
|---------|--------|
| Detección de edición | < 1 segundo |
| Generación de documento | 2-5 segundos |
| Conversión a PDF | 1-2 segundos |
| Envío de correo | 2-3 segundos |
| **Total (automático)** | **~10 segundos** |
| Confirmación manual | Depende del usuario |

---

## 🔐 Seguridad del Sistema

```
Token Generation
     │
     ├─ Sheet ID
     ├─ Row Number
     ├─ Timestamp
     └─ SHA-256 Hash
           │
           ▼
     Base64 Encoded (20 chars)
           │
           ▼
     Stored in Script Properties
           │
           ├─ token_row_2: "Abc123..."
           └─ token_row_2_expiry: 1234567890
```

---

## 🌟 Ventajas del Sistema

✅ **Completamente Automático**: Cero intervención manual
✅ **Rápido**: Procesamiento en ~10 segundos
✅ **Seguro**: Tokens únicos con expiración
✅ **Escalable**: Maneja múltiples documentos simultáneamente
✅ **Rastreable**: Registro completo de fechas y estados
✅ **Profesional**: Correos y documentos con diseño profesional
✅ **Sin Costo**: Usa servicios gratuitos de Google

---

## 🔧 Mantenimiento Mínimo

El sistema requiere:
- ✅ Cero mantenimiento diario
- ✅ Funciona 24/7 automáticamente
- ✅ Se auto-recupera de errores menores
- ✅ Logs automáticos para debugging
