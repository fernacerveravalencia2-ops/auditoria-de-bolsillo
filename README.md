# Auditoría de bolsillo · ISO 22301:2019

Buscador web que le dice al auditor **en qué numerales de la ISO 22301:2019** (sistemas de gestión
de la continuidad del negocio) puede apoyar su informe de auditoría. Se escribe un proceso o una
palabra clave (*inventario*, *respaldos*, *proveedor*, *nómina*, *simulacro*, *RTO*…) y la app
devuelve los apartados relevantes, ordenados por relevancia, con:

- **Numeral y título** del apartado.
- **Para qué aplica:** resumen propio de qué exige y en qué hallazgos sirve.
- **Evidencia sugerida y preguntas de auditoría** para llevar al trabajo de campo.
- Los **procesos de negocio** con los que se relaciona.

Parcial final (corte 3) · SEP077 Auditoría de Sistemas · 2026.

## Cómo usarla

**En línea:** https://USUARIO.github.io/auditoria-de-bolsillo/ *(se activa con GitHub Pages)*

**En el computador:** descargar el repositorio (*Code → Download ZIP*), descomprimir y abrir
`index.html` en el navegador. No necesita instalación, servidor ni internet.

## Funciones

| Sección | Qué hace |
|---|---|
| **Buscar** | Búsqueda por palabra clave, frase o numeral (`8.4`), con sinónimos (*backup* → respaldo, *hackeo* → ciberataque, *bodega* → inventario), filtros por **proceso** (12 procesos) y por **capítulo**, y resaltado de coincidencias. Cada resultado se puede copiar como cita para el informe. |
| **La norma** | Ficha del marco, ciclo PHVA y el índice completo de los 40 apartados por capítulo. |
| **Glosario** | Términos clave de continuidad: BIA, RTO, RPO, MTPD, MBCO, actividad prioritaria… |
| **Mi informe** | Lista de verificación: se agregan numerales desde el buscador, se califica cada uno (*cumple, parcial, no cumple, no aplica, pendiente*) y se anota el hallazgo. Calcula el porcentaje de cumplimiento y un veredicto, se guarda en el navegador y se puede imprimir a PDF o copiar como texto. |

## Marco normativo

**ISO 22301:2019 — Seguridad y resiliencia — Sistemas de gestión de la continuidad del negocio —
Requisitos.** Se cubren el numeral 3 (términos) y los capítulos 4 a 10: contexto, liderazgo,
planificación, apoyo, operación (BIA, evaluación de riesgos, estrategias, planes, ejercicios),
evaluación del desempeño y mejora.

> **Aviso.** Los textos son **resúmenes propios elaborados con ayuda de inteligencia artificial** y
> revisados a mano. No reproducen el texto de la norma, que está protegido por derechos de autor.
> Para citar requisitos literales hay que consultar la versión oficial (ISO o su adopción nacional).

### Cómo se usó la IA

1. Se tomó la estructura de capítulos y numerales de la ISO 22301:2019.
2. Para cada numeral se pidió a un asistente de IA un resumen en español con este formato:
   *«Explica en 2 o 3 frases, con tus propias palabras y sin copiar la norma, qué exige el numeral X
   de la ISO 22301:2019 y en qué hallazgos de auditoría lo usaría un auditor junior. Añade 2-3
   evidencias que pediría, 1-3 preguntas de entrevista, los procesos de negocio relacionados y
   palabras clave de búsqueda.»*
3. Se revisaron los resúmenes, se ajustaron las palabras clave y los sinónimos y se probó el
   buscador con casos reales (inventarios, nómina, pagos, respaldos, proveedores).

## Estructura

```
index.html        la app (una sola página)
css/estilos.css   diseño
js/app.js         búsqueda, filtros, informe (JavaScript puro, sin librerías)
datos/marco.js    contenido del marco: numerales, resúmenes, procesos, sinónimos y glosario
```

Todo el contenido vive en `datos/marco.js` (formato JSON asignado a `window.MARCO`, para que funcione
también al abrir el archivo directamente). Cambiar de marco normativo es reemplazar ese archivo por
otro con la misma estructura.

## Publicar en GitHub Pages

*Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.* En uno o dos
minutos queda en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.
