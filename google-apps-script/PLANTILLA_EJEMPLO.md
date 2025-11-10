# Plantilla de Documento de Ejemplo

Este es un ejemplo de cómo crear una plantilla de Google Docs para usar con el sistema.

## Cómo Crear la Plantilla

1. Crea un nuevo documento de Google Docs
2. Copia el contenido de abajo
3. Formatea según tus necesidades
4. Copia el ID del documento (está en la URL)
5. Pega el ID en `CONFIG.TEMPLATE_DOC_ID` en Code.gs

---

## Contenido de la Plantilla

```
=========================================
DOCUMENTO DE PROYECTO - NANOTECNOLOGÍA
=========================================

Información General
-------------------

Nombre del Participante: {{NOMBRE}}
Proyecto Asignado: {{PROYECTO}}
Fecha de Emisión: {{FECHA}}


Descripción del Proyecto
-------------------------

Este documento ha sido generado automáticamente para el proyecto de nanotecnología.

El proyecto {{PROYECTO}} ha sido asignado a {{NOMBRE}} y requiere la revisión y
confirmación de recepción de este documento.


Instrucciones
-------------

1. Revisar cuidadosamente la información del proyecto
2. Leer todos los requisitos y especificaciones
3. Confirmar la recepción mediante el enlace enviado por correo electrónico
4. Contactar al administrador si hay preguntas o dudas


Requisitos del Proyecto
------------------------

- Completar todas las fases establecidas
- Mantener comunicación constante con el equipo
- Entregar reportes según el cronograma establecido
- Cumplir con los estándares de calidad


Contacto
--------

Para cualquier consulta o aclaración, por favor contacta al:

Departamento de Nanotecnología
Email: contacto@nanotecnologia.com
Teléfono: +57 XXX XXX XXXX


---
Documento generado automáticamente
Sistema de Automatización v1.0
```

---

## Marcadores de Posición Disponibles

Usa estos marcadores en tu plantilla:

| Marcador | Se reemplaza con | Ejemplo |
|----------|------------------|---------|
| `{{NOMBRE}}` | Nombre del participante | Juan Pérez |
| `{{PROYECTO}}` | Nombre del proyecto | NANO-2024 |
| `{{FECHA}}` | Fecha actual | 10/11/2025 |

---

## Personalización Avanzada

Puedes agregar más marcadores editando la función `generarDocumento` en Code.gs:

```javascript
// Agregar más reemplazos
body.replaceText('{{CORREO}}', correo);
body.replaceText('{{ID}}', row);
body.replaceText('{{MES}}', new Date().toLocaleString('es-ES', {month: 'long'}));
```

---

## Estilos y Formato

En Google Docs puedes usar:

- **Títulos**: Formato → Estilos de párrafo → Título 1, 2, 3
- **Negrita**: Para resaltar información importante
- **Tablas**: Para organizar datos estructurados
- **Imágenes**: Logo de la empresa o proyecto
- **Colores**: Para diferenciar secciones

---

## Ejemplo Visual

Así se vería el documento final:

```
===========================================
DOCUMENTO DE PROYECTO - NANOTECNOLOGÍA
===========================================

Información General
-------------------

Nombre del Participante: María García
Proyecto Asignado: NANO-2024-Q4
Fecha de Emisión: 10/11/2025

...
```

---

## Tips

1. **Mantén el diseño simple**: Facilita la lectura
2. **Usa encabezados claros**: Organiza la información
3. **Incluye toda la info necesaria**: Evita correos adicionales
4. **Prueba la plantilla**: Genera un documento de prueba primero
5. **Guarda versiones**: Crea copias antes de cambios grandes

---

## Alternativa: Sin Plantilla

Si no quieres usar plantilla, el sistema genera un documento básico automáticamente.
Puedes personalizar este documento editando la función `generarDocumento` en Code.gs.
