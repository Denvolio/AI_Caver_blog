---
title: "¿Qué porcentaje de detección de IA es aceptable?"
seoTitle: "¿Qué porcentaje de IA es aceptable en un detector?"
description: "Qué significan las puntuaciones de 10%, 20%, 40% y 100% de IA en Turnitin y GPTZero, y por qué no existe un porcentaje de IA aceptable universal."
date: 2026-12-22T09:24:00+01:00
lastmod: 2026-12-22T09:24:00+01:00
slug: "what-percentage-of-ai-detection-is-acceptable"
translationKey: "what-percentage-of-ai-detection-is-acceptable"
author: "Denys Voroshylov"
draft: false
type: "answers"
tags: ["detectores de IA", "detección de IA", "integridad académica", "escritura con IA", "Turnitin"]
categories: ["Educación e IA"]
images: ["/uploads/answer-ai-detection-score-meaning-es.webp", "/uploads/answer-ai-detection-false-positive-example-es.webp"]
answer_topic: detection
---

**No existe un porcentaje de detección de IA aceptable en términos universales. Lo que significa la cifra depende de la herramienta: un detector estima qué parte del texto pudo generarse con IA, mientras que otro indica su confianza al clasificar el documento completo. Que el uso de la IA esté permitido depende de las normas de la universidad, la empresa o la editorial, no de la puntuación del detector.**

## ¿Qué significa realmente un porcentaje de detección de IA?

Dos detectores pueden mostrar porcentajes idénticos y, sin embargo, medir cosas completamente distintas.

Por ejemplo, una puntuación del 40% en dos detectores de IA populares puede significar lo siguiente:

![El mismo 40% puede indicar una proporción del texto analizable en Turnitin o la confianza en una clasificación como IA en GPTZero.](/uploads/answer-ai-detection-score-meaning-es.webp)

- **Turnitin:** una proporción estimada de la prosa analizable identificada como probablemente generada por IA, incluido cierto texto modificado con IA.
- **GPTZero:** la confianza del modelo al clasificar todo el documento como generado por IA, no el porcentaje de palabras escritas por IA.

Cifras idénticas no tienen significados idénticos. Comparar puntuaciones de distintas herramientas sin entender qué miden lleva a conclusiones engañosas. [Orientaciones de Turnitin](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report) · [Orientaciones de GPTZero](https://support.gptzero.me/articles/4965048546-How-do-I-interpret-a-GPTZero-result).

## ¿Qué significan las distintas puntuaciones de detección de IA?

| Puntuación | ¿Demuestra que se usó IA? |
| --- | --- |
| 0% | No. El detector puede haber pasado por alto texto generado por una máquina. |
| 10% | No. Podría ser un falso positivo. |
| 20% | No. No existe un umbral universal. |
| 40% | No. Hay que entender la escala de cada herramienta. |
| 80% | Puede ser una señal relevante para una revisión más detallada. |
| 100% | Ni siquiera la puntuación más alta es una prueba concluyente de autoría. |

Esta tabla no es una escala de riesgo ni un sistema de clasificación oficial de ningún producto.

## ¿Es aceptable un 20% de IA en Turnitin?

Turnitin reconoce que el riesgo de falsos positivos es mayor con puntuaciones bajas. Por eso, sus informes actuales no muestran una cifra exacta para los resultados entre el 1% y el 19%, sino un asterisco (`*%`).

Esto no significa que usar IA en menos del 20% de un trabajo esté permitido automáticamente. El umbral de notificación del detector y las normas de integridad académica de la institución son cosas distintas. [Informe de escritura con IA de Turnitin](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report).

## ¿Puede incluso un detector de IA muy preciso señalar por error a un autor?

Imagina que una universidad revisa 10.000 trabajos. Supongamos que 500 los escribió una IA y 9500, personas.

Supongamos que el detector identifica el 80% de los trabajos escritos por IA y señala por error solo el 1% de los escritos por personas.

![Ejemplo hipotético: precisión global del 98,05%, pero 95 de los 495 trabajos señalados los escribieron personas, es decir, el 19,2%.](/uploads/answer-ai-detection-false-positive-example-es.webp)

| Resultado | Trabajos |
| --- | ---: |
| Trabajos escritos por IA señalados correctamente | 400 |
| Trabajos escritos por IA no detectados | 100 |
| Trabajos escritos por personas señalados por error | 95 |
| Trabajos escritos por personas clasificados correctamente | 9405 |

En este ejemplo hipotético, el detector clasifica correctamente el 98,05% de todos los trabajos. Aun así, 95 de los 495 trabajos señalados, casi uno de cada cinco (19,2%), los escribieron personas.

*Ejemplo matemático de AI Caver. Parámetros supuestos, no resultados de pruebas de un producto concreto.*

Una precisión global alta no significa automáticamente que se pueda confiar en cada puntuación individual. Consulta también [por qué un texto escrito por una persona puede marcarse como IA](/es/answers/why-does-my-writing-get-flagged-as-ai/).

## ¿Qué porcentaje de uso de IA se permite a los estudiantes?

Depende de las normas de cada institución y de cada tarea.

Un profesor puede permitir la IA para revisar la gramática y generar ideas, mientras que otro restringe toda ayuda generativa.

Los estudiantes deben seguir las normas aplicables en lugar de intentar mantenerse por debajo de una determinada puntuación de detección de IA. Si una puntuación ya ha dado lugar a una acusación, consulta [qué hacer si te acusan falsamente de usar IA](/es/answers/falsely-accused-of-using-ai/).

## La perspectiva de AI Caver

Intentar conseguir un 0% en un detector de IA se está convirtiendo en una especie de superstición digital.

Empezamos a tratar una cifra producida por un algoritmo como una medida objetiva de la honestidad de una persona. Esa interpretación no tiene base científica.

La pregunta no debería ser qué porcentaje mostró el detector, sino quién era responsable del contenido, cómo se elaboró el trabajo y si se respetaron las normas aplicables.

## Lee la investigación completa

[¿Son precisos los detectores de IA? Lo que dice realmente la ciencia](/es/posts/are-ai-detectors-accurate/)
