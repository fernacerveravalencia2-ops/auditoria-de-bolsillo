# Auditoría de bolsillo · Continuidad del negocio

Aplicación de consulta rápida tipo «Biblia de Auditoría de Sistemas» para el **tema 8: Continuidad
del Negocio (ISO 22301 e ISO/IEC 27031)**. El auditor escribe un proceso, un control o un numeral, o
elige una palabra del índice, y la app muestra al instante las **fichas de auditoría** que lo
respaldan.

Examen final · SEP077 Auditoría de Sistemas · 2026.

## Cómo ejecutarla

- **En línea:** https://USUARIO.github.io/auditoria-de-bolsillo/ *(GitHub Pages)*
- **En el computador:** *Code → Download ZIP*, descomprimir y abrir `index.html` en el navegador.
  No necesita instalación, servidor ni internet.

## Qué hace

- **Buscador dinámico:** filtra en tiempo real por palabra clave, control, concepto o numeral
  (`8.2.2`, `10`). Reconoce sinónimos (*backup* → respaldo, *hackeo* → ciberataque, *bodega* →
  inventario) y ordena por relevancia.
- **Índice de 43 palabras clave**: al hacer clic en una, se despliegan sus fichas.
- **Filtros** por proceso de negocio (12), por norma y por capítulo.
- **58 fichas**, 36 de la ISO 22301:2019 y 22 de la ISO/IEC 27031:2025. Cada ficha tiene los 5
  campos de la guía:
  1. **Norma / numeral** y título
  2. **Objetivo de control**
  3. **Evidencia esperada en auditoría**
  4. **Prueba / técnica recomendada**: inspección, indagación, observación, re-ejecución o CAAT
  5. **Riesgo asociado**
- **Las normas:** índice de todos los numerales por capítulo. **Glosario:** BIA, RTO, RPO, MTPD,
  MBCO, IRBC, DRP…

## Marco normativo

| Norma | Qué cubre en la app |
|---|---|
| **ISO 22301:2019**: sistemas de gestión de la continuidad del negocio | Términos (3), contexto (4), liderazgo (5), planificación (6), apoyo (7), operación: BIA, riesgos, estrategias, planes, ejercicios (8), evaluación (9) y mejora (10) |
| **ISO/IEC 27031:2025**: preparación de las TIC para la continuidad (IRBC) | Integración con la gestión de continuidad (6), servicios TIC críticos y dependencias (7), RTO/RPO de TI y redundancia (8), estrategias de tecnología, datos y proveedores (9), plan de recuperación TIC (10), pruebas y auditoría (11) y dirección (13) |

Los numerales y títulos se verificaron contra el índice oficial de cada norma.

> **Aviso.** Los textos son **resúmenes propios elaborados con ayuda de inteligencia artificial** y
> revisados a mano. No reproducen el texto de las normas, que están protegidas por derechos de autor.

### Cómo se usó la IA

Para cada numeral se pidió a un asistente de IA una ficha con este *prompt*:
*«Para el numeral X de la [norma], redacta en español y sin copiar la norma: (1) el objetivo de
control en máximo 2 líneas; (2) 2-3 evidencias que pediría el auditor; (3) una prueba concreta
(inspección, indagación, observación, re-ejecución o CAAT); (4) el riesgo si el control falla, en
máximo 2 líneas; (5) procesos de negocio relacionados y palabras clave de búsqueda.»*
Después se revisaron las fichas, se ajustaron las palabras clave y se probó el buscador con casos
reales (inventarios, nómina, pagos, respaldos, proveedores, ransomware).

## Estructura

```
index.html        la app (una sola página)
css/estilos.css   diseño
js/app.js         buscador, índice de palabras clave y filtros (JavaScript puro)
datos/marco.js    contenido: fichas, palabras clave, procesos, sinónimos y glosario
```
