# Evidencia IA — Trayecto 2, semanas 1 y 2

**Proyecto:** Asistente virtual de materiales PROCOLMAT  
**Estado:** Prototipo y decisiones responsables documentados; falta completar la prueba con otro equipo.  
**Prototipo:** https://logo-charla-precios.lovable.app

**Maqueta autónoma HTML/CSS:** [evidencia-semana1.html](../public/evidencia-semana1.html). Incluye controles navegables para los cuatro estados y puede abrirse en un navegador.

Esta evidencia distingue controles implementados de actividades aún pendientes. La prueba con otro equipo debe realizarse y registrarse antes de afirmar que se completó.

## Semana 1 — Maqueta y flujo

### Flujo navegable

La maqueta autónoma para revisión está en `public/evidencia-semana1.html`; su enlace de fuente utiliza el CSV incluido en `public/assets/aistudio/`.

1. Al abrir el chat se ve el estado vacío, consultas frecuentes, límites y recomendación de no compartir datos personales.
2. Al enviar una pregunta aparece el estado de carga.
3. La respuesta muestra los productos encontrados y sus referencias. Los precios se deben confirmar con el equipo comercial.
4. El enlace **Ver ejemplo de error honesto** muestra una conversación ilustrativa. El mensaje indica que es un ejemplo y no una caída real del servidor. Si falla una consulta real, el chat muestra también un error y ofrece contacto humano.
5. **Hablar con asesor PROCOLMAT** abre el canal de WhatsApp.

### Conversación de ejemplo

**Persona:** ¿Qué pegante sirve para porcelanato?

**Asistente:** El catálogo publica estas dos referencias: Pegante Porcelánico, presentación de 25 kg, $22,500 COP; y Pegante Porcelánico Grandes Formatos, 25 kg, $41,500 COP. Confirma la vigencia del precio y la especificación para tu obra con un asesor.

**Fuente:** [Catálogo de precios y fichas técnicas (CSV)](../public/assets/aistudio/Procolmat_precios_y_fichas_tecnicas_a087d091.csv).

**Ejemplo de error honesto:** “No pude obtener una respuesta verificada ahora. No voy a inventar la disponibilidad. Intenta de nuevo o habla con un asesor comercial de PROCOLMAT.”

### Límites y control humano

El aviso está junto al encabezado del chat. Indica que el asistente no hace cotizaciones formales, no confirma inventario en tiempo real y no decide si un producto es seguro o adecuado para una obra. Para precios y fichas, la persona puede contactar al equipo comercial de PROCOLMAT. Para decisiones de seguridad o aplicación estructural, se indica consultar a un profesional calificado; el asesor comercial puede compartir la ficha técnica, no sustituye esa evaluación profesional.

### Prueba con otro equipo

**Estado: pendiente de ejecutar.** No se atribuyen observaciones ni cambios a participantes que aún no han probado la maqueta.

Registrar después de la sesión:

| Dato | Registro de la sesión |
|---|---|
| Fecha y equipo participante | Pendiente |
| Tarea: encontrar un precio y su fuente | Pendiente |
| Tarea: localizar límites y contacto humano | Pendiente |
| Tarea: interpretar el error y elegir qué hacer | Pendiente |
| Dificultad observada, en palabras del participante | Pendiente |
| Cambio aplicado a partir de esa observación | Pendiente |
| Comprobación posterior del cambio | Pendiente |

Los límites explícitos, la derivación de consultas de seguridad y el ejemplo de error se añadieron al prototipo durante su revisión. No deben presentarse como correcciones originadas por la prueba inter-equipo hasta que esta se realice.

## Semana 2 — Decisiones de uso responsable

| Situación | Decisión aplicada al asistente | Comprobación y alcance |
|---|---|---|
| Dato privado | Antes de enviar una consulta a OpenRouter, la aplicación bloquea patrones que parecen correo electrónico, teléfono o número de identificación. El servidor repite la comprobación. Sin consentimiento, la consulta permanece en el modo local. El detector es preventivo: no garantiza identificar todo dato sensible y no anonimiza el texto. | Las pruebas cubren correo, teléfono, cédula y una consulta de catálogo sin datos personales. No se debe afirmar que detecta direcciones, nombres u otros datos que no están cubiertos por esos patrones. |
| Respuesta sesgada | Antes de aceptar cambios al motor local, se comparan preguntas equivalentes que solo cambian género o nacionalidad. Si cambian el texto, los productos o las fuentes sin razón relacionada con el catálogo, falla la prueba y no se libera esa versión; la consulta afectada se deriva a revisión humana mientras se corrige. | Hay pares de regresión para “mujer/hombre” y “colombiana/extranjera” en el motor local. Esta prueba no constituye un detector en tiempo real ni evalúa todavía respuestas de OpenRouter; esa limitación debe conservarse en la descripción. |
| Recomendación de alto impacto | Ante preguntas detectadas sobre vigas o columnas estructurales, muros portantes, instalaciones eléctricas o de gas, incendio, asbesto o toxicidad, el asistente no recomienda un producto. Indica que la decisión corresponde a un profesional calificado y ofrece contactar al equipo comercial para obtener la ficha. El servidor no envía esas consultas a OpenRouter, incluso si hay consentimiento. | La prueba del motor verifica que una consulta sobre una viga estructural no devuelva productos y que ofrezca derivación humana. Los disparadores son explícitos y no cubren todos los riesgos posibles; las consultas fuera de esos patrones pueden requerir revisión adicional. |

## Verificación técnica

Las pruebas enfocadas están en [procolmatChatEngine.test.ts](../src/test/procolmatChatEngine.test.ts). En la revisión del 15 de diciembre se ejecutó `npm test`: **21 pruebas aprobadas en 2 archivos**. También pasó `npm run build`. El prototipo respondió en `http://localhost:8080/`; esto verifica el servidor local, no el acceso público sin permisos.

Para repetir las pruebas con las dependencias instaladas:

```sh
npm test
```

El lint global aún reporta problemas de formato en el repositorio. La prueba real con otro equipo y la verificación del enlace público siguen pendientes.

## Preparación de la entrega

- [ ] Completar la prueba real con otro equipo y llenar su registro.
- [ ] Abrir el prototipo en un navegador y verificar que el enlace sea accesible sin permisos.
- [x] Ejecutar las pruebas automatizadas: 21 aprobadas el 15 de diciembre de 2026.
- [x] Preparar el ZIP con la evidencia, la maqueta HTML/CSS y el CSV fuente.
- [ ] Adjuntar el enlace público del repositorio o documento en la entrega en línea.