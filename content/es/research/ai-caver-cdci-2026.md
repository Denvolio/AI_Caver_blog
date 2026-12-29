---
title: "AI Caver Consumer Data Controls Index 2026 — metodología v1.1"
description: "Anexo editorial del artículo «¿Son seguros los asistentes de IA? Lo que realmente nos enseñan los incidentes de 2026». Fecha de corte de la investigación:…"
slug: "ai-caver-cdci-2026"
translationKey: "ai-caver-cdci-2026"
date: 2026-12-29T13:27:24+01:00
lastmod: 2026-12-29T13:27:24+01:00
draft: false
author: "Denys Voroshylov"
---
Anexo editorial del artículo «¿Son seguros los asistentes de IA? Lo que realmente nos enseñan los incidentes de 2026». Fecha de corte de la investigación: 28 de diciembre de 2026.

## Qué mide el índice

Los mecanismos documentados de control de datos de usuarios en diez productos de consumo específicos, no la seguridad de los modelos ni la probabilidad de daño. Utilizamos políticas publicadas por los proveedores y páginas de ayuda, no pruebas de interfaces, servidores ni ejecución de consultas. La comparación no se extiende automáticamente a las API, los productos Enterprise, Education o de agentes, los usuarios sin sesión iniciada, los menores ni todos los países. La disponibilidad puede variar según la región, el plan y la fase de despliegue; el modo privado/temporal se evalúa donde está documentado como disponible.

## Rúbrica y cálculo

| Código | Criterio | Peso | Máximo |
|---|---|---:|---:|
| T | Control del entrenamiento | 30% | 4 |
| D | Eliminación del historial | 20% | 2 |
| E | Exportación de datos | 15% | 2 |
| R | Plazo de eliminación/conservación | 20% | 2 |
| P | Modo ajeno al historial ordinario y al entrenamiento | 15% | 2 |

- **T:** 4 — no utilización explícita del contenido habitual de consumo para entrenar modelos fundacionales; 3 — elección documentada durante el registro; 2 — exclusión del entrenamiento mediante autoservicio, independiente de la conservación del historial; 1 — solicitud manual/condicional o elección ligada a la pérdida del historial; 0 — explícitamente no disponible.
- **D:** 2 — eliminación por autoservicio de conversaciones individuales; 1 — eliminación en bloque, a nivel de cuenta o previa solicitud; 0 — ausencia explícita.
- **E:** 2 — exportación por autoservicio del historial/datos de la cuenta; 1 — copia o solicitud de una copia; 0 — ausencia explícita.
- **R:** 2 — borrado definitivo habitual documentado de chats individuales eliminados en un plazo de 30 días; 1 — plazos diversos, plazo solo para la cuenta o indicación cualitativa de un periodo breve; 0 — política de conservación publicada sin un límite superior numérico habitual. Las excepciones por motivos jurídicos, de seguridad, por datos procesados para el entrenamiento o por desidentificación se anotan por separado. La documentación no localizada significa desconocimiento, no cero.
- **P:** 2 — modo documentado ajeno al historial habitual y al entrenamiento; 1 — una protección confirmada; 0 — ausencia explícita de ese modo.

Cada criterio cuenta con niveles de puntuación documentales inferior y superior. Una capacidad parcial confirmada con otra potencialmente más avanzada se codifica como un intervalo. Se excluyen los niveles contradichos por la política publicada. T=2 cuando son explícitos la activación habitual por defecto y el mecanismo de exclusión independiente; T=3 cuando está documentada la elección durante el registro. Si no se confirman las condiciones durante el registro, se utiliza un intervalo. No se presupone una garantía de 30 días para R, pero cuando solo se confirma una garantía parcial y no se descarta la garantía completa, R=2 sigue siendo posible. R=0 se refiere a una política publicada sin límite temporal definido, no a una búsqueda infructuosa.

CDCI = suma(peso × nivel de puntuación / máximo). El límite inferior utiliza todos los niveles inferiores, y el superior, todos los superiores. La cobertura es el peso combinado de los criterios cuyos niveles inferior y superior coinciden. No es un intervalo de confianza ni una proporción de operaciones verificadas. Una cobertura del 100% no significa que se haya demostrado el 100% de la funcionalidad. Con el 100% mostramos una puntuación exacta; con el 80–99%, un intervalo; por debajo del 80%, un perfil sin clasificación. El umbral es editorial.

## Resultados v1.1

| Producto | T | D | E | R | P | CDCI, puntos | Cobertura | Formato |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| ChatGPT | 2 | 2 | 2 | 2 | 2 | 85 | 100% | exacta |
| Claude | 3 | 2 | 2 | 2 | 2 | 92,5 | 100% | exacta |
| Gemini | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | intervalo |
| Microsoft Copilot | 4 | 2 | 2 | 0–2 | 0–2 | 65–100 | 65% | perfil |
| Grok | 2–3 | 2 | 2 | 2 | 2 | 85–92,5 | 70% | perfil |
| Perplexity | 2 | 2 | 2 | 1–2 | 1–2 | 67,5–85 | 65% | perfil |
| Mistral Vibe | 2 | 2 | 2 | 1–2 | 2 | 75–85 | 80% | intervalo |
| Meta AI | 0–4 | 1–2 | 2 | 0–2 | 1–2 | 32,5–100 | 15% | perfil |
| DeepSeek | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | perfil |
| Qwen | 1–3 | 1–2 | 1–2 | 0 | 0–2 | 25–72,5 | 20% | perfil |

## Revisiones editoriales v1.0 → v1.1

- **Grok, T:** 2–3. Interruptor independiente confirmado; no se ha establecido la elección durante el registro; la política publicada descarta la no utilización habitual para el entrenamiento.
- **Gemini, R:** 1–2. Plazos diversos e inicio de la eliminación confirmados; no se ha establecido un plazo numérico de 30 días para el borrado definitivo de un chat individual habitual eliminado.
- **Perplexity, R:** 1–2. Se confirma el plazo de 30 días para eliminar la cuenta; no se ha establecido un plazo equivalente para un hilo individual.
- **Mistral Vibe, R:** 1–2. Se confirma un plazo cualitativo (un breve periodo de gracia), pero no un plazo numérico para un chat habitual eliminado.
- **DeepSeek, T:** 1–3. Confirmada la exclusión del entrenamiento previa solicitud, dependiendo de la jurisdicción. No se ha establecido un interruptor independiente ni una elección durante el registro. El contenido habitual puede utilizarse para el entrenamiento según la política, por lo que no se confirma su no utilización.
- **DeepSeek, E:** 1–2. Disponible la copia del historial/solicitud de una copia portable; no se confirma la exportación completa de los datos de la cuenta por autoservicio.
- **Qwen, T:** 1–3. La exclusión previa solicitud está documentada en el Training Data Summary oficial del dosier. No se ha establecido la exclusión completa del contenido habitual (incluidos sus derivados desidentificados) del entrenamiento; no se ha confirmado un interruptor independiente ni una elección documentada durante el registro.
- **Qwen, E:** 1–2. El dosier original documenta el acceso/la portabilidad de datos previa solicitud; no se confirma la exportación completa por autoservicio. En la revisión final del 29 de diciembre de 2026 se accedió a la política completa en inglés vigente desde el 17 de diciembre: acceso/portabilidad por solicitud, eliminación de la cuenta por autoservicio y conservación cualitativa sin un plazo numérico habitual para el borrado de un chat individual. Los niveles de puntuación no cambian.

Se conservaron las 50 filas de evidencias originales. La tabla legible por máquina conserva el texto, los enlaces y las salvedades originales de las evidencias; la columna editorial_revision explica los cambios. Las políticas clave se comprobaron de forma selectiva, sin volver a revisar las 50 celdas. El 29 de diciembre de 2026 se comprobaron visualmente la política de privacidad de Qwen completa en inglés vigente desde el 17 de diciembre y el Training Data Summary. Ambos respaldan los límites ya establecidos en v1.1; no se modificaron las puntuaciones. Los niveles superiores siguen siendo desconocidos donde no están documentados y no se realizaron pruebas de interfaz. El sitio en ruso mostraba una política anterior del 7 de septiembre, por lo que se utilizó la edición en inglés. La incertidumbre en los niveles de puntuación no es una penalización por falta de transparencia.

[Descargar la tabla de evidencias original (CSV; evidencias en inglés, revisiones editoriales en ruso)](/research/ai-caver-cdci-2026/evidence.csv).

## Sensibilidad a los pesos

Variantes T/D/E/R/P: base 30/20/15/20/15; iguales 20/20/20/20/20; prioridad del entrenamiento 45/15/10/20/10; prioridad de la conservación 20/15/10/40/15; prioridad del control del usuario 20/25/25/15/15. Todas las variantes utilizan los mismos niveles de puntuación revisados.

| Producto | Base | Iguales | Entrenamiento | Conservación | Control del usuario |
|---|---:|---:|---:|---:|---:|
| ChatGPT | 85 | 90 | 77,5 | 90 | 90 |
| Claude | 92,5 | 95 | 88,75 | 95 | 95 |
| Gemini | 75–85 | 80–90 | 67,5–77,5 | 70–90 | 82,5–90 |
| Microsoft Copilot | 65–100 | 60–100 | 70–100 | 45–100 | 70–100 |
| Grok | 85–92,5 | 90–95 | 77,5–88,75 | 90–95 | 90–95 |
| Perplexity | 67,5–85 | 70–90 | 62,5–77,5 | 62,5–90 | 75–90 |
| Mistral Vibe | 75–85 | 80–90 | 67,5–77,5 | 70–90 | 82,5–90 |
| Meta AI | 32,5–100 | 40–100 | 22,5–100 | 25–100 | 45–100 |
| DeepSeek | 25–72,5 | 25–75 | 23,75–68,75 | 17,5–55 | 30–80 |
| Qwen | 25–72,5 | 25–75 | 23,75–68,75 | 17,5–55 | 30–80 |

Las puntuaciones exactas de Claude y ChatGPT mantienen su orden relativo en los cinco perfiles de ponderación. Eso no demuestra la superioridad de Claude en seguridad general ni identifica a un líder entre los diez productos. El resultado depende de los propios niveles de puntuación y de cómo se definan.

## Fuentes y ámbito de comparación

### ChatGPT

Ámbito: planes personales Free/Plus/Pro; chat habitual con sesión iniciada.

- **T (2–2)** — [fuente 1](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).
- **D (2–2)** — [fuente 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **E (2–2)** — [fuente 1](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data).
- **R (2–2)** — [fuente 1](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt).
- **P (2–2)** — [fuente 1](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt); [fuente 2](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt).

### Claude

Ámbito: chat habitual personal Free/Pro/Max.

- **T (3–3)** — [fuente 1](https://www.anthropic.com/news/updates-to-our-consumer-terms); [fuente 2](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training).
- **D (2–2)** — [fuente 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **E (2–2)** — [fuente 1](https://privacy.claude.com/en/articles/9450526-export-your-claude-data).
- **R (2–2)** — [fuente 1](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data).
- **P (2–2)** — [fuente 1](https://support.claude.com/en/articles/12260368-use-incognito-chats).

### Gemini

Ámbito: cuenta personal de Google de un adulto con sesión iniciada; chat de texto habitual de Gemini Apps.

- **T (2–2)** — [fuente 1](https://support.google.com/gemini/answer/13278892?hl=en-UM); [fuente 2](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **D (2–2)** — [fuente 1](https://support.google.com/gemini/answer/13666746); [fuente 2](https://support.google.com/gemini/answer/13278892?hl=en-UM).
- **E (2–2)** — [fuente 1](https://support.google.com/gemini/answer/16920332?hl=en-CA).
- **R (1–2)** — [fuente 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).
- **P (2–2)** — [fuente 1](https://support.google.com/gemini/answer/13594961?hl=en-Documentation).

### Microsoft Copilot

Ámbito: aplicación/web de consumo Copilot actualizada desde el 18 de agosto de 2026; cuenta personal de Microsoft.

- **T (4–4)** — [fuente 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **D (2–2)** — [fuente 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **E (2–2)** — [fuente 1](https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard.); [fuente 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).
- **R (0–2)** — [fuente 1](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history); [fuente 2](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls).
- **P (0–2)** — [fuente 1](https://support.microsoft.com/en-us/microsoft-365-copilot/personalize-what-microsoft-365-copilot-remembers).

### Grok

Ámbito: grok.com / Grok móvil para adultos con sesión iniciada; no X.

- **T (2–3)** — [fuente 1](https://spacexsi.com/legal/faq); [fuente 2](https://grok.com/safety).
- **D (2–2)** — [fuente 1](https://spacexsi.com/legal/faq).
- **E (2–2)** — [fuente 1](https://spacexsi.com/legal/faq).
- **R (2–2)** — [fuente 1](https://spacexsi.com/legal/faq); [fuente 2](https://grok.com/safety).
- **P (2–2)** — [fuente 1](https://spacexsi.com/legal/faq); [fuente 2](https://grok.com/safety); [fuente 3](https://spacexsi.com/legal/privacy-policy).

### Perplexity

Ámbito: chat habitual Free/Pro/Max Search; no Computer/Comet/Enterprise.

- **T (2–2)** — [fuente 1](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity).
- **D (2–2)** — [fuente 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **E (2–2)** — [fuente 1](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **R (1–2)** — [fuente 1](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information); [fuente 2](https://www.perplexity.ai/en-GB/hub/legal/self-serve-data-options).
- **P (1–2)** — [fuente 1](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting); [fuente 2](https://www.perplexity.ai/help-center/en/articles/10968016-memory).

### Mistral Vibe

Ámbito: interfaz conversacional de consumo Vibe para chat/trabajo, antes Le Chat; no enterprise/CLI.

- **T (2–2)** — [fuente 1](https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models).
- **D (2–2)** — [fuente 1](https://help.mistral.ai/en/articles/347613-can-i-delete-a-chat-conversation).
- **E (2–2)** — [fuente 1](https://help.mistral.ai/en/articles/347623-how-do-i-export-my-data-from-vibe).
- **R (1–2)** — [fuente 1](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr).
- **P (2–2)** — [fuente 1](https://docs.mistral.ai/vibe).

### Meta AI

Ámbito: Meta AI independiente móvil/web para adultos; controles de EE. UU. no verificados universalmente; no Muse ni aplicaciones de mensajería.

- **T (0–4)** — [fuente 1](https://about.fb.com/news/2025/04/making-ai-work-harder-for-europeans/amp/).
- **D (1–2)** — [fuente 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **E (2–2)** — [fuente 1](https://www.meta.com/help/artificial-intelligence/1314808549771571/); [fuente 2](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **R (0–2)** — [fuente 1](https://www.meta.com/help/artificial-intelligence/1771195753735844/).
- **P (1–2)** — [fuente 1](https://www.meta.com/help/artificial-intelligence/1152563063682644/).

### DeepSeek

Ámbito: chat de consumo DeepSeek con sesión iniciada, consultada la versión de la política en inglés de EE. UU.

- **T (1–3)** — [fuente 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **D (1–2)** — [fuente 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **E (1–2)** — [fuente 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **R (0–0)** — [fuente 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).
- **P (0–2)** — [fuente 1](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB).

### Qwen

Ámbito: Qwen App internacional / qwen.ai; política de privacidad del 17 de diciembre de 2026.

- **T (1–3)** — [fuente 1](https://qwen.ai/privacypolicy); [fuente 2](https://qwen.ai/training-data-summary).
- **D (1–2)** — [fuente 1](https://qwen.ai/privacypolicy).
- **E (1–2)** — [fuente 1](https://qwen.ai/privacypolicy).
- **R (0–0)** — [fuente 1](https://qwen.ai/privacypolicy).
- **P (0–2)** — [fuente 1](https://qwen.ai/privacypolicy).
