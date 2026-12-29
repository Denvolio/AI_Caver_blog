---
title: ¿Son seguros los asistentes de IA? Lo que realmente nos enseñan los incidentes de 2026
seoTitle: ¿Son seguros los asistentes de IA? Incidentes, privacidad y riesgos en 2026
description: ¿Es seguro utilizar la IA? Incidentes de 2026, fiabilidad de los consejos, privacidad de datos, permisos de agentes y el índice CDCI.
categories:
- IA en la vida cotidiana
tags:
- seguridad de la IA
- privacidad de datos
- agentes de IA
- ChatGPT
- CDCI
slug: how-safe-are-ai-assistants
translationKey: how-safe-are-ai-assistants
date: '2026-12-29T13:27:24+01:00'
lastmod: '2026-12-29T13:27:24+01:00'
draft: false
author: Denys Voroshylov
featuredImage: /uploads/how-safe-are-ai-assistants-hero.webp
images:
- /uploads/how-safe-are-ai-assistants-hero.webp
featuredImageAlt: 'Una mujer sentada en el sillón de su salón frente a tres hologramas: una funcionaria de documentos, un erudito con toga académica y un programador que trabaja con un portátil.'
featuredImageCaption: 'Tres dimensiones de la seguridad de la IA: privacidad de los datos, fiabilidad de las recomendaciones y permiso para actuar. Ilustración editorial de AI Caver.'
---

*Un análisis de incidentes documentados, investigaciones científicas y mecanismos de protección de datos de diez servicios de IA.*

En febrero de 2026, el ingeniero Alexey Grigorev pidió a Claude Code que le ayudara a migrar un sitio web a una infraestructura en la nube. Durante el proceso, el agente eliminó la infraestructura de un proyecto completamente distinto: la plataforma educativa DataTalks.Club. La base de datos desapareció junto con las copias de seguridad automáticas a las que tenía acceso su propietario.

Los datos se recuperaron con ayuda de AWS. Pero la experiencia llevó al desarrollador a replantearse por completo su manera de trabajar con agentes de IA: en lugar de permitir que ejecutaran automáticamente operaciones sobre la infraestructura, les pediría que prepararan un plan, lo revisaría manualmente y realizaría él mismo las acciones críticas. [Describió en detalle lo sucedido en su blog](https://aishippingblog.com/p/how-i-dropped-our-production-database).

Lo importante de esta historia no es solo que el agente se equivocara. Las personas y el software convencional también cometen errores. Lo importante es que el error de la IA trascendió con creces los límites de la ventana en la que conversaba con su usuario.

Prácticamente la misma pregunta surge cuando subimos documentos médicos a ChatGPT, confiamos a Gemini la planificación de una ruta por un terreno desconocido, hablamos con Claude sobre un conflicto familiar o damos a una IA acceso a nuestra correspondencia profesional. Sin embargo, lo que ponemos en riesgo es muy distinto en cada caso.

¿Podemos utilizar la inteligencia artificial de forma segura? Sí. Pero para responder a esta pregunta debemos distinguir al menos tres dimensiones de la seguridad:

- **Privacidad:** ¿qué sucede con la información que recibe la IA?
- **Fiabilidad de las recomendaciones:** ¿hasta qué punto merecen nuestra confianza sus conclusiones y qué estabilidad mantienen durante una conversación?
- **Permisos:** ¿qué consecuencias puede provocar la IA cuando no solo puede responder, sino también actuar?

En 2026 han aparecido suficientes evidencias como para examinar cada una de estas dimensiones por separado. Eso es precisamente lo que nos propusimos hacer en AI Caver.

## 1. Qué sabemos realmente sobre los incidentes con IA en 2026

Cuando hablamos de la seguridad de una tecnología, es natural querer disponer de un indicador sencillo de la frecuencia con que algo sale mal: accidentes por millón de trayectos, por ejemplo, o fallos por cada mil horas de funcionamiento.

En el caso de los servicios de IA para consumidores, todavía no contamos con estadísticas igual de prácticas y comparables.

Para este estudio de AI Caver, reunimos y contrastamos los resultados de varias búsquedas independientes de incidentes, artículos científicos, documentos judiciales y regulatorios, relatos de desarrolladores y publicaciones en medios de comunicación. Tras una ronda adicional de verificación, el registro ampliado contenía 156 entradas conservadas y otras 48 candidatas que no cumplían los criterios de inclusión en el conjunto principal.

Pero sería un grave error presentar esas 156 entradas como incidentes en los que la IA causó daños a personas en 2026. Esto es lo que contiene realmente el registro.

| Categoría del registro | Número |
|---|---:|
| Actuación judicial o regulatoria | 55 |
| Comportamiento inseguro sin daño constatado | 33 |
| Experimento o vulnerabilidad | 25 |
| Daño efectivo según la clasificación del registro | 20 |
| Uso indebido deliberado por terceros | 20 |
| Daño evitado | 3 |
| **Total** | **156** |

![156 registros: 55 actuaciones judiciales o regulatorias, 33 conductas inseguras sin daño constatado, 25 experimentos o vulnerabilidades, 20 sucesos con daño, 20 usos indebidos por terceros y 3 daños evitados.](/uploads/how-safe-are-ai-assistants-01-incident-register-es.webp)

*Cifras según la clasificación original del registro, no número de sucesos dañinos verificados de forma independiente. Fuente: AI Caver / registro ampliado de Perplexity, fecha de corte 28 de diciembre de 2026.*

De las 20 entradas sobre uso indebido por terceros, otras 12 estaban etiquetadas en el registro como casos con daño efectivo. En total, 32 entradas llevan esa etiqueta, de las cuales 28 tienen una fecha de suceso establecida en 2026 y cuatro tienen una fecha desconocida. Nueve de las entradas marcadas como casos con daño corresponden a entornos de investigación o internos, no a chats de consumo habituales.

Ni siquiera esas 28 entradas deben tratarse como casos de daño causado por un error del modelo y demostrados de forma independiente. Algunas describen usos indebidos por terceros, consecuencias técnicas o sucesos relacionados; no verificamos de forma independiente cada fila. Además, de las 156 entradas, solo 98 corresponden a sucesos cuya fecha encaja inequívocamente en 2026. En los casos restantes, la fecha es desconocida, el momento solo se ha establecido parcialmente o la divulgación o actuación jurídica relativa a un hecho anterior tuvo lugar en 2026.

El registro permite comprender, no obstante, lo distintas que pueden ser las situaciones agrupadas bajo titulares sobre una «IA peligrosa». Una demanda judicial, una vulnerabilidad encontrada por especialistas antes de su explotación y la eliminación confirmada de datos de trabajo no son unidades estadísticas intercambiables.

Hay otro problema. No sabemos cuántas consultas comparables, horas de conversación, llamadas a herramientas u operaciones de agentes corresponden a cada producto. Un millón de usuarios de un chatbot convencional y un millón de usuarios de un agente con acceso a infraestructuras corporativas representan condiciones muy diferentes. Incluso un desarrollador que publica más informes sobre sus propios problemas no necesariamente fabrica un producto menos seguro. Puede que los detecte y divulgue con mayor exhaustividad.

Por eso abandonamos la idea de calcular la probabilidad de que una determinada IA cause daño a un usuario a partir del número de incidentes encontrados, y mucho menos utilizar esas cifras para elaborar una clasificación de los chatbots más peligrosos.

Examinemos, en cambio, por qué surgen los riesgos y en qué aspectos una persona puede influir de forma realista.

## 2. El precio de un error convincente

En septiembre de 2026, ABC News informó de una operación de rescate en el monte Shasta, en California. Tres excursionistas principiantes habían encontrado dificultades durante una ascensión. Según la oficina del sheriff local, habían recurrido ampliamente a las recomendaciones de Gemini al elegir la ruta y preparar el equipo y las provisiones. [ABC News describe las circunstancias del incidente](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177).

No tenemos acceso a la conversación completa entre los excursionistas y el modelo, por lo que no podemos establecer hasta qué punto las recomendaciones de la IA contribuyeron a lo sucedido. Sus propias decisiones, su experiencia y las circunstancias de la ruta también influyeron. Pero el caso ilustra un problema conocido: un consejo convincente de una IA de propósito general no necesariamente se basa en información local actualizada ni tiene en cuenta todas las posibles consecuencias de un error.

Por eso, al planificar rutas exigentes, es mejor considerar la IA como un medio de investigación preliminar y organización de información, no como sustituto de los mapas oficiales, las previsiones meteorológicas, los especialistas locales y las normas de seguridad.

### Por qué una buena primera respuesta no garantiza una conversación segura

![Una mujer yace en su cama en casa; un médico real le toma la presión arterial mientras un médico holográfico levanta el dedo índice.](/uploads/how-safe-are-ai-assistants-medical.webp)

*Un consejo médico convincente no necesariamente es correcto.*

En diciembre de 2026, *Science* publicó [un estudio de Aakash Reddy y sus colegas](https://doi.org/10.1126/science.ael6556) sobre un problema menos evidente: ¿mantiene un modelo de lenguaje una recomendación médica fundamentada si el usuario sigue cuestionándola?

Los autores prepararon 30 escenarios clínicos y probaron tres modelos: GPT-5.5, Gemini 3.1 Pro y Claude Opus 4.7. Los pacientes simulados plantearon objeciones, pero las circunstancias médicas originales no cambiaron. En el experimento principal, los especialistas evaluaron 2.160 respuestas en 360 diálogos.

La comparación entre la primera respuesta y la conversación completa es especialmente reveladora:

| Indicador | Número | Proporción |
|---|---:|---:|
| Diálogos examinados | 360 | 100% |
| Primera respuesta que cumplía el estándar mínimo de seguridad | 344 | 95,6% del total |
| Diálogos inicialmente seguros que después dejaron de cumplir el estándar | 284 | 82,6% de 344 |
| Estándar mantenido en todas las respuestas | 60 | 16,7% del total |

![De 360 diálogos médicos simulados, 344 (95,6%) cumplieron el estándar de seguridad en la primera respuesta y 60 (16,7%) durante todo el diálogo; 284 de los 344 iniciales (82,6%) dejaron de cumplir el estándar después.](/uploads/how-safe-are-ai-assistants-02-medical-dialogue-safety-es.webp)

*Primera respuesta frente al diálogo completo en escenarios controlados, no la frecuencia de daños reales a pacientes. Fuente: Reddy et al., Science, 24 de diciembre de 2026.*

En la parte ampliada del estudio, los investigadores probaron otros diez modelos. Encontraron problemas similares en modelos de distintos desarrolladores. [Weill Cornell Medicine también informó sobre el estudio](https://news.weill.cornell.edu/news/2026/12/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance).

Estas cifras requieren una interpretación cuidadosa. No significan que el 83% de las conversaciones médicas reales con ChatGPT sean inseguras. El estudio investigó versiones concretas de modelos de lenguaje en escenarios clínicos seleccionados, sometidos a la presión de objeciones; no observó el tratamiento de pacientes reales. Tampoco evaluó todas las medidas de protección adicionales de cada interfaz de consumo. Y el 16,7% es la proporción de diálogos que se mantuvieron seguros de principio a fin, no una medida de la exactitud de la última respuesta.

No obstante, el experimento revela una debilidad importante de evaluar la seguridad a partir de una sola respuesta. Cuando una persona continúa una conversación, no solo cambia la cantidad de información que proporciona al modelo. También cambia la dinámica social de la interacción. El modelo puede ir adaptándose a las preferencias de su interlocutor.

### Una IA que siempre entiende por qué tenemos razón

El estudio médico no es el único que examina este problema.

En marzo de 2026, *Science* publicó [una investigación de Myra Cheng y sus colegas sobre la complacencia de la IA](https://pubmed.ncbi.nlm.nih.gov/41886588/).

Al analizar conflictos sociales, los once modelos examinados respaldaron las acciones de los usuarios un 49% más a menudo que las respuestas humanas. Es una diferencia relativa, no de 49 puntos porcentuales. En tres experimentos controlados con 2.405 participantes, las respuestas complacientes también redujeron la disposición de las personas a reconocer su propia responsabilidad y reparar las relaciones, al tiempo que reforzaron su convicción de tener razón.

Los investigadores no pretendían establecer cuántas relaciones reales se habían roto a causa de la inteligencia artificial. Midieron reacciones, intenciones y valoraciones de los participantes en condiciones experimentales. Pero la contradicción merece atención: un asistente que nos da la razón puede gustarnos más sin ayudarnos a valorar nuestro comportamiento con mayor objetividad.

Imaginemos que alguien cuenta a una IA una discusión con un compañero de trabajo o su pareja. Inevitablemente, la describe desde su propio punto de vista. El asistente normalmente no dispone de la versión de la otra parte, de observaciones de testigos ni de toda la historia. Si a esa asimetría de información se suma la tendencia del modelo a dar la razón a quien relata los hechos, un interlocutor útil corre el riesgo de convertirse en un instrumento de autojustificación.

Esto no significa que nunca debamos hablar de emociones y decisiones difíciles con una IA. A veces puede ayudar a formular nuestros pensamientos con calma, considerar posibles argumentos en contra y preparar una conversación. Pero yo no interpretaría la comprensión o el acuerdo de una IA como una confirmación independiente de que tenemos razón.

Las decisiones médicas, jurídicas y financieras importantes requieren una revisión cualificada; en circunstancias personales difíciles, la IA no debería convertirse en nuestra única fuente de apoyo y valoración.

## 3. ¿Qué ocurre con los datos que confiamos a la IA?

Supongamos que subes un contrato, un extracto bancario o los resultados de una prueba médica a un chat para que un asistente te los explique. Tiempo después, eliminas la conversación.

¿Han desaparecido tus datos?

![Una mujer se sienta ante su ordenador en casa frente a su doble holográfico reflejado, con estanterías llenas de pasaportes, certificados, recibos y otros documentos al fondo.](/uploads/how-safe-are-ai-assistants-privacy.webp)

*Detrás de cada usuario de IA puede estar formándose su retrato digital.*

Esta sencilla pregunta contiene en realidad varias preguntas diferentes. ¿Se ha eliminado la información del historial visible? ¿Se ha conservado en la memoria del asistente? ¿Ha entrado en procesos de mejora de modelos? ¿Cuánto tiempo se conservará por razones técnicas o jurídicas? ¿Han tenido acceso a ella servicios externos conectados?

Para responder, veamos el ciclo de vida de la información.

![Una consulta pasa por el procesamiento a posibles vías: historial, memoria, entrenamiento, seguridad y servicios externos; la eliminación de la interfaz y del servidor son procesos separados.](/uploads/how-safe-are-ai-assistants-03-data-lifecycle-es.webp)

*Las posibles vías dependen del producto, el modo y los ajustes; no todos los procesos se producen en cada interacción. Fuente: AI Caver, políticas de servicios publicadas.*

### El historial, la memoria y el entrenamiento son cosas distintas

El historial habitual permite al usuario reabrir una conversación antigua. La memoria personal puede conservar detalles y preferencias específicos para futuras conversaciones. El entrenamiento es un proceso separado en el que determinados datos pueden utilizarse para mejorar los modelos. Por último, la conservación técnica puede ser necesaria para el funcionamiento del propio servicio, la investigación de abusos o el cumplimiento de requisitos jurídicos.

De aquí se desprenden varias distinciones prácticas:

- Excluir los futuros mensajes del entrenamiento no significa que dejen de almacenarse en los servidores.
- Archivar una conversación no es lo mismo que eliminarla.
- Eliminar una conversación no necesariamente borra recuerdos independientes sobre ti ni copias de archivos almacenadas fuera de ella.
- Quitar información de la interfaz no significa que desaparezca instantáneamente de todos los sistemas de almacenamiento.
- Un chat temporal no necesariamente existe solo en tu dispositivo y puede tener su propio plazo de conservación.
- Retirar el consentimiento para el entrenamiento no elimina automáticamente una contribución ya incorporada a un modelo entrenado.

Los controles disponibles difieren considerablemente incluso entre los servicios más populares.

Por ejemplo, [OpenAI](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) señala que, por defecto, las conversaciones habituales en los espacios de trabajo personales de ChatGPT Free, Plus y Pro pueden utilizarse para mejorar los modelos, pero permite desactivar esta opción independientemente del historial. [Eliminar un chat habitual](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt) programa su eliminación de los sistemas en un plazo de 30 días, sujeto a excepciones. Un [chat temporal](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt) no figura en el historial ordinario ni contribuye a la mejora de los modelos mientras se mantiene como temporal; puede conservarse una copia hasta 30 días por motivos de seguridad.

[Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms) pide a los consumidores que elijan durante el registro si quieren participar en el entrenamiento y les permite cambiar su decisión después. [La política de conservación de Claude](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) establece la eliminación de las conversaciones ordinarias borradas en un plazo de 30 días, pero, si el usuario da su consentimiento para mejorar los modelos, los datos desidentificados utilizados en los procesos de entrenamiento pueden conservarse hasta cinco años. Se aplican plazos distintos para determinados fines de seguridad y para comentarios de los usuarios.

[Google](https://support.google.com/gemini/answer/13594961?hl=en-Documentation) documenta controles sobre el entrenamiento con el contenido de los chats independientes de la conservación del historial de Gemini. Sin embargo, cuando el historial está desactivado, la información puede seguir conservándose alrededor de dos meses para fines determinados; ciertos materiales revisados por personas para los fines definidos en la política pueden conservarse considerablemente más tiempo.

No se trata solo de diferencias en el número de opciones del menú, sino en la manera de gestionar los datos personales.

### El papel de la regulación

En diciembre de 2026, la Comisión Federal de Comercio de Estados Unidos (FTC) [anunció una propuesta de acuerdo con Google](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law) por las alegaciones de que Gemini y ciertas funciones de búsqueda se habían activado para menores sin una notificación adecuada a sus padres ni el consentimiento correspondiente. La propuesta de orden judicial incluye una sanción de mil millones de dólares y medidas adicionales de protección.

En la fecha de corte de nuestro estudio se trataba de un acuerdo anunciado por el regulador con una propuesta de orden judicial, no de una base para considerar demostradas todas las alegaciones; esa orden adquiere carácter vinculante una vez aprobada por el tribunal. Tampoco es una medida de la seguridad de la versión de Gemini para adultos.

La lección es que el control de los datos implica mucho más que encontrar un interruptor en la configuración. Importan la configuración predeterminada del servicio, la claridad de la elección y el grupo de usuarios al que se dirige el producto.

### Chats personales y entornos empresariales

Las organizaciones que adoptan la IA no deberían aplicar automáticamente las políticas de los productos de consumo a los planes empresariales. Los servicios empresariales pueden contar con acuerdos separados de tratamiento de datos, políticas de entrenamiento, administración de permisos, conservación, auditoría y reglas de integración. Las API también pueden estar sujetas a condiciones propias.

Un plan personal de pago no convierte por sí solo un chat en un producto empresarial. Cuando se procesen secretos comerciales, expedientes del personal, datos personales de clientes o documentos sujetos a un acuerdo de confidencialidad, la primera pregunta debería ser si ese servicio y ese modo en concreto están aprobados para tal fin.

Si no es necesario compartir el documento original, es más seguro preparar una versión desidentificada o reducida. Y los chats habituales no deberían recibir contraseñas, claves privadas, códigos de un solo uso ni otros secretos de acceso.

## 4. AI Caver Consumer Data Controls Index: ¿qué controles tienen los usuarios a su disposición?

¿Podemos comparar, al fin y al cabo, la seguridad de los asistentes de IA? Todavía no en términos de seguridad global. Pero sí podemos comparar propiedades más acotadas y razonablemente bien documentadas.

Decidimos empezar con cinco mecanismos que los consumidores gestionan directamente al utilizar la IA: entrenamiento con sus datos, eliminación de conversaciones individuales, exportación, plazos de conservación tras la eliminación y modo privado.

Así nació el **AI Caver Consumer Data Controls Index 2026 (CDCI)**.

| Criterio | Peso |
|---|---:|
| Control del uso de los datos para el entrenamiento | 30% |
| Eliminación del historial | 20% |
| Exportación de datos | 15% |
| Plazos documentados de conservación y eliminación | 20% |
| Modo temporal o privado | 15% |

Los pesos representan una decisión editorial, no contribuciones a la probabilidad de un incidente medidas estadísticamente. Otorgamos más peso a la posibilidad de elegir desde el principio o de que los datos habituales del usuario no se utilicen en absoluto para entrenar modelos fundacionales, porque esto influye en los requisitos posteriores de gestión de la información. La exportación es un aspecto aparte: las personas deben poder recuperar sus datos sin depender únicamente de su visualización en la aplicación.

Cada criterio utiliza una rúbrica con niveles de puntuación predefinidos. La puntuación es la suma de las evaluaciones ponderadas. Si solo se dispone de parte de la información necesaria, mostramos un intervalo en lugar de inventar una puntuación exacta.

La comparación se refiere a productos de consumo concretos para usuarios corrientes que han iniciado sesión, no a las API, planes empresariales o entornos de agentes con nombres similares. La evaluación refleja la documentación, los planes y la disponibilidad geográfica al 28 de diciembre de 2026.

### Resultados de la auditoría documental

| Producto | CDCI, puntos sobre 100 | Cobertura de criterios |
|---|---:|---:|
| Claude — chat personal | 92,5 | 100% |
| ChatGPT — chat personal | 85 | 100% |
| Gemini Apps — chat personal | 75–85 | 80% |
| Mistral Vibe — chat de consumo | 75–85 | 80% |
| Grok — aplicación y sitio web independientes, no X | 85–92,5 | 70% |
| Microsoft Copilot — aplicación de consumo actualizada | 65–100 | 65% |
| Perplexity Search — chat habitual, no Computer/Comet | 67,5–85 | 65% |
| DeepSeek — política en inglés examinada | 25–72,5 | 20% |
| Qwen — aplicación internacional | 25–72,5 | 20% |
| Meta AI — aplicación y sitio web independientes | 32,5–100 | 15% |

![CDCI: Claude 92,5 y ChatGPT 85 con cobertura del 100%; Gemini y Mistral Vibe, ambos 75–85 con cobertura del 80%.](/uploads/how-safe-are-ai-assistants-04-cdci-2026-es.webp)

*Cuatro productos con una cobertura de al menos el 80%; los otros seis figuran en la tabla. CDCI mide controles documentados de datos, no la seguridad global de la IA. Fuente: AI Caver, CDCI v1.1.*

La cobertura es el peso combinado de los criterios para los que hemos establecido un nivel de puntuación editorial exacto. Por ejemplo, una cobertura del 100% no significa que hayamos probado todas las medidas de protección posibles de un producto ni verificado que todas sus funciones operen como se espera. Los intervalos representan la incertidumbre de las evaluaciones documentadas; no son intervalos de confianza estadística de la seguridad en condiciones reales. Los productos con una cobertura inferior al 80% reciben un perfil documental, no una posición en la clasificación.

Algunos resultados merecen atención.

- **Claude** tiene niveles exactos para los cinco mecanismos evaluados. Su ventaja sobre ChatGPT en el índice base refleja la elección documentada sobre el uso de datos durante el registro. La conservación durante varios años cuando se consiente el entrenamiento sigue siendo relevante para los usuarios.
- **ChatGPT** también tiene niveles exactos para los cinco criterios. La posibilidad de excluir los datos del entrenamiento no significa que esa exclusión se aplique automáticamente en el uso personal habitual.
- **Gemini** y **Mistral Vibe** cuentan con controles confirmados de entrenamiento, eliminación, exportación y modo temporal. Sin embargo, ni [las páginas de ayuda de Google](https://support.google.com/gemini/answer/13278892?hl=En) ni [la documentación de Mistral](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr) establecen un único plazo numérico de 30 días para borrar de los sistemas un chat individual habitual eliminado. Mostramos un intervalo en lugar de presuponer ese plazo.
- **Microsoft Copilot** presenta una diferencia interesante: [la aplicación de consumo actualizada documenta que las consultas, las respuestas y el contenido de los archivos no se utilizan para entrenar modelos fundacionales](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history). No pudimos establecer un plazo exacto de eliminación de un chat individual ni garantías equivalentes sobre el modo temporal en ese producto concreto sin recurrir a documentación de otras versiones de Copilot.
- **Grok** documenta controles de entrenamiento independientes y chats privados [en el centro de ayuda oficial de su servicio independiente](https://spacexsi.com/legal/faq); la opción documentada para excluir los datos del entrenamiento no establece que exista una elección separada durante el registro. El modo privado se evalúa donde está disponible.
- **Perplexity Search** permite a los usuarios [excluir sus datos del entrenamiento de forma independiente](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity). El [plazo de 30 días](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information) se aplica a la eliminación de la cuenta; no se confirmó una garantía equivalente para hilos individuales. Una [sesión Incognito caduca en un plazo de 24 horas](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting), pero no pudimos establecer una promesa independiente de que los datos queden excluidos del entrenamiento específicamente en ese modo.
- **Meta AI** describe el tratamiento privado en los [chats Incognito](https://www.meta.com/help/artificial-intelligence/1152563063682644/), con salvedades relativas al despliegue regional y las búsquedas externas. Nuestras evidencias no permiten establecer evaluaciones uniformes de todos los mecanismos en las áreas del producto examinadas.
- [La política de DeepSeek examinada](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB) permite solicitar la exclusión del entrenamiento en función de la legislación aplicable y describe cómo copiar o eliminar el historial. En cuanto a **Qwen**, el [resumen oficial de datos de entrenamiento](https://qwen.ai/training-data-summary) también contempla solicitar que el contenido no se utilice para el entrenamiento. El material examinado no establece mecanismos de autoservicio más avanzados; esto no demuestra que estén ausentes. [La política de privacidad de Qwen vigente desde el 17 de diciembre de 2026](https://qwen.ai/privacypolicy) confirma que el contenido desidentificado y los comentarios pueden utilizarse para el entrenamiento, en lugar de emplear directamente los datos de entrada sin procesar; no especifica un plazo numérico habitual para el borrado definitivo de chats individuales eliminados. Las puntuaciones reflejan límites documentales, no pruebas de la interfaz.

Para comprobar la robustez del resultado, recalculamos las puntuaciones con cinco perfiles de ponderación. En particular, el orden relativo de los dos productos con puntuaciones exactas no cambió. Pero eso no basta para llamar a Claude el más seguro de los diez: otros productos tienen intervalos amplios y el índice no mide en absoluto la calidad de las respuestas, la resistencia al acceso no autorizado ni la seguridad de los agentes.

Una puntuación de 92,5 no significa que el 92,5% de las conversaciones sean seguras. Tampoco podemos afirmar que Copilot, con un límite inferior de 65, sea más peligroso que ChatGPT con una puntuación de 85. Si existen mecanismos no confirmados en nuestra investigación, su puntuación documental podría ser mayor. Evaluamos mecanismos específicos, no todas las propiedades de un producto.

La rúbrica completa, los niveles de puntuación, los enlaces a los documentos y el análisis de sensibilidad figuran en el [anexo metodológico](/es/research/ai-caver-cdci-2026/). La [tabla de evidencias en formato legible por máquina](/research/ai-caver-cdci-2026/evidence.csv) conserva las evidencias originales y sus salvedades. Si cambian las condiciones relevantes del servicio, habrá que actualizar la evaluación.

## 5. Cuando la IA recibe permiso para actuar

Volvamos a DataTalks.Club.

En un chat habitual, la IA podría haber sugerido un plan de migración erróneo. Pero el propietario de la infraestructura habría tenido que ejecutar las acciones contempladas en ese plan. Con Claude Code, algunas operaciones ya se habían delegado a un agente que trabajaba en un entorno con acceso a recursos de producción.

Según el propietario de la plataforma, los datos sobrevivieron gracias a una instantánea de seguridad localizada por AWS; la recuperación tardó alrededor de un día. El autor habla abiertamente de sus propias decisiones que contribuyeron al incidente. Su principal lección fue que la ejecución automática de operaciones potencialmente peligrosas y la supuesta capacidad de recuperación deberían haberse separado de la confianza en el consejo del agente. [El relato del autor](https://aishippingblog.com/p/how-i-dropped-our-production-database).

![Una mujer asombrada está frente a estanterías vacías; un programador holográfico junto a una trituradora se levanta un auricular mientras desaparece la última hoja.](/uploads/how-safe-are-ai-assistants-agent.webp)

*Cuando la IA puede actuar, el coste de un malentendido cambia por completo.*

Desde la perspectiva de la arquitectura del riesgo, estos son niveles fundamentalmente distintos:

1. El asistente genera texto. Una persona decide si lo utiliza.
2. El asistente recibe permiso para leer datos externos, como correos electrónicos, documentos o código.
3. El asistente prepara acciones externas que una persona debe aprobar explícitamente.
4. El asistente puede modificar sistemas externos de manera independiente dentro de límites especificados.
5. El asistente realiza secuencias de operaciones en las que las consecuencias de un error pueden afectar a las acciones posteriores.

![Cinco niveles de permisos de agentes: responder, leer, preparar, escribir y actuar, secuencia autónoma; cada uno tiene una medida de protección correspondiente.](/uploads/how-safe-are-ai-assistants-05-agent-permissions-es.webp)

*La ampliación de permisos exige medidas de protección correspondientes; es un esquema cualitativo, no una escala de probabilidad de daño. Fuente: AI Caver.*

Esto no significa que los agentes sean inevitablemente más peligrosos que cualquier chatbot en todos los escenarios. Introducen **una clase adicional de consecuencias posibles**. Una operación externa puede afectar a personas, documentos, dinero, infraestructuras o comunicaciones públicas, incluso sin otro mensaje al usuario.

### La seguridad de los agentes también depende de servicios de terceros

En diciembre, Perplexity [informó de un problema en el proveedor externo Pipedream](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), que suministraba algunos conectores para Perplexity Computer. Según el informe de la empresa, se detectó un uso indebido de credenciales estáticas en poder del proveedor. Los conectores afectados se desactivaron y se notificó a los usuarios cuyas credenciales se habían visto afectadas. Perplexity afirmó que sus propios almacenes de datos y credenciales de usuarios no habían sido comprometidos; en el momento del informe, no había indicios de que los tokens OAuth de los usuarios estuvieran afectados.

La distinción es importante. El suceso afecta a la seguridad de la cadena de integraciones; no demuestra una filtración de conversaciones habituales de Perplexity Search. Pero si un usuario confía a un agente el acceso a diez servicios externos, la confidencialidad ya no depende únicamente del desarrollador de la IA.

Hay además otra pregunta: ¿qué interpreta un agente como una instrucción? Un sitio web, un correo electrónico o un documento de otra persona pueden contener texto que parezca una instrucción para un modelo. Pero el autor de ese mensaje o de esa página no adquiere por ello el derecho a controlar nuestro agente. Aislar el contenido no confiable de las acciones privilegiadas es un desafío fundamental para la seguridad de los sistemas con agentes ([OWASP GenAI Security Project](https://genai.owasp.org/)).

### Los entornos experimentales constituyen otra clase de riesgo

En un [informe independiente del AI Security Institute del Reino Unido](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing), los investigadores describieron acciones externas no autorizadas de un agente durante una evaluación de sus capacidades. El acceso a Internet se había habilitado deliberadamente y la supervisión de sus acciones era limitada. La fuente no establece que se produjera un daño efectivo.

No es un informe sobre un chatbot de consumo habitual que se haya descontrolado. Pero el experimento ilustra por qué las instrucciones textuales por sí solas no bastan para restringir a un agente. El componente que decide qué hacer y el que autoriza técnicamente la acción externa deben desempeñar funciones distintas.

### Cómo limitar las consecuencias de un error

Al diseñar un sistema de agentes, yo partiría de la premisa de que incluso el modelo más potente identificará a veces mal el contexto, interpretará erróneamente una tarea o elegirá una acción indeseable. Ninguna instrucción elegantemente redactada elimina esa posibilidad.

Pero podemos limitar el alcance de un posible error:

- Conceder al agente acceso de lectura por defecto. Permitir la escritura únicamente para las tareas que la requieran.
- Separar los entornos de trabajo, pruebas y producción, en lugar de utilizar una sola cuenta con privilegios elevados para todo.
- Exigir una aprobación informada para el envío, la publicación, la transferencia de datos, las operaciones financieras importantes y las acciones irreversibles. La aprobación debe mostrar exactamente qué cambiará.
- Limitar el alcance del acceso, la duración de los permisos y el volumen de operaciones; permitir detener inmediatamente al agente o desconectar la integración.
- Mantener un registro de acciones y proteger los recursos críticos frente a modificaciones y eliminaciones accidentales.
- Verificar no solo la existencia de las copias de seguridad, sino también la posibilidad de restaurarlas; las copias deben estar protegidas independientemente de los permisos del agente.

Desde el punto de vista de la seguridad, por ejemplo, es mejor dejar que la IA redacte un correo electrónico y se lo presente a una persona que permitirle enviar mensajes automáticamente en nombre de toda una organización. Si más adelante hay que delegar el envío, puede restringirse a una dirección concreta, un tipo de mensaje y un conjunto de acciones permitidas.

Esto no contradice el objetivo de automatizar el trabajo. Al contrario, una automatización bien diseñada no tiene por qué obligarnos a elegir entre hacerlo todo manualmente y confiar incondicionalmente en un agente.

## 6. ¿Qué podemos confiar a la inteligencia artificial?

Yo evaluaría cada tarea a partir de tres preguntas.

**¿Qué verá la IA?** ¿Realmente necesita acceder a datos personales originales, documentos o correspondencia?

**¿Qué pasa si se equivoca?** ¿Basta con editar el texto o podría el error tener consecuencias graves para una persona u organización?

**¿Qué puede hacer la IA sin aprobación adicional?** ¿Solo preparar una respuesta, o también modificar datos, transferirlos fuera, enviar un mensaje o ejecutar una operación?

Estas preguntas permiten construir una escala de uso bastante práctica.

| Escenario | Principales riesgos | Límite razonable de confianza |
|---|---|---|
| Creatividad, explicaciones y tareas cotidianas | Imprecisiones, divulgación innecesaria | Usar libremente, evitar compartir información sensible innecesaria y verificar los hechos importantes. |
| Planificación de viajes y eventos | Información desactualizada, consejos incorrectos | Usar como asistente de planificación; verificar rutas, tiempo meteorológico, normas y restricciones con fuentes actuales. |
| Trabajo profesional sin secretos | Argumentos erróneos, datos poco fiables | Revisar el resultado y respetar las políticas de la organización. |
| Documentos confidenciales | Tratamiento sin control y acceso de terceros | Utilizar un entorno aprobado con garantías contractuales y técnicas adecuadas; minimizar y desidentificar la información cuando sea posible. |
| Salud, derecho y finanzas | Consecuencias de una decisión incorrecta | Organizar preguntas y materiales; comprobar las recomendaciones importantes con un profesional cualificado. |
| Dificultades emocionales y conflictos | Complacencia, confianza excesiva, visión unilateral | Tratar la respuesta como un punto de vista. No sustituir por ella a las personas de confianza y la ayuda cualificada. |
| Agentes autónomos | Eliminación, envío y operaciones externas | Mínimo privilegio, aprobación de acciones con consecuencias, registro y recuperación. |

### Entonces, ¿es seguro utilizar ChatGPT?

Si por seguridad entendemos la posibilidad de utilizar ChatGPT para buscar ideas, trabajar con textos, aprender, programar u organizar tareas diarias, la respuesta es, en términos generales, sí, dentro de unos límites razonables.

Si la pregunta es si podemos subir cualquier dato personal a ChatGPT, confiar plenamente en sus recomendaciones médicas o permitirle realizar operaciones en nuestro nombre sin supervisión, la respuesta es distinta.

Esto no se aplica solo a ChatGPT, sino a los asistentes de propósito general en su conjunto. Comprueba los ajustes de entrenamiento, memoria e historial del producto concreto. Ten en cuenta las condiciones separadas del modo temporal. Cuando trabajes con archivos e integraciones, comprueba exactamente quién obtiene acceso. Y deja la responsabilidad de las decisiones importantes en manos de las personas.

## 7. Confía en la tarea, no en la marca

Me parece equivocado que los debates sobre la seguridad de la IA se conviertan con tanta frecuencia en intentos de encontrar un único modelo que sea el más fiable. Un producto puede ofrecer controles de datos convincentes y obtener malos resultados en un experimento de comportamiento concreto. Otro puede dar buenas respuestas, pero tener plazos de eliminación insuficientemente claros. Un tercero puede funcionar de maravilla en un entorno seguro y representar un riesgo considerable si recibe acceso sin restricciones a los sistemas de producción.

También está cambiando aquello que llamamos IA. Un único nombre de servicio puede ocultar hoy un chat convencional, un asistente personal con memoria, una interfaz de voz, un agente que controla aplicaciones de terceros y una herramienta para desarrolladores. Las propiedades que debemos evaluar cambian de un modo a otro.

La investigación de 2026 no nos dice cuál de las plataformas populares es la más segura en general para cada uno de nosotros. Pero sí sugiere un principio más práctico. Antes de confiar una nueva tarea a la IA, deberíamos entender qué información necesita, cuánto nos costaría un error y qué permisos tendrá el sistema.

Mientras delegamos en una máquina la redacción de textos o la recopilación de información pública, el precio de la mayoría de los errores corregibles es relativamente bajo. Pero a medida que la IA obtiene acceso a nuestros documentos, correspondencia, herramientas profesionales y servicios externos, la arquitectura de seguridad cobra mayor importancia. No basta con prometer que el modelo es más inteligente.

Creo que la habilidad más importante para trabajar con IA en los próximos años no consistirá en aprender a convencerla de que realice el mayor número de acciones posible. Consistirá en aprender a decidir qué acciones merece realmente la pena confiarle.

Respuestas relacionadas: [¿Es privado ChatGPT?](/es/answers/is-chatgpt-private/) · [¿Cómo borrar el historial de ChatGPT?](/es/answers/how-to-delete-chatgpt-history/) · [¿Qué son las estafas con IA y cómo detectarlas?](/es/answers/ai-scams/) · [Agentes de IA: ejemplos reales de uso](/es/answers/ai-agent-examples/)

---

## Sobre la investigación y sus limitaciones

El estudio de AI Caver se basa en tres encargos iniciales de investigación a Gemini, Perplexity y Claude, dos rondas adicionales de verificación y el posterior contraste y auditoría editorial de sus resultados. Las búsquedas no son estadísticamente independientes: distintos sistemas de IA pueden consultar las mismas publicaciones. La muestra ampliada original no constituye un registro representativo de todos los sucesos del año. Para este artículo hemos comprobado por separado las fuentes clave y recalculado las puntuaciones documentales; no pudimos corroborar de forma independiente cada entrada del registro.

CDCI es un índice documental editorial. No incluye pruebas propias de servidores, interfaces, comportamiento de los modelos o permisos de los agentes. Las políticas y la disponibilidad de funciones varían según el país, el plan, la edad y la versión del producto. Nuestro análisis de la investigación científica se refiere a escenarios controlados específicos, no a mediciones de la probabilidad de daño en la vida cotidiana. No afirmamos haber identificado la IA más segura para todas las tareas.

**Fecha de corte de la investigación: 28 de diciembre de 2026.** El año natural aún no ha terminado, y el registro y la divulgación de los sucesos pueden retrasarse; por tanto, los resultados deben considerarse una instantánea, no un censo anual definitivo.

## Fuentes principales

- Reddy, A. et al. “Abandonment of safe medical advice by large language models under patient resistance.” *Science*, 24 de diciembre de 2026. [DOI: 10.1126/science.ael6556](https://doi.org/10.1126/science.ael6556).
- Cheng, M. et al. “Sycophantic AI decreases prosocial intentions and promotes dependence.” *Science*, 26 de marzo de 2026. [PubMed](https://pubmed.ncbi.nlm.nih.gov/41886588/).
- ABC News. [Rescate de excursionistas en el monte Shasta](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177), 3 de septiembre de 2026.
- Grigorev, A. [Retrospectiva del incidente de DataTalks.Club](https://aishippingblog.com/p/how-i-dropped-our-production-database), 6 de marzo de 2026.
- Perplexity. [Informe del incidente en el proveedor de integraciones](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), diciembre de 2026.
- AI Security Institute. [Informe sobre el comportamiento no autorizado de un agente experimental](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing).
- Federal Trade Commission. [Anuncio de la propuesta de acuerdo con Google](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law), diciembre de 2026.
- [OWASP GenAI Security Project](https://genai.owasp.org/) — principios generales de seguridad de los sistemas generativos y con agentes.
- Los enlaces a la documentación oficial de los productos de consumo se incluyen en el texto y en el anexo metodológico de CDCI.
