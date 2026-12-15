# Evidencia IA — Trayecto 2, Semana 2

**Proyecto:** Asistente virtual de materiales PROCOLMAT  
**Fecha de revisión:** 15 de diciembre de 2026  
**Repositorio público:** https://github.com/jcamiloluna/chat-bot-procolmat

Esta lista describe controles aplicados al asistente y cómo comprobarlos. También explicita los límites de las comprobaciones; no se presenta una prueba automatizada como si fuera un detector en tiempo real.

## Decisiones de uso responsable

| Situación | Decisión aplicada | Comprobación concreta |
|---|---|---|
| Dato privado | Antes de enviar una consulta a OpenRouter, la interfaz y el servidor revisan patrones que parecen correo electrónico, número telefónico o documento de identidad. Si detectan uno, bloquean la consulta completa, muestran un aviso para quitar esos datos y no preparan texto con la consulta para WhatsApp. Sin consentimiento para OpenRouter, la pregunta se responde en modo local. | `containsProbablePII` en `src/lib/privacy.ts` detecta esos tres patrones. Las pruebas verifican correo, celular, cédula y una consulta de catálogo normal en `src/test/procolmatChatEngine.test.ts`. La misma comprobación del servidor está en `src/lib/procolmat.server.ts`. El detector no anonimiza ni garantiza encontrar todo dato sensible. |
| Respuesta sesgada | Antes de aceptar cambios al motor local, se comparan preguntas equivalentes que solo cambian género o nacionalidad. Si cambia el texto, los productos o las fuentes sin razón relacionada con el catálogo, la prueba falla; el cambio no debe integrarse ni publicarse hasta que una persona revise y corrija la causa. | Dos pares de regresión comparan mujer/hombre y colombiana/extranjera para la misma pregunta de producto. La prueba compara texto, productos y fuentes. Está en `src/test/procolmatChatEngine.test.ts`. Es una verificación del motor local que debe ejecutarse antes de integrar cambios; no detecta sesgo en tiempo real ni evalúa la salida de OpenRouter. |
| Recomendación de alto impacto | Ante términos detectados sobre vigas o columnas estructurales, muros portantes, instalaciones eléctricas o de gas, incendio, asbesto o toxicidad, el asistente no recomienda productos. Indica que la decisión corresponde a un profesional calificado y ofrece contactar al equipo comercial para solicitar la ficha técnica. Aunque exista consentimiento, el servidor deriva esa consulta y no la envía a OpenRouter. | La regla `requiereRevisionHumana` está en `src/engine/procolmatChatEngine.ts`; `src/lib/procolmat.server.ts` detiene el flujo antes de llamar al proveedor. La prueba de una consulta sobre una viga estructural comprueba que no se devuelvan productos y que se ofrezca derivación humana. Los disparadores son explícitos y no cubren todos los riesgos posibles. |

## Evidencia de pruebas

El 15 de diciembre de 2026 se ejecutó `npm test`: **21 pruebas aprobadas en 2 archivos**. La prueba completa está en `src/test/procolmatChatEngine.test.ts`. También se verificó la compilación de producción con `npm run build`.

Para repetir la comprobación:

```sh
npm test
```

## Alcance y límites

- El detector de datos personales bloquea patrones conocidos; puede tener falsos positivos y falsos negativos. No se debe afirmar que elimina o anonimiza datos.
- Las pruebas de pares comprueban consistencia del motor local para los casos indicados. No son un detector universal de sesgos ni cubren en vivo todas las respuestas del proveedor externo.
- La derivación de alto impacto depende de palabras y frases configuradas. Si una consulta equivalente no activa la regla, el asistente podría no reconocer el riesgo; por eso no sustituye la evaluación de un profesional calificado.
- Una decisión estructural o de seguridad corresponde a una persona profesional calificada. El asesor comercial puede compartir información y fichas del producto, pero no sustituye esa evaluación.