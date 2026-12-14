# Entregables IA — Trayecto 2

## Expediente del prototipo PROCOLMAT para Moodle T2.2

| Campo | Detalle |
| --- | --- |
| Proyecto | Asistente virtual de PROCOLMAT |
| Alcance académico visible | Semanas 1, 2 y 3 de Moodle T2.2 |
| Fecha de corte de esta revisión | 14 de diciembre de 2026 |
| Estado del proyecto | Prototipo funcional y documentado; trabajo aún en curso |
| Arquitectura implementada | React + TypeScript, con motor local determinista por reglas |
| Catálogo | 35 filas de productos, distribuidas en cinco categorías |
| Proveedor de IA generativa | No integrado y no seleccionado |
| Despliegue público | No confirmado para efectos de este expediente; no se publicó durante esta revisión |

> **Declaración de alcance.** Este documento separa hechos verificados, observaciones acotadas, información reportada y mediciones pendientes. No presenta el macro reto como terminado, no atribuye resultados a alternativas no probadas y no selecciona una API o proveedor.

### Convenciones de evidencia

- **Verificado en repositorio:** se puede comprobar en los archivos enlazados o mediante las pruebas indicadas.
- **Observado en vista previa local:** se comprobó en un recorrido con Chromium contra `http://localhost:8080`; no equivale a una prueba con usuarios ni a una validación del sitio publicado.
- **Reportado para el expediente:** dato suministrado por el responsable del trabajo; no verificado directamente dentro de Moodle desde este repositorio.
- **Por medir:** no existe todavía una medición suficiente para asignar un resultado, puntaje o conclusión comparativa.

---

## 1. Semana 1 — Flujo UX actual y estado observado del prototipo

### 1.1 Propósito del prototipo

Facilitar consultas sobre productos, presentaciones, precios publicados, información corporativa y preguntas frecuentes de PROCOLMAT. La interfaz ofrece fuentes de referencia y una salida a un asesor humano por WhatsApp; no ejecuta compras, reservas ni cotizaciones formales.

### 1.2 Flujo de interacción implementado

```text
Entrada a la página
  ├─ Enlaces al sitio web, CSV y PDF
  ├─ Selector de tema claro/oscuro
  └─ Acceso directo a “Hablar con asesor”
            │
            ▼
Estado inicial del chat
  ├─ Aviso visible de IA y posibilidad de error
  ├─ Seis consultas frecuentes
  ├─ Recomendación de no compartir datos personales
  └─ Campo de texto con botón de envío
            │
            ▼
Consulta escrita o sugerencia seleccionada
            │
            ▼
Estado visual “Consultando fuentes oficiales…” durante 750 ms
            │
            ▼
Motor local por reglas y coincidencia aproximada
  ├─ Consulta el catálogo incluido en el código
  ├─ Selecciona texto, productos, fuentes y sugerencias
  └─ Puede ofrecer escalamiento a WhatsApp
            │
            ▼
Respuesta en pantalla
  ├─ Texto y, cuando aplica, tabla de productos/precios
  ├─ Enlaces a fuentes oficiales
  ├─ Sugerencias de continuación
  └─ Botón de contacto con asesor, cuando aplica
            │
            ▼
Nueva conversación o recarga
  └─ Se eliminan los mensajes de la memoria de la página
```

**Aclaración:** los 750 ms son una espera visual programada, no la latencia medida de una API. Tampoco hay una consulta documental en tiempo real detrás del mensaje “Consultando fuentes oficiales…”: la respuesta se genera localmente con reglas y datos ya incluidos en la aplicación.

### 1.3 Estado observado el 14 de diciembre de 2026

| Comprobación | Resultado observado | Alcance y límite |
| --- | --- | --- |
| Pantalla inicial | Se visualizan el aviso de IA, la recomendación de privacidad y las consultas frecuentes. | Vista previa local de escritorio; no es una prueba de usabilidad con clientes. |
| Consulta `pintura tipo 2` | Se muestran únicamente tres presentaciones de Pintura Premium Blanca Tipo 2: Galón `$32,000`, Balde `$69,000` y Cuñete `$116,000` COP. | Caso puntual, también cubierto por prueba automatizada. |
| Fuentes en la respuesta | La respuesta anterior muestra enlaces al sitio web y al CSV del catálogo. | Se verificó su presencia y destino configurado; no se auditó todo el contenido externo. |
| Escalamiento | El botón de cotización apunta al WhatsApp oficial configurado. | No se abrió WhatsApp ni se validó disponibilidad, tiempos de atención o entrega efectiva a un asesor. |
| Identidad del asistente | Al preguntar `¿cómo te llamas?`, responde “Soy el Asistente Digital Virtual de PROCOLMAT…”. | El nombre no se añade a las demás respuestas; hay una prueba automatizada para esta regla. |
| Persistencia de conversación | Después de recargar, los mensajes ya no aparecen y el chat vuelve al estado inicial. | Verificado en el navegador de prueba; no constituye una auditoría de registros del hosting o de terceros. |
| Preferencia visual | El modo oscuro permanece después de recargar. | En `localStorage` solo se observó la clave `theme`, no las consultas realizadas. |
| Pruebas automatizadas | 14 pruebas aprobadas en dos archivos: 13 del motor/catálogo y 1 de enrutamiento. | Son pruebas de casos acotados, no una medición general de calidad, seguridad o experiencia de usuario. |
| Consola del navegador | Apareció una advertencia de React por diferencia de hidratación en un atributo del campo de entrada. | Pendiente de diagnóstico y corrección; no se afirma que esté resuelta. |

### 1.4 Estado de la Semana 1

El flujo principal está implementado y permite recorrer consulta, respuesta, fuentes y escalamiento en la vista previa. Todavía faltan pruebas con usuarios representativos, revisión de accesibilidad, validación en distintos dispositivos y navegadores, resolución de la advertencia de hidratación y comprobación del recorrido externo con un asesor. Por tanto, el prototipo es demostrable, pero no está validado como producto final.

---

## 2. Semana 2 — Registro de decisiones responsables

### 2.1 Decisiones aplicadas al bot

| Decisión | Implementación verificable | Límite que debe conservarse en la evaluación |
| --- | --- | --- |
| Minimizar datos personales | La pantalla inicial pide no compartir documento, correo o celular. | No existe detección, bloqueo o anonimización si la persona escribe esos datos de todos modos. |
| No guardar conversaciones | Los mensajes viven en estado React en memoria; no se encontró una base de datos ni persistencia de mensajes en `src`. Al recargar desaparecen. | Solo se persiste la preferencia `theme` en `localStorage`. Esta revisión no certifica registros del hosting, fuentes externas o servicios de terceros. |
| Advertir el uso de IA y la posibilidad de error | Hay un aviso permanente y un pie en cada respuesta que recomienda verificar los datos importantes. | La interfaz usa la etiqueta “IA”, aunque la implementación actual es un motor por reglas y no un modelo generativo; conviene mantener esta distinción en cualquier explicación técnica. |
| Mostrar fuentes del catálogo | Las respuestas pueden incluir enlaces al sitio web, al CSV de precios y al PDF corporativo. | Son referencias generales asociadas por reglas, no citas por afirmación ni recuperación documental en tiempo real. La presencia de una fuente no demuestra por sí sola que cada frase esté respaldada. |
| Escalar a una persona | Hay reglas para solicitudes explícitas de asesor y un mensaje de respaldo cuando no se reconoce la consulta; ambos pueden ofrecer WhatsApp. | No se comprobó disponibilidad real del asesor, horario, tiempo de respuesta ni protocolo de atención. |
| Identificar al asistente cuando se le pregunta | La respuesta de identidad usa “Asistente Digital Virtual de PROCOLMAT” y aclara que no es una persona. | No se presenta como humano; la identidad no se añade innecesariamente a las demás respuestas. |
| Evitar envío de consultas a un LLM | No se encontraron clientes o llamadas a APIs de IA generativa en el código del bot. | Esto describe el estado actual, no una evaluación de proveedores futuros. |

**Sobre “no recopilar ni guardar datos”:** la afirmación precisa para el prototipo es que **la aplicación no incorpora almacenamiento persistente de conversaciones ni una API que las envíe a un LLM**. La entrada sí se procesa temporalmente en el navegador. Si la persona pulsa un enlace de WhatsApp, el texto prellenado correspondiente pasa a ese servicio externo únicamente al continuar ese recorrido; en el fallback, el enlace puede incluir la consulta original. También se cargan fuentes tipográficas desde Google Fonts. Falta documentar y revisar estos flujos de terceros antes de hacer una afirmación amplia de privacidad.

### 2.2 Riesgos y medidas aún faltantes

| Riesgo | Situación actual | Medida pendiente | Prioridad propuesta |
| --- | --- | --- | --- |
| Ingreso de datos personales o sensibles | Existe una advertencia, pero el campo acepta cualquier texto. | Definir política de datos, evaluar detección/redacción y evitar registrar contenido sensible. | Alta |
| Transferencia a WhatsApp | Algunos enlaces llevan texto prellenado; el fallback puede incluir la consulta original. | Informar claramente la transferencia, minimizar el contenido prellenado y revisar el tratamiento aplicable al servicio externo. | Alta |
| Precios o fichas desactualizados | El catálogo se copia manualmente a TypeScript y las respuestas piden confirmar vigencia. | Asignar responsable, fecha de vigencia, procedimiento de actualización y revisión periódica de ambas copias. | Alta |
| Clasificación incorrecta por reglas o coincidencia aproximada | Hay tolerancia a errores de escritura y pruebas para casos seleccionados. | Crear un conjunto representativo de preguntas, incluir ambigüedad y errores, y medir falsos positivos/negativos antes de ampliar el alcance. | Alta |
| Fuentes demasiado generales | Los enlaces se adjuntan por tipo de respuesta. | Relacionar afirmaciones con fragmentos o campos concretos y comprobar que la fuente citada realmente respalde la respuesta. | Media |
| Expectativa ambigua sobre la tecnología | La interfaz dice “IA” y “generada con IA”, pero no hay LLM. | Acordar una descripción comprensible que no sugiera capacidades generativas inexistentes. | Media |
| Privacidad de hosting y recursos externos | Hay SSR/hosting de la aplicación y carga de Google Fonts; no se auditó su telemetría o retención. | Inventariar destinatarios, registros, cookies, regiones y políticas; documentar la revisión. | Media |
| Accesibilidad y robustez de la interfaz | El recorrido básico funciona en la vista comprobada, pero apareció una advertencia de hidratación. | Diagnosticar la advertencia y realizar pruebas de teclado, lector de pantalla, contraste, móvil y navegadores. | Media |
| Falta de aprendizaje sobre consultas no resueltas | El fallback deriva a asesor, pero no conserva métricas de preguntas fallidas. | Diseñar una medición agregada y minimizada, con base legítima y sin contenido sensible, si el negocio la necesita. | Media |
| Escalamiento sin operación verificada | El enlace existe, pero no se validó la atención humana. | Definir responsable, horarios, expectativas de respuesta y alternativa cuando no haya asesor disponible. | Alta |

Estas medidas son trabajo pendiente, no controles ya implementados.

---

## 3. Semana 3 — Matriz de evaluación de alternativas

### 3.1 Alternativas que se compararán

| Alternativa | Descripción de arquitectura/proveedor | Estado real |
| --- | --- | --- |
| **A. Motor local por reglas** | React + TypeScript, normalización, coincidencia aproximada y reglas sobre el catálogo. Sin proveedor externo de IA. | Implementada como línea base; calidad general, costos, latencia y privacidad todavía requieren medición formal. |
| **B. API de LLM con contexto estructurado** | Una API administrada recibiría instrucciones y el catálogo/contexto necesario para responder. Proveedor y modelo por definir. | No implementada ni probada. No se ha seleccionado API, modelo o proveedor. |
| **C. API de LLM con recuperación documental (RAG)** | Una API administrada respondería con fragmentos recuperados del catálogo y documentos versionados. Proveedor, modelo, embeddings y almacenamiento por definir. | No implementada ni probada. No existe actualmente RAG, índice vectorial ni proveedor seleccionado. |

Ninguna alternativa incluye MCP en el prototipo actual. MCP tampoco se propone como requisito: solo debería evaluarse si surge una necesidad concreta de herramientas externas.

### 3.2 Criterios y pesos

| Criterio | Peso | Qué se medirá |
| --- | ---: | --- |
| Calidad y cobertura de respuestas | 25 % | Exactitud de producto, presentación y precio; utilidad; manejo de ambigüedad; rechazo adecuado fuera de alcance; evaluación humana. |
| Trazabilidad y fidelidad al catálogo | 20 % | Correspondencia con la fuente, citas correctas, ausencia de datos inventados y comportamiento ante información desactualizada. |
| Privacidad y protección de datos | 20 % | Datos enviados y conservados, registros, terceros, región, controles, contratos y posibilidad de minimización. |
| Costo total de operación | 15 % | Consumo de API, embeddings/recuperación si aplica, hosting, mantenimiento, soporte y actualización del catálogo. |
| Latencia y disponibilidad | 10 % | Latencia extremo a extremo p50/p95, errores, timeouts, dependencias y comportamiento degradado. |
| Mantenibilidad y complejidad operativa | 10 % | Esfuerzo de actualización, observabilidad, pruebas, versionamiento, incidencias y conocimiento requerido. |
| **Total** | **100 %** | Los pesos son una propuesta de evaluación, no resultados. |

### 3.3 Matriz de evidencia — sin puntajes inventados

| Criterio | A. Reglas locales | B. LLM + contexto | C. LLM + RAG |
| --- | --- | --- | --- |
| Calidad y cobertura (25 %) | **Por medir.** Las 14 pruebas actuales cubren casos acotados y no sustituyen una evaluación amplia o con usuarios. | **Por medir.** No hay implementación ni resultados. | **Por medir.** No hay implementación ni resultados. |
| Trazabilidad y fidelidad (20 %) | **Por medir** en una evaluación amplia. Solo está verificada la igualdad de las 35 filas entre TypeScript y CSV y la presencia de enlaces en respuestas seleccionadas. | **Por medir.** Deben probarse fidelidad y citas con el mismo conjunto de preguntas. | **Por medir.** Deben probarse recuperación, fidelidad y citas con el mismo corpus versionado. |
| Privacidad (20 %) | **Por medir.** No se observó envío a LLM ni persistencia de mensajes, pero faltan revisar hosting, terceros y WhatsApp. | **Por medir.** No se conocen proveedor, retención, región, registros ni condiciones. | **Por medir.** Además del LLM, deben evaluar embeddings, índice, documentos y registros. |
| Costo total (15 %) | **Por medir.** No se calculó costo de hosting, mantenimiento u operación. | **Por medir.** No hay cotización, consumo ni prueba de carga. | **Por medir.** No hay cotización, consumo, indexación ni prueba de carga. |
| Latencia y disponibilidad (10 %) | **Por medir.** La espera de 750 ms es simulada y no es una métrica de rendimiento. | **Por medir.** No hay llamadas reales ni mediciones p50/p95. | **Por medir.** No hay recuperación ni llamadas reales que medir. |
| Mantenibilidad (10 %) | **Por medir.** Se conoce la estructura del código, pero no se midió esfuerzo de actualización u operación. | **Por medir.** No se evaluó prompts, versionamiento, monitoreo o soporte. | **Por medir.** No se evaluó indexación, versionamiento documental, monitoreo o soporte. |
| **Resultado ponderado** | **No calculado** | **No calculado** | **No calculado** |

**Conclusión permitida con la evidencia actual:** existe una línea base local funcional para los casos probados. No hay datos suficientes para afirmar que una alternativa sea mejor, más barata, más rápida, más privada o de mayor calidad. **No se selecciona ninguna API ni proveedor.**

### 3.4 Protocolo para completar la matriz

1. **Congelar una evaluación común:** mismo catálogo versionado, preguntas, respuestas esperadas, condiciones de red y dispositivo para las tres alternativas.
2. **Medir calidad:** combinar comprobaciones automáticas de productos/precios con rúbrica humana para utilidad, claridad, ambigüedad, fuera de alcance y escalamiento. Registrar errores, no solo promedios.
3. **Medir trazabilidad:** verificar cada afirmación y cada cita contra una fuente identificable; penalizar datos sin respaldo aunque la respuesta parezca plausible.
4. **Medir privacidad:** elaborar diagramas de flujo de datos y revisar retención, registros, regiones, contratos y configuración efectiva. La ausencia de un LLM no equivale automáticamente a cumplimiento.
5. **Medir costos:** registrar precios vigentes y consumo real de una carga representativa; incluir desarrollo, actualización, soporte, infraestructura y recuperación ante fallos.
6. **Medir latencia y disponibilidad:** ejecutar repeticiones comparables, informar p50/p95, tasa de error y comportamiento sin red o cuando falle un tercero. Excluir la espera artificial de 750 ms del análisis de capacidad técnica.
7. **Medir mantenibilidad:** cronometrar tareas equivalentes, como actualizar un precio, corregir una respuesta y desplegar una versión segura con pruebas y reversa.
8. **Documentar antes de decidir:** anotar fecha, versión, datos, instrumentos, limitaciones y resultados crudos. Solo entonces asignar una escala 1–5 por criterio y calcular `Σ(peso × puntaje)`.

---

## 4. Arquitectura actual verificada

### 4.1 Diagrama lógico

```text
Navegador
  │
  ├─ React 19 + TypeScript + TanStack Start/Vite
  │     ├─ src/routes/index.tsx: estado de mensajes y espera visual
  │     ├─ src/components/ProcolmatChat.tsx: presentación e interacción
  │     └─ src/components/ThemeToggle.tsx: preferencia local de tema
  │
  ├─ Motor local: src/engine/procolmatChatEngine.ts
  │     ├─ Normalización de texto
  │     ├─ Clave fonética y distancia de Levenshtein
  │     ├─ Reglas de identidad, FAQ, productos y fallback
  │     └─ Selección de fuentes y CTA de WhatsApp
  │
  ├─ Datos incluidos en el código
  │     ├─ src/data/catalogoProcolmat.ts: 35 filas + guías/alias
  │     └─ public/assets/aistudio/Procolmat_precios_y_fichas_tecnicas_a087d091.csv
  │
  ├─ Referencias estáticas
  │     ├─ CSV descargable
  │     ├─ PDF corporativo
  │     └─ Sitio web oficial
  │
  └─ Acción voluntaria del usuario
        └─ Enlace externo a WhatsApp
```

### 4.2 Componentes y responsabilidades

| Elemento | Estado verificado |
| --- | --- |
| Interfaz | Aplicación React/TypeScript de una página con TanStack Start, estado local de mensajes, tema claro/oscuro, tablas de precios, fuentes y enlaces. |
| Motor de respuesta | Función local `generateBotResponse`; usa reglas, normalización, alias y coincidencia aproximada. No invoca un modelo. |
| Catálogo | 35 filas en cinco categorías: Pegantes, Estucos y masillas, Impermeabilizantes, Lechadas y Pinturas. |
| Doble representación del catálogo | El runtime lee el arreglo TypeScript; no procesa el CSV en cada consulta. Una prueba compara ambas representaciones fila por fila. |
| Fuentes | Enlaces preconfigurados a web, CSV y PDF. No hay recuperación de fragmentos ni citas dinámicas. |
| Persistencia | Mensajes en memoria; `localStorage` se usa para `theme`, no para la conversación. |
| Servicios de IA | Sin LLM, API generativa, embeddings, base vectorial, RAG o MCP identificados en el código del bot. |
| Backend de negocio | No se identificó base de datos, autenticación, función de servidor o API propia para responder el chat. El shell SSR de TanStack Start no cambia esta conclusión. |
| Despliegue | No hay validación del despliegue público en esta revisión. No se ejecutó ninguna acción de publicación. |

### 4.3 Evidencias principales en el repositorio

- [Interfaz y estado de la conversación](../src/routes/index.tsx)
- [Presentación del chat, aviso de IA y fuentes](../src/components/ProcolmatChat.tsx)
- [Motor local por reglas](../src/engine/procolmatChatEngine.ts)
- [Catálogo TypeScript, guías y datos de contacto](../src/data/catalogoProcolmat.ts)
- [CSV oficial de 35 productos](../public/assets/aistudio/Procolmat_precios_y_fichas_tecnicas_a087d091.csv)
- [Pruebas del motor y del catálogo](../src/test/procolmatChatEngine.test.ts)
- [Prueba de enrutamiento](../src/test/app-routing.test.tsx)

---

## 5. Checklist del macro reto y plan por fases

### 5.1 Checklist honesto

#### Base del prototipo

- [x] Implementar una interfaz de chat para consultas PROCOLMAT.
- [x] Incorporar un catálogo TypeScript de 35 filas y conservar el CSV de referencia.
- [x] Verificar automáticamente que ambas representaciones contienen las mismas 35 filas y precios.
- [x] Implementar reglas para productos, preguntas frecuentes, identidad y fallback.
- [x] Mostrar advertencia de IA, recomendación de privacidad, fuentes y opciones de escalamiento.
- [x] Mantener las conversaciones sin persistencia en la aplicación actual.
- [x] Añadir pruebas automatizadas para casos seleccionados; 14 aprobadas en esta revisión.
- [x] Documentar el flujo UX, las decisiones responsables y una matriz sin resultados inventados.

#### Validación y evolución todavía pendiente

- [ ] Realizar pruebas de usabilidad con usuarios representativos y registrar hallazgos.
- [ ] Completar revisión de accesibilidad, dispositivos y navegadores.
- [ ] Diagnosticar y resolver la advertencia de hidratación observada.
- [ ] Definir gobierno de actualización y vigencia del catálogo.
- [ ] Completar revisión de privacidad, terceros, hosting y WhatsApp.
- [ ] Implantar las medidas pendientes para datos personales, no solo la advertencia.
- [ ] Medir calidad, trazabilidad, privacidad, costo, latencia y mantenibilidad de cada alternativa.
- [ ] Completar la matriz con evidencias y decidir si se justifica cambiar la arquitectura.
- [ ] Seleccionar proveedor únicamente si la evaluación y los riesgos lo justifican.
- [ ] Verificar operación y disponibilidad del escalamiento humano.
- [ ] Confirmar o ejecutar un despliegue controlado cuando exista aprobación; no se hizo en esta revisión.
- [ ] Definir monitoreo, incidentes, reversa y mantenimiento para una eventual operación pública.

### 5.2 Plan por fases

| Fase | Objetivo | Entregable/evidencia esperada | Estado al corte |
| --- | --- | --- | --- |
| **1. Descubrimiento y prototipo UX** | Hacer recorrible el flujo principal y explicitar su alcance. | Flujo documentado, prototipo local y pruebas básicas. | En curso: existe recorrido verificado; faltan pruebas con usuarios y auditoría UX. |
| **2. Uso responsable** | Reducir daños previsibles y dejar trazabilidad de decisiones. | Registro de decisiones, riesgos, responsables y controles. | En curso: decisiones documentadas; varias medidas siguen pendientes. |
| **3. Evaluación técnica comparativa** | Comparar reglas, LLM con contexto y LLM con RAG sin sesgo de proveedor. | Dataset común, resultados crudos, matriz ponderada y acta de decisión. | En curso: criterios y pesos definidos; todas las mediciones comparativas pendientes. |
| **4. Piloto controlado, si se justifica** | Probar la alternativa aprobada con alcance y riesgo limitados. | Criterios de salida, monitoreo, revisión humana y reversa. | Pendiente; no implica adoptar un LLM. |
| **5. Operación y mejora continua** | Mantener catálogo, seguridad, accesibilidad y calidad. | Responsables, calendario de revisión, incidentes y métricas periódicas. | Pendiente. |

El paso entre fases debe depender de evidencia y aprobación, no de la disponibilidad comercial de una API.

---

## 6. Nota sobre Moodle T2.2

**Dato reportado para este expediente, no verificación independiente desde el repositorio:** en la página de Moodle visible para el responsable solo aparecen las **Semanas 1, 2 y 3**; no se muestra una **Semana 4**. El cuestionario **T2.2 ya fue completado con calificación 9/10**.

Esta nota no crea una Semana 4, no atribuye requisitos no visibles y no modifica la calificación. Si posteriormente aparecen instrucciones adicionales en Moodle, deberán revisarse antes de ampliar el alcance.

---

## 7. Verificación reproducible y bloqueos actuales

### 7.1 Comprobación ejecutada

```bash
bunx vitest run src/test/procolmatChatEngine.test.ts src/test/app-routing.test.tsx --maxWorkers=2
```

Resultado al corte: **2 archivos aprobados, 14 pruebas aprobadas**. Además se hizo el recorrido local descrito en la Semana 1. No se ejecutó una publicación.

### 7.2 Trabajo bloqueado o pendiente de insumos

| Pendiente | Qué falta para avanzar |
| --- | --- |
| Resultados comparativos de proveedores | Implementaciones o pruebas controladas, cotizaciones, configuración de privacidad y mediciones reales; no se deben sustituir con supuestos. |
| Selección de arquitectura/proveedor | Completar la matriz y una revisión de riesgos. Actualmente no hay base para seleccionar una API. |
| Validación de experiencia real | Participantes, guion de prueba y registro de hallazgos. |
| Validación de despliegue público | Una decisión/autorización de publicación y una comprobación del entorno publicado. Esta revisión no publicó la app. |
| Verificación operativa del asesor | Confirmación del equipo responsable, horarios y protocolo de atención. |
| Requisitos de una posible Semana 4 | Que sean visibles o se suministren las instrucciones; la página reportada solo muestra Semanas 1–3. |
| Cierre de advertencia de hidratación | Diagnóstico y cambio técnico separado; queda explícitamente pendiente y no se oculta en este expediente. |

**Cierre:** el repositorio contiene un prototipo local por reglas, evidencias básicas y una ruta de evaluación responsable. No contiene todavía una comparación empírica de proveedores ni evidencia suficiente para declarar terminado el macro reto.
