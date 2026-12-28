---
title: ¿Puede Turnitin detectar textos escritos con IA?
seoTitle: ¿Puede Turnitin detectar ChatGPT y textos escritos con IA?
description: Qué detecta el informe de escritura con IA de Turnitin, cómo interpretar el porcentaje y por qué ni siquiera un resultado alto demuestra autoría o una infracción.
date: 2026-12-28T10:32:07+01:00
lastmod: 2026-12-28T10:32:07+01:00
slug: can-turnitin-detect-ai-writing
translationKey: can-turnitin-detect-ai-writing
author: Denys Voroshylov
draft: false
type: answers
answer_topic: detection
tags:
- detectores de IA
- detección de IA
- Turnitin
- integridad académica
- escritura con IA
categories:
- Educación e IA
images:
- /uploads/answer-can-turnitin-detect-ai-writing-es.webp
---

**Sí. Turnitin puede señalar textos que se parecen a los generados por ChatGPT u otros modelos de lenguaje, pero no puede determinar con fiabilidad si un documento concreto lo escribió una IA.** Si el centro educativo ha activado AI Writing Detection, el sistema analiza la prosa que cumple los requisitos y resalta pasajes sospechosos. Es una comprobación distinta de la detección de plagio.

## Cómo interpretar el informe de Turnitin

| Resultado | Qué significa |
|---|---|
| 0% | El modelo no ha señalado texto apto para el análisis como probablemente generado por IA. No garantiza la autoría humana. |
| 1–19% (aparece *%) | La estimación es menos fiable: no se muestra el resultado numérico ni se resaltan pasajes. |
| 20–100% | Proporción estimada de prosa apta para el análisis que el algoritmo considera probablemente generada o generada por IA y después parafraseada. |

El porcentaje del AI Writing Report no equivale al índice de similitud, a la proporción de IA en todo el archivo ni a la probabilidad de que un estudiante haya infringido las normas. El código, las tablas y las listas, por ejemplo, no se evalúan con la misma fiabilidad que la prosa continua. La [documentación de Turnitin](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report) requiere al menos 300 palabras de prosa apta y un idioma compatible. En la fecha de consulta, la lista incluía inglés, español, japonés, árabe, alemán, neerlandés y turco, pero no ucraniano, ruso ni polaco. La detección del parafraseo con IA también depende del idioma.


![Cómo leer el resultado de Turnitin: 0% — No se ha señalado prosa apta; *% (1–19%) — Cifra y resaltados ocultos; 20–100% — Proporción estimada de prosa señalada. La puntuación no demuestra la autoría.](/uploads/answer-can-turnitin-detect-ai-writing-es.webp)

*Fuente: documentación de Turnitin AI Writing Report*

## ¿Qué precisión tiene Turnitin?

En un [estudio de Van Vlasselaer y colaboradores (2026)](https://link.springer.com/content/pdf/10.1007/s40979-026-00226-w.pdf) se probaron cuatro detectores con 160 trabajos académicos. Los 40 trabajos íntegramente generados por GPT-4o Deep Research quedaron en el intervalo más bajo de Turnitin, 0–20% (incluidos resultados con asterisco). La herramienta acertó con mayor frecuencia el intervalo esperado en textos de autoría mixta. Es un experimento con versiones concretas de los modelos, no una medida universal de la precisión actual de Turnitin.

El propio fabricante advierte de errores en ambos sentidos y desaconseja adoptar medidas perjudiciales para el estudiante basándose únicamente en el informe. Siguen importando las normas de la tarea, los borradores, las fuentes y las explicaciones del estudiante.

## La perspectiva de AI Caver

Turnitin puede justificar una revisión más detallada, pero no recuperar la historia de creación del documento. Es más útil conservar un historial auténtico de versiones y declarar la ayuda permitida de la IA que intentar conseguir un porcentaje determinado.

Más información: [cómo comprueban los profesores el uso de IA](/es/answers/can-universities-detect-ai-written-work/), [qué hacer ante una acusación falsa](/es/answers/falsely-accused-of-using-ai/) y [nuestro análisis de la precisión de los detectores de IA](/es/posts/are-ai-detectors-accurate/).
