# Entregables IA — Trayecto 2

## Expediente del prototipo PROCOLMAT para Moodle T2.2

| Campo | Detalle |
| --- | --- |
| Proyecto | Asistente virtual de PROCOLMAT |
| Alcance académico visible | Semanas 1, 2 y 3 de Moodle T2.2 |
| Fecha de corte de esta revisión | 14 de diciembre de 2026 |
| Estado del proyecto | Borrador de evidencias y brechas; trabajo aún en curso |
| Arquitectura implementada | React + TypeScript, con motor local determinista por reglas |
| Catálogo | 35 filas de productos, distribuidas en cinco categorías |
| Requisitos del macro reto | Herramientas/agentes y un servidor MCP son obligatorios; la voz es lo único indicado como opcional |
| Proveedor de IA generativa | No integrado y no seleccionado |
| Despliegue público | Vista previa de Lovable; no validada en producción. No se publicó durante esta revisión |

> **Borrador de evidencias y brechas; no es constancia de entrega ni expediente final del macro reto.**
>
> **Declaración de alcance.** Este documento separa hechos verificados, observaciones acotadas, reportes históricos y mediciones pendientes. No presenta el macro reto como terminado, no atribuye resultados a alternativas no probadas y no selecciona una API o proveedor.

> **Actualización al 15 de diciembre de 2026:** las secciones siguientes describen el corte del 14 de diciembre y no reflejan todos los cambios posteriores. El código actual incluye una ruta opcional de OpenRouter, habilitada solo con clave de servidor y consentimiento explícito; el modo local sigue disponible sin envío externo. Antes de llamar al proveedor, la aplicación bloquea patrones probables de correo, teléfono y documento. La integración usa herramientas de catálogo de solo lectura y limita la respuesta a evidencia/campos locales; no es generación libre. La evidencia vigente para las entregas de Semana 1 y Semana 2 está en [EVIDENCIA_IA_TRAYECTO_2_SEMANAS_1_2.md](EVIDENCIA_IA_TRAYECTO_2_SEMANAS_1_2.md). La prueba real con otro equipo sigue pendiente.

### Convenciones de evidencia

- **Verificado en repositorio:** se comprobó mediante lectura de los archivos enlazados; no implica haber ejecutado sus pruebas en esta revisión.
- **Observado en Lovable:** se revisó el editor y la vista previa incorporada de Lovable; no validada en producción. No se usó `http://localhost:8080` ni se hicieron recorridos manuales de consulta o persistencia durante esta revisión.
- **Verificado en Moodle en esta revisión:** dato comprobado directamente en Moodle, no inferido desde el repositorio.
- **Reporte histórico de Lovable:** resultado consignado en el historial de Lovable y no revalidado en la fecha de este documento.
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

### 1.3 Estado documentado el 14 de diciembre de 2026

| Comprobación | Evidencia de esta revisión | Alcance y límite |
| --- | --- | --- |
| Alcance de la revisión | Se observó el editor y la vista previa incorporada de Lovable y se leyeron archivos del proyecto. | Vista previa de Lovable; no validada en producción. No se ejecutaron pruebas locales ni se usó `http://localhost:8080`. |
| Pantalla inicial | El código y la vista previa incorporada presentan el aviso de IA, la recomendación de privacidad y las consultas frecuentes. | No se realizó una prueba de usabilidad con clientes ni un recorrido manual de consultas. |
| Respuestas y catálogo | La lectura del motor y del catálogo permite describir las reglas, las tablas de productos y los precios configurados. | No se ejecutaron consultas manuales para comprobar respuestas concretas durante esta revisión. |
| Fuentes y escalamiento | El código configura enlaces al sitio web, al CSV, al PDF y a WhatsApp. | No se abrió WhatsApp ni se validó disponibilidad, tiempo de respuesta o atención efectiva por un asesor. |
| Persistencia y preferencia visual | El código mantiene mensajes en estado React y utiliza `localStorage` para la preferencia `theme`. | No se hicieron pruebas manuales de recarga o persistencia en esta revisión; tampoco es una auditoría del hosting o de terceros. |
| Archivos de pruebas | Existen pruebas del motor, del catálogo y del enrutamiento en `src/test`. | No se ejecutó Vitest en esta revisión; su existencia no equivale a un resultado actual. |
| Reporte histórico | El historial de Lovable del **24 de noviembre** reportó **14 pruebas aprobadas**. | Reporte histórico **no revalidado hoy**; no se presenta como evidencia de ejecución en esta revisión. |

### 1.4 Estado de la Semana 1

El flujo principal está documentado mediante la lectura del código y la observación del editor y la vista previa incorporada de Lovable; no validado en producción. Esta revisión no ejecutó consultas manuales, recargas para comprobar persistencia, Vitest ni recorridos en `http://localhost:8080`. Todavía faltan pruebas con usuarios representativos, revisión de accesibilidad, validación en distintos dispositivos y navegadores y comprobación del recorrido externo con un asesor. Por tanto, el prototipo está documentado como trabajo en curso, no validado como producto final.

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
| Accesibilidad y robustez de la interfaz | Esta revisión se limitó al editor, la vista previa incorporada de Lovable y la lectura de archivos; no hizo recorridos manuales ni validación en producción. | Realizar pruebas de teclado, lector de pantalla, contraste, móvil, navegadores y estabilidad del renderizado. | Media |
| Falta de aprendizaje sobre consultas no resueltas | El fallback deriva a asesor, pero no conserva métricas de preguntas fallidas. | Diseñar una medición agregada y minimizada, con base legítima y sin contenido sensible, si el negocio la necesita. | Media |
| Escalamiento sin operación verificada | El enlace existe, pero no se validó la atención humana. | Definir responsable, horarios, expectativas de respuesta y alternativa cuando no haya asesor disponible. | Alta |

Estas medidas son trabajo pendiente, no controles ya implementados.

---

## 3. Semana 3 — Matriz de evaluación de alternativas

### 3.1 Alternativas que se compararán

| Alternativa | Descripción de arquitectura/proveedor | Estado real |
| --- | --- | --- |
| **A. Motor local por reglas** | React + TypeScript, normalización, coincidencia aproximada y reglas sobre el catálogo. Sin proveedor externo de IA. Para el macro reto debe complementarse con herramientas/agentes y un servidor MCP, cuyo diseño está por definir. | Implementada como línea base parcial; aún no cumple los requisitos obligatorios de herramientas/agentes y MCP. Calidad general, costos, latencia y privacidad requieren medición formal. |
| **B. API de LLM con contexto estructurado** | Una API administrada recibiría instrucciones y el catálogo/contexto necesario para responder, con una capa de herramientas/agentes y un servidor MCP. Proveedor, modelo y diseño de MCP por definir. | No implementada ni probada. No se ha seleccionado API, modelo, proveedor o servidor MCP. |
| **C. API de LLM con recuperación documental (RAG)** | Una API administrada respondería con fragmentos recuperados del catálogo y documentos versionados, con herramientas/agentes y un servidor MCP. Proveedor, modelo, embeddings, almacenamiento y diseño de MCP por definir. | No implementada ni probada. No existe actualmente RAG, índice vectorial, servidor MCP ni proveedor seleccionado. |

**Requisito obligatorio del macro reto:** herramientas/agentes y un servidor MCP no son opcionales. Su ausencia en el prototipo actual es una brecha pendiente, y toda propuesta final debe incorporarlos y evaluarlos. **La voz es lo único indicado como opcional.**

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
| Calidad y cobertura (25 %) | **Por medir.** El historial de Lovable del 24 de noviembre reportó 14 pruebas aprobadas, dato no revalidado hoy y que no sustituye una evaluación amplia o con usuarios. | **Por medir.** No hay implementación ni resultados. | **Por medir.** No hay implementación ni resultados. |
| Trazabilidad y fidelidad (20 %) | **Por medir** en una evaluación amplia. El repositorio contiene el catálogo y una prueba de igualdad entre TypeScript y CSV, pero esta no se ejecutó en la revisión actual. | **Por medir.** Deben probarse fidelidad y citas con el mismo conjunto de preguntas. | **Por medir.** Deben probarse recuperación, fidelidad y citas con el mismo corpus versionado. |
| Privacidad (20 %) | **Por medir.** No se observó envío a LLM ni persistencia de mensajes, pero faltan revisar hosting, terceros y WhatsApp. | **Por medir.** No se conocen proveedor, retención, región, registros ni condiciones. | **Por medir.** Además del LLM, deben evaluar embeddings, índice, documentos y registros. |
| Costo total (15 %) | **Por medir.** No se calculó costo de hosting, mantenimiento u operación. | **Por medir.** No hay cotización, consumo ni prueba de carga. | **Por medir.** No hay cotización, consumo, indexación ni prueba de carga. |
| Latencia y disponibilidad (10 %) | **Por medir.** La espera de 750 ms es simulada y no es una métrica de rendimiento. | **Por medir.** No hay llamadas reales ni mediciones p50/p95. | **Por medir.** No hay recuperación ni llamadas reales que medir. |
| Mantenibilidad (10 %) | **Por medir.** Se conoce la estructura del código, pero no se midió esfuerzo de actualización u operación. | **Por medir.** No se evaluó prompts, versionamiento, monitoreo o soporte. | **Por medir.** No se evaluó indexación, versionamiento documental, monitoreo o soporte. |
| **Resultado ponderado** | **No calculado** | **No calculado** | **No calculado** |

**Conclusión permitida con la evidencia actual:** existe una línea base local implementada, pero su desempeño actual sigue por medir. No hay datos suficientes para afirmar que una alternativa sea mejor, más barata, más rápida, más privada o de mayor calidad. **No se selecciona ninguna API ni proveedor.** El cumplimiento de herramientas/agentes y servidor MCP es un requisito habilitante del macro reto, no un elemento opcional ni compensable con otros puntajes.

### 3.4 Protocolo para completar la matriz

Antes de puntuar, cada propuesta debe incluir el diseño de herramientas/agentes y del servidor MCP exigidos por el macro reto. La voz puede evaluarse aparte porque es el único componente opcional.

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
| Herramientas/agentes y MCP | No implementados en la arquitectura actual. Son requisitos obligatorios del macro reto y, por tanto, una brecha prioritaria; no se documentan como opcionales. |
| Voz | Único elemento indicado como opcional en el macro reto; no se evaluó en esta revisión. |
| Backend de negocio | No se identificó base de datos, autenticación, función de servidor o API propia para responder el chat. El shell SSR de TanStack Start no cambia esta conclusión. |
| Despliegue | Vista previa de Lovable; no validada en producción. No se ejecutó ninguna acción de publicación. |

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
- [x] Incorporar una prueba automatizada para comparar las 35 filas y precios de ambas representaciones; su ejecución no fue revalidada en esta revisión.
- [x] Implementar reglas para productos, preguntas frecuentes, identidad y fallback.
- [x] Mostrar advertencia de IA, recomendación de privacidad, fuentes y opciones de escalamiento.
- [x] Mantener las conversaciones sin persistencia en la implementación actual, según la lectura del código.
- [x] Contar con archivos de pruebas para casos seleccionados; el reporte histórico de 14 pruebas aprobadas no fue revalidado hoy.
- [x] Documentar el flujo UX, las decisiones responsables y una matriz sin resultados inventados.

#### Requisitos obligatorios del macro reto todavía pendientes

- [ ] Implementar y documentar las herramientas/agentes exigidos por el macro reto.
- [ ] Implementar y documentar el servidor MCP exigido por el macro reto, incluyendo su evaluación de seguridad y operación.

#### Validación y evolución todavía pendiente

- [ ] Realizar pruebas de usabilidad con usuarios representativos y registrar hallazgos.
- [ ] Completar revisión de accesibilidad, dispositivos y navegadores.
- [ ] Definir gobierno de actualización y vigencia del catálogo.
- [ ] Completar revisión de privacidad, terceros, hosting y WhatsApp.
- [ ] Implantar las medidas pendientes para datos personales, no solo la advertencia.
- [ ] Medir calidad, trazabilidad, privacidad, costo, latencia y mantenibilidad de cada alternativa.
- [ ] Completar la matriz con evidencias y decidir si se justifica cambiar la arquitectura.
- [ ] Seleccionar proveedor únicamente si la evaluación y los riesgos lo justifican.
- [ ] Verificar operación y disponibilidad del escalamiento humano.
- [ ] Confirmar o ejecutar un despliegue controlado cuando exista aprobación; no se hizo en esta revisión.
- [ ] Definir monitoreo, incidentes, reversa y mantenimiento para una eventual operación pública.

#### Elemento opcional

- [ ] **Voz (opcional):** decidir si aporta valor y, solo en ese caso, definir su alcance y evaluación.

### 5.2 Plan por fases

| Fase | Objetivo | Entregable/evidencia esperada | Estado al corte |
| --- | --- | --- | --- |
| **1. Descubrimiento y prototipo UX** | Hacer recorrible el flujo principal y explicitar su alcance. | Flujo documentado y prototipo en vista previa de Lovable; no validado en producción. | En curso: se revisaron archivos y vista previa; faltan pruebas con usuarios y auditoría UX. |
| **2. Uso responsable** | Reducir daños previsibles y dejar trazabilidad de decisiones. | Registro de decisiones, riesgos, responsables y controles. | En curso: decisiones documentadas; varias medidas siguen pendientes. |
| **3. Evaluación técnica comparativa** | Comparar reglas, LLM con contexto y LLM con RAG sin sesgo de proveedor, incluyendo en todas el diseño obligatorio de herramientas/agentes y servidor MCP. | Dataset común, diseño de herramientas/agentes y MCP, resultados crudos, matriz ponderada y acta de decisión. | En curso: criterios y pesos definidos; herramientas/agentes, MCP y todas las mediciones comparativas pendientes. |
| **4. Implementación requerida y piloto controlado** | Incorporar herramientas/agentes y un servidor MCP, y probar la alternativa aprobada con alcance y riesgo limitados. | Servidor MCP y herramientas/agentes implementados, criterios de salida, monitoreo, revisión humana y reversa. | Pendiente y obligatorio para el macro reto; no implica por sí solo adoptar un LLM. |
| **5. Operación y mejora continua** | Mantener catálogo, seguridad, accesibilidad y calidad. | Responsables, calendario de revisión, incidentes y métricas periódicas. | Pendiente. |

El paso entre fases debe depender de evidencia y aprobación, no de la disponibilidad comercial de una API. Las herramientas/agentes y el servidor MCP son obligatorios; la voz es el único elemento opcional.

---

## 6. Nota sobre Moodle T2.2

**Verificado en Moodle en esta revisión:** en la página visible solo aparecen las **Semanas 1, 2 y 3**; no se muestra una **Semana 4**. El cuestionario **T2.2 está finalizado con calificación 9/10**. Además, el **resumen de tareas del curso no lista una entrega separada de IA T2.2**.

Esta nota no crea una Semana 4 ni una entrega separada, no atribuye requisitos no visibles y no modifica la calificación. Si posteriormente aparecen instrucciones adicionales en Moodle, deberán revisarse antes de ampliar el alcance.

---

## 7. Alcance de verificación y bloqueos actuales

### 7.1 Verificación realizada en esta revisión

- Se observó el **editor y la vista previa incorporada de Lovable** y se leyeron archivos del repositorio. La evidencia corresponde a la **vista previa de Lovable; no validada en producción**.
- Se verificó directamente en **Moodle** lo consignado en la sección 6: Semanas 1–3 visibles, ausencia de Semana 4, cuestionario T2.2 finalizado con 9/10 y ausencia de una entrega separada de IA T2.2 en el resumen de tareas.
- **No se ejecutó Vitest, no se usó `http://localhost:8080` y no se hicieron pruebas manuales de consulta, recarga, persistencia o hidratación durante esta revisión.**
- **Reporte histórico separado:** el historial de Lovable del **24 de noviembre** reportó **14 pruebas aprobadas**. Es un reporte previo **no revalidado hoy**, no un resultado de esta revisión.
- No se ejecutó una publicación.

### 7.2 Trabajo bloqueado o pendiente de insumos

| Pendiente | Qué falta para avanzar |
| --- | --- |
| Herramientas/agentes obligatorios | Diseño, implementación, documentación y evaluación de las herramientas/agentes exigidos por el macro reto. |
| Servidor MCP obligatorio | Diseño, implementación, documentación y evaluación de seguridad y operación del servidor MCP exigido; su ausencia actual es una brecha, no una opción. |
| Resultados comparativos de proveedores | Implementaciones o pruebas controladas, cotizaciones, configuración de privacidad y mediciones reales; no se deben sustituir con supuestos. |
| Selección de arquitectura/proveedor | Completar la matriz y una revisión de riesgos. Actualmente no hay base para seleccionar una API. |
| Validación de experiencia real | Participantes, guion de prueba y registro de hallazgos. |
| Validación de despliegue público | Una decisión/autorización de publicación y una comprobación del entorno publicado. Esta revisión no publicó la app. |
| Verificación operativa del asesor | Confirmación del equipo responsable, horarios y protocolo de atención. |
| Requisitos de una posible Semana 4 | Que sean visibles o se suministren las instrucciones; se verificó en Moodle en esta revisión que solo aparecen las Semanas 1–3. |

**Cierre:** este es un **borrador de evidencias y brechas; no es constancia de entrega ni expediente final del macro reto**. El repositorio contiene un prototipo por reglas, observado en vista previa de Lovable y no validado en producción. Todavía faltan herramientas/agentes y un servidor MCP obligatorios, una comparación empírica de proveedores y evidencia suficiente para declarar terminado el macro reto.
