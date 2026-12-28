---
title: "¿Son precisos los detectores de IA? Lo que dice realmente la ciencia"
seoTitle: "¿Son precisos los detectores de IA? Evidencia, errores y límites"
date: 2026-12-21T09:30:00+01:00
lastmod: 2026-12-21T09:30:00+01:00
slug: "are-ai-detectors-accurate"
featuredImage: "/uploads/ai-detector-accuracy-hero.webp"
images: ["/uploads/ai-detector-accuracy-og.webp", "/uploads/ai-detector-accuracy-hero.webp"]
translationKey: "are-ai-detectors-accurate"
draft: false
tags: ["detectores de IA", "detección de IA", "educación superior", "integridad académica"]
categories: ["Educación e IA"]
author: "Denys Voroshylov"
description: "¿Qué tan precisos son los detectores de IA? Estudios sobre falsos positivos, autoría mixta y puntuaciones, y por qué la detección no prueba una falta."
---
Los detectores de IA han aprendido a reconocer bastante bien los textos generados por inteligencia artificial, al menos en algunos experimentos controlados. Aun así, todavía pueden confundir un texto humano con uno generado por una máquina, pasar por alto trabajos escritos íntegramente con IA y asignar puntuaciones contradictorias al mismo documento. La autoría mixta, cuando una persona y un sistema de IA han trabajado juntos en un texto, les resulta especialmente difícil. E incluso identificar correctamente la participación de la IA no demuestra que el autor haya infringido ninguna norma.

Esa es la paradoja de la detección de IA. Cuanto más usamos los modelos de lenguaje, más importa el origen de un texto. Sin embargo, cada vez está menos claro que podamos determinar ese origen simplemente subiendo un documento terminado a un sitio web y mirando un porcentaje en la pantalla.

En julio de 2026, la organización de investigación Epoch AI publicó un estudio sobre tres detectores de IA comerciales. Dos de ellos no cometieron ningún error de clasificación en 495 fragmentos escritos por personas. En otro experimento de ese mismo año, tres sistemas muy utilizados no lograron estimar correctamente el contenido de IA en ninguno de cuarenta trabajos académicos generados íntegramente con IA. Y en septiembre, el investigador Victor Angelier mostró cómo varios detectores asignaban puntuaciones de IA radicalmente distintas al mismo manuscrito escrito por una persona. [Epoch AI](https://epoch.ai/data-insights/ai-detectors-false-negatives) · [Van Vlasselaer et al.](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Angelier](https://link.springer.com/article/10.1007/s43681-026-01376-w)

¿Cómo conciliar estos resultados? ¿Puede un profesor, un editor o un empleador confiar en un detector de IA? ¿Y qué aprende exactamente cuando el detector devuelve una puntuación del 80%?

## ¿Son precisos los detectores de IA?

**No existe una única cifra de precisión para los detectores de IA.** Su rendimiento depende de la versión de la herramienta, del idioma, el género y la longitud del texto, del modelo que lo generó y de cualquier edición posterior. Algunos sistemas modernos funcionan excepcionalmente bien con determinados conjuntos de datos, pero bastante peor fuera de ellos. Para juzgar su fiabilidad, resulta más útil preguntar qué tipo de errores cometen y en qué condiciones que buscar un único porcentaje universal de precisión.

A principios de 2023, cuando las universidades apenas empezaban a comprender la magnitud de la adopción de ChatGPT, el panorama era bastante sombrío. En enero, OpenAI lanzó su propio clasificador de textos escritos con IA. En su conjunto de prueba en inglés, identificó solo el 26% de los textos escritos con IA y marcó por error el 9% de los escritos por personas. El 20 de julio, la empresa ya había retirado la herramienta por su baja precisión. Estas cifras procedían de la evaluación de la propia OpenAI, no de una prueba independiente. [OpenAI, 2023](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)

Ese mismo año, un equipo internacional dirigido por Debora Weber-Wulff comparó catorce herramientas de detección de IA. Los investigadores examinaron textos humanos y generados por máquinas, traducciones y material modificado. Su conclusión fue escéptica: las herramientas evaluadas no eran lo bastante fiables para distinguir con seguridad el origen de un texto. En particular, las modificaciones del texto original podían reducir el rendimiento de la clasificación. [Weber-Wulff et al., 2023](https://link.springer.com/article/10.1007/s40979-023-00146-z)

Pero sería un error extrapolar las conclusiones de 2023 al sector actual. En tres años han evolucionado tanto los modelos de lenguaje como las técnicas de detección. Han surgido clasificadores más sofisticados, y algunos han alcanzado una precisión impresionante en pruebas concretas.

### ¿Qué ha cambiado en 2026?

Se ve con especial claridad en el estudio de julio de Epoch AI. Los investigadores reunieron 495 fragmentos de 99 autores cuya obra era anterior a ChatGPT y generaron otros 594 textos con tres modelos de lenguaje actuales. Probaron Pangram, GPTZero y Originality.ai. Un detalle importante: los textos humanos abarcaban tres géneros: blogs, ficción y escritura científica. Cada fragmento tenía unas 500 palabras.

| Herramienta | Textos humanos marcados por error como IA | Textos de IA no detectados tras una instrucción directa | Textos de IA no detectados al imitar el estilo de un autor |
| --- | ---: | ---: | ---: |
| Pangram | 0 de 495 (0%) | 0 de 297 (0%) | 30 de 297 (10,10%) |
| GPTZero | 0 de 495 (0%) | 2 de 297 (0,67%) | 32 de 297 (10,77%) |
| Originality.ai | 19 de 495 (3,84%) | 1 de 297 (0,34%) | 53 de 297 (17,85%) |

*Fuente: [Epoch AI, 16 de julio de 2026](https://epoch.ai/data-insights/ai-detectors-false-negatives). Las versiones de las herramientas quedaron fijadas en el momento de la prueba; en los fragmentos escritos íntegramente con IA, un veredicto «mixto» se contó como error.*

![Prueba de Epoch AI: falsos positivos en textos humanos y textos de IA no detectados, generados con instrucción directa o imitando el estilo de un autor, en Pangram, GPTZero y Originality.ai.](/uploads/ai-detector-error-rates-epoch-ai-2026-es.webp "Fuente: <a href='https://epoch.ai/data-insights/ai-detectors-false-negatives'>Epoch AI, julio de 2026</a>")

Mira estas cifras desde la perspectiva de alguien que se plantea usar un detector de IA en su organización. La primera columna resulta tranquilizadora, y la segunda todavía más. Pero la tercera muestra cuánto depende el rendimiento de la detección del tipo de texto generado por máquina. E incluso estos resultados dicen poco sobre lo que ocurriría con traducciones, edición colaborativa, mensajes breves o textos de otro público profesional.

En un estudio publicado por la Vrije Universiteit Brussel en el verano de 2026, los investigadores probaron cuatro herramientas —Pangram, Turnitin, Copyleaks y GPTZero— con 160 documentos. El conjunto incluía trabajos escritos por personas, escritos con IA y dos categorías de trabajos híbridos. Los cuarenta trabajos escritos por personas obtuvieron puntuaciones dentro del rango que los investigadores habían definido para la escritura humana. Con los trabajos generados con IA, en cambio, el rendimiento fue mucho menos uniforme. [Van Vlasselaer et al., 2026](https://link.springer.com/article/10.1007/s40979-026-00226-w)

¿Por qué, entonces, un detector puede destacar en un estudio y fallar en otro? Porque no son dos mediciones de la misma propiedad física. Los investigadores usan textos distintos, definiciones distintas de lo que es una clasificación correcta y formas distintas de interpretar los resultados. Además, a menudo prueban generaciones diferentes del mismo producto.

Yo no usaría estos dos experimentos para clasificar los detectores de IA. Lo que me parece más interesante es que el progreso técnico es real, pero nuestras expectativas superan con mucho lo que demuestran las pruebas independientes. Buscamos una forma de determinar la autoría. Lo que tenemos es una forma de clasificar textos.

## ¿Cómo funcionan los detectores de IA?

**La mayoría de los detectores de IA analizan patrones estadísticos del texto terminado y evalúan cuánto se parece a ejemplos de escritura generada por máquinas que el sistema conoce.** No observan cómo se creó el documento. No saben qué palabras escribió el autor, cuáles sugirió la IA y cuáles aportó un editor.

Piensa en dos frases breves: «En un panorama tecnológico en rápida evolución, las empresas deben adaptarse a un entorno cambiante» y «El lunes abrimos el informe de ventas y nos dimos cuenta de que llevábamos tres meses equivocándonos en la previsión de la demanda». La primera podría aparecer en cientos de documentos corporativos, manuales y respuestas generadas. La segunda es más concreta: presenta una situación particular, una secuencia de hechos y un resultado. Pero cualquiera de las dos podría haberla escrito una persona o un modelo de lenguaje.

Los primeros detectores solían basarse en un concepto llamado perplejidad (perplexity), una medida de lo predecible que resulta una secuencia de palabras para un modelo de lenguaje. Cuanto más fácil es predecir el siguiente elemento del texto, menor es la perplejidad. Otro concepto popular, la «explosividad» (burstiness), se refería a la variación y la irregularidad de la escritura. Los clasificadores modernos pueden usar rasgos aprendidos mucho más complejos, aunque el funcionamiento interno de los sistemas comerciales suele conocerse solo a grandes rasgos.

Ahí está el problema. Si la buena escritura académica sigue ciertas convenciones y la escritura empresarial utiliza construcciones conocidas, algunos de los patrones resultantes pueden parecerse a los que ha aprendido un modelo generativo. Que los rasgos sean similares no implica un origen común.

### ¿En qué se diferencia la detección de IA de la detección de plagio?

Al comprobar coincidencias textuales, un programa puede mostrar un pasaje del documento junto a la publicación con la que coincide. Eso por sí solo no prueba un plagio —la coincidencia podría ser una cita correctamente atribuida—, pero quien revisa tiene algo concreto que investigar.

Un detector de IA, por lo general, no dispone de una fuente así. Estima la probabilidad o la proporción de contenido sospechoso de haber sido generado con IA. Un texto escrito íntegramente con IA también puede tener una puntuación de similitud nula: el modelo de lenguaje no tuvo por qué copiar el documento de otra persona.

La capacidad de establecer la autoría no se deriva automáticamente de la capacidad de medir propiedades estadísticas del texto. Es precisamente esta distinción entre la escritura observable y el proceso que la produjo, invisible para el detector, la que pone de relieve [el estudio de Victor Angelier](https://link.springer.com/article/10.1007/s43681-026-01376-w), publicado en AI & Ethics en septiembre de 2026.

## ¿Pueden equivocarse los detectores de IA?

**Sí. Los detectores de IA cometen dos tipos principales de errores: pueden marcar un texto humano como generado por máquina (un falso positivo) o no detectar un texto que sí fue generado por una máquina (un falso negativo).** Incluso una tasa de falsos positivos pequeña puede convertirse en un problema importante cuando el detector se usa a gran escala.

En 2023, la Universidad Vanderbilt decidió desactivar la función de detección de escritura con IA de Turnitin. Uno de sus argumentos no fue una estimación de la frecuencia con que los estudiantes usaban inteligencia artificial, sino una simple cuenta. Durante 2022, la universidad había enviado unos 75.000 trabajos a Turnitin. Con la tasa de falsos positivos del 1% anunciada en el lanzamiento de la función, ese volumen de revisiones podría haber producido unas 750 alertas erróneas, suponiendo que todos los trabajos fueran de autoría humana. No era un recuento de acusaciones falsas documentadas; la universidad usó un cálculo hipotético para ilustrar la posible magnitud del problema. [Vanderbilt University, 16 de agosto de 2023](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/)

El ejemplo importa porque, de forma intuitiva, interpretamos una tasa de error pequeña como una probabilidad pequeña de que el detector se equivoque en nuestro caso concreto. Son dos cantidades distintas.

### Por qué una tasa de falsos positivos del 1% no significa que el 99% de las acusaciones estén justificadas

Imagina una universidad que revisa 10.000 trabajos. Supongamos que el 5% fue escrito realmente con IA y el 95% restante por personas. Para simplificar, tratemos la autoría como algo binario y supongamos que el detector identifica el 80% de los textos escritos con IA y marca por error el 1% de los textos escritos por personas.

Esto es lo que obtenemos:

| Resultado de la revisión | Número de trabajos |
| --- | ---: |
| Trabajos de IA identificados correctamente | 400 |
| Trabajos de IA no detectados | 100 |
| Trabajos humanos marcados por error como IA | 95 |
| Trabajos humanos identificados correctamente | 9.405 |
| Total de trabajos marcados como escritos con IA | 495 |

Entre los documentos marcados, casi uno de cada cinco lo había escrito en realidad una persona: 95 de 495, es decir, el 19,2%. Y, sin embargo, en nuestro modelo hipotético el detector clasificó correctamente el 98,05% de todos los trabajos. Estas dos cifras —un 98% de precisión global y alrededor de un 19% de alertas erróneas entre los trabajos sospechosos— son perfectamente compatibles.

Si solo el 1% de los trabajos se hubiera generado con IA, el mismo detector marcaría correctamente 80 trabajos de IA y marcaría por error 99 trabajos humanos. Dicho de otro modo, la mayoría de los documentos marcados serían de autoría humana.

*Este es un ejemplo matemático ilustrativo elaborado por AI Caver, no datos empíricos sobre un producto o una universidad concretos. Ninguna de las alertas, por sí sola, demuestra una falta.*

![En una revisión hipotética de 10.000 trabajos, 400 trabajos de IA se marcan correctamente y 95 trabajos humanos por error, de modo que el 19,2% de todas las alertas son falsas.](/uploads/ai-detector-false-positive-paradox-es.webp "Ejemplo hipotético calculado por AI Caver, no un resultado medido.")

Aquí hay un matiz importante para docentes y empleadores. Para entender qué significa un resultado positivo, necesitamos al menos una idea aproximada de lo frecuente que es el fenómeno que buscamos y de lo bien que funciona la herramienta con el tipo concreto de texto que se examina. Conocer solo la tasa de falsos positivos no basta.

Estas condiciones suelen faltar en la publicidad. Quien compra ve un porcentaje de precisión, pero no siempre puede deducir de él el riesgo de error entre los documentos marcados. Y son precisamente los documentos marcados, no la muestra completa, los que con más probabilidad acabarán siendo objeto de una investigación posterior.

## ¿Por qué los detectores de IA marcan textos escritos por personas?

**Un texto humano puede compartir las mismas propiedades estadísticas que un clasificador asocia con el texto generado por máquinas.** Esto es especialmente relevante en los géneros formales, en la escritura en una lengua que no es la materna y en los textos editados profesionalmente. Sin embargo, no podemos suponer que todo detector moderno discrimine a un grupo concreto de autores ni que un estilo de escritura determinado produzca necesariamente falsos positivos.

Como autor de una publicación en inglés cuyo editor no es hablante nativo de inglés, esta cuestión me interesa especialmente. ¿En qué momento el esfuerzo por escribir de forma más clara, precisa y gramaticalmente correcta se convierte, para un algoritmo, en una señal de autoría artificial?

### ¿Qué sabemos sobre el sesgo contra los hablantes no nativos de inglés?

En 2023, un equipo de investigación dirigido por Weixin Liang probó siete detectores con 91 redacciones del examen TOEFL y 88 redacciones de estudiantes estadounidenses de octavo grado. La tasa media de falsos positivos en el primer grupo fue del 61,3%. Las siete herramientas clasificaron erróneamente, todas a la vez, casi una quinta parte de las redacciones del TOEFL. Los investigadores encontraron una asociación entre estos resultados y la mayor previsibilidad del vocabulario de esos trabajos. [Liang et al., Patterns, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)

Es una prueba sólida de que existía un problema en la muestra analizada. Pero el resultado no debe generalizarse a todos los hablantes no nativos, y mucho menos a las versiones actuales de las siete herramientas comerciales. Los grupos se diferenciaban en algo más que su lengua materna. Y los propios detectores han cambiado considerablemente desde entonces.

En cambio, en el estudio de Van Vlasselaer de 2026, ninguna de las cuatro herramientas clasificó como generado con IA ninguno de los cuarenta trabajos de control escritos por personas, según los rangos de puntuación definidos en el estudio. Esto no invalida los hallazgos de 2023. Demuestra que la magnitud del sesgo no es constante y que la muestra, el género, los criterios de clasificación y la generación del detector importan mucho.

### ¿Qué ocurre cuando un profesional edita un texto escrito por una persona?

En 2026, Hyeonchu Park y sus colegas presentaron en EMNLP un artículo que, en mi opinión, merece especial atención. Contaban con un conjunto de datos inusualmente grande: 135.389 pares de manuscritos científicos, formados por los documentos originales y sus versiones en inglés editadas profesionalmente. Esto les permitió comparar textos con la misma autoría y el mismo contenido, pero con características lingüísticas distintas.

Los investigadores evaluaron trece detectores. Algunos asignaron puntuaciones de IA más altas después de las revisiones editoriales, y otros, más bajas. El hallazgo clave es que los cambios editoriales pueden afectar a las puntuaciones de detección de IA con independencia de que cambie la autoría. No se trata de una clasificación de las versiones actuales de GPTZero, Turnitin u otros productos comerciales; el estudio abarcó clasificadores concretos y sus conclusiones no pueden extenderse automáticamente a cualquier servicio. [Park, Jeong & Kim, EMNLP Industry Track, 2026](https://aclanthology.org/2026.emnlp-industry.109/)

Imagina a una investigadora en Polonia que escribe un artículo en inglés y luego lo envía a un servicio de edición académica. El editor corrige la gramática, unifica la terminología y suaviza las torpezas de estilo. Después, un documento cuya autoría no ha cambiado podría recibir una puntuación estadística distinta. Si una universidad o una revista se basa solo en esa puntuación, ¿qué está midiendo exactamente: el uso de IA o el cambio de estilo lingüístico?

Con Grammarly, la traducción automática y otras herramientas de edición, la cuestión se complica todavía más. Aquí puede haber realmente ayuda de una máquina, pero adopta formas muy distintas. Corregir una errata, traducir una frase que escribiste tú y generar una sección entera a partir de una sola instrucción son actividades diferentes. Un detector no siempre puede distinguirlas a partir del resultado final. Evaluar el riesgo también exige prestar atención a la política de cada organización: estas actividades no están permitidas en la misma medida en todas partes.

## ¿Pueden los detectores de IA detectar textos escritos en parte con IA?

**Algunos detectores pueden estimar la proporción de material generado por máquinas en un documento mixto, pero la precisión de esas estimaciones varía mucho.** Incluso cuando un sistema identifica la participación de la IA, no necesariamente determina su alcance, su naturaleza ni su importancia para la autoría. Comparar resultados se vuelve especialmente difícil cuando las herramientas usan escalas distintas.

Muchas conversaciones sobre detectores de IA todavía parten de una visión del mundo bastante simplista. Está el estudiante que escribe un trabajo por su cuenta y el estudiante que pulsa un botón en ChatGPT y entrega el resultado. Para esos dos escenarios podemos imaginar un clasificador con dos etiquetas: humano e IA. En la práctica, sin embargo, entre ambos hay todo un espectro.

Una estudiante pide a un modelo que le explique una teoría difícil, elabora un esquema y escribe el trabajo por su cuenta. Otro pide a un modelo de lenguaje que revise el orden lógico de sus argumentos. Una tercera traduce su propio trabajo al inglés. Un cuarto entrega a la IA, para que los edite, párrafos que escribió a mano. Una quinta pide a la IA un borrador preliminar y reelabora por su cuenta todo el capítulo. Un sexto entrega un documento generado casi sin cambios.

El profesor puede permitir algunas de estas actividades y prohibir otras. Pero las seis implican formas distintas de ayuda de la IA que un único porcentaje apenas puede explicar.

En su experimento con 160 trabajos, los investigadores de la Vrije Universiteit Brussel dividieron los textos académicos en cuatro grupos: escritos íntegramente por personas, generados íntegramente por máquinas, híbridos e híbridos con revisiones estilísticas adicionales hechas con IA. Cada grupo contenía cuarenta documentos. Un detalle importante: los trabajos generados íntegramente por máquinas se crearon con el modo Deep Research de ChatGPT en mayo de 2025, mientras que para los híbridos se usó GPT-4o. Los autores precisaron la descripción del modelo en una corrección publicada en octubre de 2026. [Estudio](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Corrección](https://link.springer.com/article/10.1007/s40979-026-00236-8)

| Herramienta | Íntegramente con IA | Híbrido | Híbrido con revisiones adicionales de IA |
| --- | ---: | ---: | ---: |
| Pangram | 65% | 92,5% | 92,5% |
| Turnitin | 0% | 60% | 50% |
| Copyleaks | 0% | 30% | 22,5% |
| GPTZero | 0% | 0% | 2,5% |

*Precisión estricta según la definición de este estudio, no una medida estándar de detección de cualquier participación de la IA. Un resultado se consideró estrictamente correcto cuando caía dentro del rango definido para la proporción real de contenido de IA. Un cero no significa que la herramienta nunca marcara un solo pasaje generado con IA.*

![Precisión estricta de cuatro detectores en trabajos académicos escritos íntegramente con IA, híbridos e híbridos revisados con IA en el estudio de Van Vlasselaer de 2026.](/uploads/ai-detectors-mixed-authorship-accuracy-es.webp "Fuente: <a href='https://link.springer.com/article/10.1007/s40979-026-00226-w'>Van Vlasselaer et al., 2026</a>")

Curiosamente, en este experimento Pangram clasificó mejor los trabajos híbridos que los escritos íntegramente con IA. Puede parecer inesperado, pero las dos categorías no solo diferían en la cantidad de contenido generado por máquina: se usaron modelos distintos para producirlas. De esta tabla no podemos concluir que los documentos mixtos sean, en general, más fáciles de identificar.

Otro estudio de 2026, de Jonathan Karr y sus colegas, plantea una pregunta diferente: ¿pueden los detectores distinguir la ayuda de la IA en la edición lingüística de la generación completa de un texto? En un experimento controlado con resúmenes científicos, los investigadores comprobaron que los detectores marcaban con frecuencia trabajos tras una edición automática limitada. También observaron tasas de detección considerablemente más bajas en otros materiales modificados. Se trata de una prepublicación que usa aproximaciones experimentales de la ayuda permitida, no de estadísticas sobre faltas reales de estudiantes. Aun así, ilustra por qué la participación de la IA y la falta académica no pueden reducirse a una sola métrica. [Karr et al., 2026](https://arxiv.org/abs/2608.11256)

### ¿Qué ocurre cuando llega una nueva generación de modelos de lenguaje?

Un detector entrenado para reconocer determinados conjuntos de textos se enfrenta a un nuevo reto cuando cambian las características de la escritura generada por máquinas. En su revisión de octubre, la organización británica Jisc citó un ejemplo de la investigación de Ren y sus colegas: poco después del lanzamiento de GPT-5.4 en marzo de 2026, Pangram detectó solo el 34% de los textos de ese modelo en el experimento correspondiente. Una actualización del detector en mayo resolvió el problema. [Jisc, octubre de 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Imagina que tu universidad lleva meses usando el mismo servicio, confiando en los excelentes resultados de las pruebas del año anterior. Entonces sale una nueva versión de un modelo de lenguaje popular, pero nadie cambia la rutina de revisión establecida. Un profesor sigue viendo la cifra habitual en la interfaz, aunque las propiedades estadísticas de los nuevos textos puedan haber cambiado. Es posible que no reciba ningún aviso de que todavía no se conoce el rendimiento de la herramienta con ese tipo de textos.

La pregunta ya no es qué detector es hoy el más preciso. Es con qué rapidez descubrirá una organización que sus pruebas previas de precisión ya no se aplican a la nueva situación.

## ¿Qué significa la puntuación de un detector de IA?

**Un porcentaje en un detector de IA puede representar una proporción estimada de material generado por máquinas o la confianza del clasificador sobre el documento en su conjunto. Son cantidades distintas, y ninguna de ellas puede interpretarse automáticamente como la probabilidad de que el autor haya cometido una falta.** La definición depende del servicio y de la versión de su modelo.

Por ejemplo, cuando un trabajo obtiene un 60% en Turnitin, significa la proporción estimada de prosa analizable que la herramienta identificó como probablemente generada por máquina. No es necesariamente el 60% del trabajo completo en sentido literal, porque no todos los elementos se incluyen en el contenido analizado. GPTZero, en cambio, describe en su documentación su puntuación general como una estimación de la probabilidad de autoría artificial, y no como un porcentaje de palabras escritas por una máquina. [Turnitin: cómo interpretar el informe](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report) · [GPTZero: cómo interpretar los resultados](https://support.gptzero.me/articles/4965048546-How-do-I-interpret-a-GPTZero-result)

Originality.ai es un ejemplo especialmente interesante. En versiones anteriores, su puntuación general reflejaba la confianza del modelo en su clasificación. En la versión 5.0, presentada públicamente en diciembre de 2026, la empresa pasó a estimar la composición del documento: contenido humano, generado por máquina y mixto. El propio desarrollador subraya que las puntuaciones antiguas y las nuevas deben interpretarse de forma distinta. [Originality.ai: presentación de la versión 5.0](https://originality.ai/blog/introducing-originality-5-0-and-max)

Ahora piensa en lo que ocurre cuando abrimos varios servicios a la vez. En septiembre de 2026, un artículo en AI & Ethics describió una pequeña auditoría exploratoria en la que el mismo manuscrito escrito por una persona se analizó con varios detectores. Estos son algunos de los resultados registrados:

| Herramienta | Resultado mostrado |
| --- | --- |
| Winston AI | 0% humano |
| GPTZero | 42% IA; etiqueta general «Human Generated» |
| Herramienta E (sin nombre) | 34% IA |
| Copyleaks | 80,4% IA |
| Originality.ai | 81% Likely AI |

*Fuente: [Angelier, 2026, tabla 3 y auditoría del 30 de agosto](https://link.springer.com/article/10.1007/s43681-026-01376-w). Resultados históricos de interfaces concretas; los porcentajes no comparten una definición común y no deben promediarse.*

![Cinco resultados distintos de detección de IA para un mismo manuscrito escrito por una persona, incluido el veredicto «Human Generated» de GPTZero; las puntuaciones usan definiciones diferentes.](/uploads/ai-detectors-one-text-five-scores-es.webp "Fuente: <a href='https://link.springer.com/article/10.1007/s43681-026-01376-w'>Angelier, 2026</a>")

Esta auditoría no puede servir como prueba definitiva de cinco productos. Es demasiado pequeña. Pero ilustra por qué las cifras coincidentes o contradictorias de cinco detectores no deben tratarse como cinco pruebas independientes sobre la autoría. Los clasificadores pueden basarse en propiedades similares del texto y cometer errores correlacionados. Además, sus resultados pueden medir cosas distintas.

¿Podemos considerar que un trabajo está escrito con IA si una herramienta indica un 20%, un 40% o un 90%? Primero tenemos que saber qué significa el porcentaje en ese producto concreto, qué fiabilidad tiene la estimación y qué formas de ayuda podía usar el autor. Ninguna de estas puntuaciones fija un umbral universal a partir del cual la autoría se convierta en un hecho probado.

## ¿Puede usarse la detección de IA como prueba?

**Un resultado de detección de IA puede ser una señal más para una revisión posterior, pero no es lo bastante fiable como único fundamento de una acusación de uso indebido de la IA.** Una investigación rigurosa debe tener en cuenta las normas vigentes cuando se hizo el trabajo, el propio material, los registros de su preparación y la oportunidad del autor de explicar lo que ocurrió.

En febrero de 2026, la Universidad Estatal de Washington dejó de usar el software de detección de IA de Turnitin, aunque mantuvo la función de comprobación de similitud. En su explicación oficial, la universidad describió la escala de uso y expresó su preocupación por los falsos positivos. Solo en el otoño de 2024 se habían analizado con Turnitin 148.547 evaluaciones. Si todas hubieran sido de autoría humana, una tasa de falsos positivos del 1% habría producido unas 1.485 alertas erróneas. Es una ilustración de escala, no un número medido de estudiantes inocentes. [Washington State University](https://provost.wsu.edu/policies/artificial_intelligence/detecting-and-reporting-misconduct/)

Los propios desarrolladores recomiendan una distinción similar. Turnitin afirma que la puntuación no pretende ser por sí sola una respuesta definitiva: los docentes deben considerarla junto con otra información sobre el trabajo. En este punto importante, el proveedor comercial y los críticos de la herramienta coinciden, aunque valoren el algoritmo de forma distinta. [Turnitin](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report)

### Cuando la puntuación de un detector se convierte en una decisión disciplinaria

En noviembre de 2024, un profesor de la Universidad Adelphi acusó al estudiante Orion Newby de uso indebido de la IA, citando, entre otras cosas, una puntuación del 100% en Turnitin. El estudiante impugnó la acusación y llevó el asunto a los tribunales. El 28 de enero de 2026, un tribunal del estado de Nueva York anuló la decisión de la universidad y la sanción asociada, y ordenó a la universidad eliminar la anotación correspondiente de su expediente académico.

Es importante entender con precisión qué decidió el tribunal. Examinó los fundamentos de la decisión de la universidad y si esta había respetado sus propios procedimientos; no llevó a cabo una evaluación técnica independiente de todos los detectores de escritura con IA. Fue un caso concreto, no una prohibición general del uso de este tipo de herramientas. [Matter of Newby v. Adelphi University, 2026](https://www.nycourts.gov/reporter/3dseries/2026/2026_26021.htm)

Este conflicto no solo importa a los estudiantes. Autores, periodistas, investigadores o empleados pueden enfrentarse a un razonamiento similar si una puntuación de detección de IA pone en duda su integridad profesional. Por ahora, sin embargo, no hay pruebas fiables suficientes para estimar con qué frecuencia se producen acusaciones falsas en el mundo en cada uno de estos ámbitos. Un puñado de casos documentados no puede convertirse en estadísticas sobre todo el fenómeno.

![Diagrama: los detectores de IA examinan patrones del texto y producen una estimación; quien revisa necesita normas, borradores, registros de fuentes, historial de versiones y la explicación del autor.](/uploads/ai-detection-is-not-proof-of-authorship-es.webp "Diagrama: AI Caver.")

### ¿De qué otras formas se puede evaluar la autoría?

Ninguna de las alternativas ofrece garantías por sí sola. Sin embargo, combinar varias fuentes de información independientes puede mejorar sustancialmente la calidad de una decisión:

- El historial de versiones de un documento puede mostrar cómo se desarrolló el material.
- Los borradores, las notas de investigación y los cálculos intermedios revelan parte del proceso de trabajo.
- Comprobar las referencias y los datos de base puede ayudar a establecer el origen y la solidez de los argumentos con independencia de cómo se preparó el texto.
- Una conversación de fondo con el autor puede mostrar cuánto entiende del tema, aunque su calidad depende del idioma, del estrés y de la accesibilidad del procedimiento.
- Unas normas claras sobre la declaración del uso de IA establecen qué tipos de ayuda están permitidos y cuándo deben declararse.

Cada fuente tiene sus limitaciones. No todo el mundo usa un editor con historial de versiones automático, toma notas en papel o rinde igual de bien en una defensa oral. La ausencia de un tipo concreto de prueba no debe tomarse automáticamente como confirmación de que el trabajo es de otra autoría.

Aquí hay también una oportunidad para replantear la propia evaluación. Si un curso espera que los estudiantes no solo entreguen un trabajo final, sino que también expliquen su metodología, verifiquen sus fuentes y revisen sus conclusiones a partir de los comentarios recibidos, el profesor obtiene una visión mucho más clara de lo que el estudiante ha aprendido. Me parece un objetivo de la educación superior con más sentido que calcular la proporción de caracteres que una red neuronal podría haber sugerido.

Para ver de forma práctica cómo revisan las universidades una sospecha de uso de IA más allá de la puntuación del detector, consulta [¿Pueden las universidades detectar textos escritos con IA?](/es/answers/can-universities-detect-ai-written-work/).

## ¿Llegarán a ser fiables los detectores de IA?

**Las herramientas de detección seguirán mejorando, pero la investigación aún no ofrece una forma universal de establecer sin error el origen de un texto a partir únicamente del documento terminado.** A medida que la escritura humana y la generada por máquinas se vuelven estadísticamente más parecidas, la clasificación se hace más difícil. En algunas condiciones, distinguirlas puede seguir siendo posible si hay suficientes datos y persisten diferencias significativas entre ambas poblaciones.

Este problema tiene un aspecto fundamental. En su investigación, Vinu Sankar Sadasivan y sus colegas examinaron los límites teóricos de la detección de textos generados por máquinas. Sus conclusiones dependen de cuánto difieren las distribuciones de probabilidad de la escritura humana y la de las máquinas: cuanto más se parecen esas distribuciones, más baja el límite superior de la calidad de la clasificación. [Sadasivan et al.](https://arxiv.org/abs/2303.11156)

En ICML 2024, otro equipo de investigación, dirigido por Souradip Chakraborty, examinó la otra cara del problema: si las distribuciones no son idénticas, puede ser posible distinguirlas con datos suficientes. Esto no promete una revisión sin errores de una redacción concreta de un estudiante. Explica por qué los límites fundamentales no descartan detectores útiles y especializados. [Chakraborty et al., ICML 2024](https://proceedings.mlr.press/v235/chakraborty24a.html)

Un enfoque alternativo consiste en no adivinar después cómo se hizo un documento, sino registrar parte de su procedencia durante su creación. Entre estas tecnologías están las marcas de agua generativas que un modelo de lenguaje inserta en el texto y los registros criptográficos de la procedencia del material digital. Pueden proporcionar señales verificables si se dan las condiciones necesarias. Pero una marca de agua solo existe cuando el generador la introduce, y su ausencia no prueba la autoría humana. Los metadatos también pueden faltar, y su presencia no garantiza que lo que afirma el documento sea cierto. [Jisc, 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Quizá, con el tiempo, la verificación de la procedencia pase a formar parte de la infraestructura de creación de contenido digital, en lugar de ser un servicio independiente al que alguien sube un texto terminado. Pero incluso si aprendemos a registrar de forma fiable cada intervención editorial, quedará una pregunta: ¿qué intervenciones son aceptables y en qué medida cambian la autoría? No es solo una cuestión de ingeniería, sino de lo que acordemos colectivamente considerar aceptable.

La inteligencia artificial se está convirtiendo en una herramienta corriente del trabajo intelectual. Cada vez más, los textos que encontramos no son ni completamente humanos ni completamente generados por máquinas, sino productos de la interacción entre ambos. Por eso creo que la pregunta más importante para universidades, editoriales y empleadores no es, en el fondo, si podemos determinar el porcentaje de palabras sugeridas por una red neuronal.

Es si podemos determinar quién asume la responsabilidad de las ideas, las conclusiones y las consecuencias del trabajo publicado. Y ese es un problema mucho más complejo de lo que puede resolver un detector de IA moderno.

**Lecturas relacionadas:** qué sigue demostrando el trabajo de un estudiante cuando la IA puede ayudar a producirlo, en [El punto de inflexión de la educación superior: los trabajos de los estudiantes mejoran, pero el aprendizaje no](/es/posts/higher-education-ai-breaking-point/)

## Respuestas prácticas sobre la detección de IA

- [¿Por qué mi texto se marca como IA aunque lo haya escrito yo?](/es/answers/why-does-my-writing-get-flagged-as-ai/)
- [¿Qué porcentaje de detección de IA es aceptable?](/es/answers/what-percentage-of-ai-detection-is-acceptable/)
- [¿Te acusan falsamente de usar IA? Qué hacer.](/es/answers/falsely-accused-of-using-ai/)
- [¿Puede Turnitin detectar textos escritos con IA?](/es/answers/can-turnitin-detect-ai-writing/)
