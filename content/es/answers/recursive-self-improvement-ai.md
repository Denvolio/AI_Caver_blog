---
title: "¿Puede la IA mejorarse a sí misma? ¿Qué es la automejora recursiva?"
seoTitle: "¿Puede la IA mejorarse sola? La automejora recursiva"
description: "En qué se diferencian la autorrevisión y el entrenamiento adicional de la automejora recursiva, qué logra ya la IA y qué se puede comprobar."
date: '2026-12-31T21:44:00+01:00'
lastmod: '2026-12-31T21:44:00+01:00'
slug: recursive-self-improvement-ai
translationKey: recursive-self-improvement-ai
author: Denys Voroshylov
draft: false
type: answers
answer_topic: future
tags:
- "automejora recursiva"
- "investigación en IA"
- "AGI"
categories:
- "IA en la vida cotidiana"
images:
- /uploads/answer-recursive-self-improvement-ai-es.webp
---

**En parte, sí: la IA ya ayuda a mejorar el código, los algoritmos y el entrenamiento de nuevos modelos. La automejora recursiva completa, en la que un sistema crea sin personas un sucesor más capaz y este repite el ciclo, no se ha confirmado públicamente.** Entre una cosa y otra hay varios peldaños, y los titulares ruidosos suelen saltárselos.

## ¿Qué es la automejora recursiva?

La automejora recursiva (recursive self-improvement, RSI) es un ciclo en el que una IA crea una versión mejorada de la IA y esta es mejor creando la siguiente. Importan las dos condiciones: debe mejorar la propia capacidad de mejorar y el ciclo debe repetirse. Un paso logrado no dice nada todavía sobre el segundo.

| Qué ocurre | ¿Cambia el propio modelo? | ¿Es RSI? |
|---|---|---|
| Autorrevisión: la IA relee la respuesta y corrige un error | No, solo cambia la respuesta | No |
| Retroalimentación: el sistema tiene en cuenta comentarios o guarda notas de tareas pasadas | Normalmente no, cambia el contexto | No |
| Entrenamiento adicional: el modelo aprende con nuevos datos o valoraciones | Sí, pero el objetivo y el proceso los fijan personas | No |
| Automatización de parte de la investigación: la IA escribe código, hace experimentos, busca algoritmos | Indirectamente, a través de la siguiente versión | No, pero es un componente importante |
| Creación autónoma de un modelo nuevo: la IA lleva a cabo todo el ciclo de desarrollo | Aparece un sucesor | Una vuelta del ciclo |
| El sucesor crea por sí mismo un sucesor más capaz, y así sucesivamente | Sí, de generación en generación | Sí |

*Clasificación de AI Caver. No es un calendario: los peldaños pueden mezclarse y los dos últimos pueden no llegar nunca.*

## ¿Qué sabe mejorar ya la IA?

Un ejemplo claro es AlphaEvolve, de Google DeepMind. El sistema propone variantes de programas, las comprueba automáticamente y desarrolla las mejores. Entre otras cosas, [mejoró el entrenamiento de los modelos](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) en los que él mismo se basa. Una de las operaciones clave se aceleró un 23 % y el entrenamiento completo de Gemini, [alrededor de un 1 %](https://venturebeat.com/ai/meet-alphaevolve-the-google-ai-that-writes-its-own-code-and-just-saved-millions-in-computing-costs).

El bucle ya se ve, pero lo cierran personas: eligieron el problema, definieron cómo comprobar el resultado y decidieron aplicarlo. Además, un uno por ciento es un ahorro, no una explosión de inteligencia.

Jack Clark, cofundador de Anthropic, [reunió otras señales de progreso](https://importai.substack.com/p/import-ai-455-automating-ai-research) y de paso mostró la brecha. En una prueba en la que hay que seguir entrenando un modelo, los mejores sistemas lograban en marzo de 2026 un 25–28 %, frente al 51 % de las personas.

## ¿En qué se diferencia un asistente de un investigador autónomo?

Imagina un laboratorio. Primero el científico idea el experimento y la IA escribe el código y dibuja los gráficos. Después la IA propone por su cuenta una decena de hipótesis, pero una persona elige dos. En el siguiente peldaño, la máquina decide qué comprobar, cuánta computación gastar, cuándo abandonar una idea fallida y qué resultado cuenta como éxito.

Eso último es lo más difícil. Los investigadores lo llaman gusto: saber elegir una pregunta que merezca la pena. Escribir la centésima variante de un experimento es más fácil que darse cuenta de que las noventa y nueve primeras respondían a la pregunta equivocada.

![Dónde se rompe el bucle de automejora. Quién decide hoy en cada etapa. Hipótesis: Persona e IA; Experimento: IA con control humano; Evaluación: Persona e IA; Modelo nuevo: Persona; Elegir el objetivo: Persona.](/uploads/answer-recursive-self-improvement-ai-es.webp)

*La RSI completa exige que este eslabón se cierre sin personas, una y otra vez. Fuentes: esquema de AI Caver, no una medición; State of AI Report 2026.*

El grupo AI Futures Project utiliza para este nivel el concepto de SAR, «investigador de IA sobrehumano»: un sistema que automatiza por completo la programación de un proyecto y elige direcciones tan bien como los mejores científicos. TED-AI designa un umbral más amplio, superar a los mejores expertos en casi todas las tareas. Son acontecimientos distintos y ninguno equivale a la RSI.

## ¿Cuándo podría ocurrir?

[AI Futures](https://blog.aifutures.org/p/q35-timelines-update-looks-like-the) considera probable que la SAR llegue en 2027 y sitúa entre el 35 y el 65 % las posibilidades de TED-AI antes de 2028. La predicción vale a condición de que el desarrollo no se frene de forma sustancial y deliberada. Los autores reconocen además que parte de los datos importantes para la estimación no son públicos.

El 4 de mayo de 2026, Clark dio dos estimaciones separadas. La probabilidad de que un modelo de vanguardia pueda entrenar por sí solo a su sucesor en 2027: 30 %. Para finales de 2028: alrededor del 60 %. Son horizontes distintos y no se puede sumar una cifra a la otra ni cambiarla por ella.

Jakub Pachocki, científico jefe de OpenAI, [admite](https://openai.com/index/perplexity-and-intelligence/) que ya en 2027 podría haber una oleada de mejoras fundamentales del preentrenamiento con ayuda de la IA. Al mismo tiempo, describe el ciclo completo sin supervisión humana como algo que hay que evitar para conservar el control. Las tres valoraciones proceden de personas muy implicadas en el tema y ninguna es fruto de una medición.

## ¿Acelerará esto el desarrollo de la IA?

Quizá, pero una aceleración infinita no está garantizada. Los experimentos requieren chips, energía y tiempo. Las mejoras sencillas se encuentran primero y las siguientes salen más caras. Y si la máquina se inventa su propio examen, puede aprender a aprobarlo sin volverse más lista.

El éxito tiene además su reverso. Cuanto más rápido cambian los modelos, menos tiempo queda para entender qué ha cambiado exactamente. La velocidad, que era el objetivo de todo, se paga con la posibilidad de comprobar.

## ¿Cómo distinguir un avance real de un anuncio ruidoso?

Mira quién ha comprobado qué. El periodista Casey Newton [predice](https://www.platformer.news/7-predictions-for-2027/) que antes de que acabe 2027 al menos un laboratorio puntero anunciará que la IA dirige la mayor parte de su investigación y que las personas solo supervisan. Para que la predicción se cumpla, basta con el anuncio.

[State of AI Report](https://www.stateof.ai/2026-explore/predictions) pone el listón más alto: un equipo autónomo de IA fija su propia agenda y supera a un equipo dirigido por personas con igual tiempo y computación. La fecha límite es el 8 de octubre de 2027. Aquí ya hacen falta un protocolo, condiciones de comparación y, a ser posible, una réplica independiente.

Una prueba convincente debe responder a cuatro preguntas: quién eligió el objetivo, cuántas veces intervinieron personas, si los recursos eran iguales y si el sucesor mejoró en tareas que sus creadores no habían visto de antemano. En [AI Caver Forecast Tracker](/research/ai-caver-forecast-tracker-2027/es.html), estas predicciones son F07, F09, F12, F13 y F14.

## ¿Puede ChatGPT aprender solo durante una conversación?

Puede tener en cuenta lo dicho en la charla y, con la memoria activada, también algunos datos anteriores. Pero una respuesta corregida no significa que el modelo se haya reentrenado. Una versión nueva aparece tras un entrenamiento aparte que organiza el desarrollador. Así que tu discusión con el chatbot sobre las comas, de momento, no desencadena ninguna explosión de inteligencia.

**Lee también:** [La IA en 2027: en qué discrepan los expertos](/es/posts/ai-in-2027/) · [¿En qué se diferencian la ASI y la AGI?](/es/answers/agi-vs-asi/) · [¿Cuánto falta para la AGI?](/es/answers/how-close-are-we-to-agi/)

*Datos de la investigación a 30 de diciembre de 2026.*
