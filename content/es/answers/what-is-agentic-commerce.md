---
title: "¿Qué es el comercio agéntico y cómo pagan los agentes de IA?"
seoTitle: "Comercio agéntico: cómo pagan los agentes de IA"
description: "Cómo un agente de IA busca un producto, obtiene permiso para pagar y compra. Quién responde del error, qué dice Visa y cómo recuperar el dinero."
date: '2026-12-31T21:44:00+01:00'
lastmod: '2026-12-31T21:44:00+01:00'
slug: what-is-agentic-commerce
translationKey: what-is-agentic-commerce
author: Denys Voroshylov
draft: false
type: answers
answer_topic: business
tags:
- "agentes de IA"
- "pagos"
- "automatización"
categories:
- "Negocios e IA"
images:
- /uploads/answer-what-is-agentic-commerce-es.webp
---

**El comercio agéntico (agentic commerce) son compras en las que un agente de IA, por encargo de una persona, busca un producto, compara ofertas y puede realizar él mismo el pago.** El agente no tiene dinero propio. Usa un permiso de pago concedido por el titular de la tarjeta dentro de unos límites: para qué, cuánto y hasta cuándo.

## ¿Cómo hace una compra un agente de IA?

Supongamos que escribes: «Compra un molinillo de café de hasta 120 euros, con entrega antes del viernes y posibilidad de devolución». A partir de ahí ocurre más o menos esto.

1. **Encargo.** El agente convierte la petición en condiciones: producto, precio máximo, plazo, requisitos de devolución.
2. **Búsqueda.** Compara ofertas y descarta las que no encajan, como un modelo barato que llega el lunes.
3. **Permiso.** Confirmas que el agente puede usar la tarjeta en esas condiciones. En lugar del número de la tarjeta se suele emplear un token, un sustituto digital de los datos de pago.
4. **Pago.** La tienda recibe el pedido, y la red de pago y el banco comprueban la operación. El banco puede rechazarla.
5. **Comprobación.** El agente devuelve el número de pedido, el importe y las condiciones. Queda cotejarlos con la petición inicial.

El último paso es fácil de saltar, y es un error. Un pago correcto demuestra que el dinero ha salido. No demuestra que se haya comprado el molinillo adecuado.

Un asistente que encuentra el producto y te envía a la página de la tienda es una versión más suave de la misma idea. En qué se diferencia un sistema que responde de uno que actúa lo explicamos [aquí](/es/answers/generative-ai-vs-agentic-ai/).

![El recorrido de una compra con agente. Ejemplo: un molinillo de café de hasta 120 euros. 1. Encargo: Producto, precio, plazo (Tú); 2. Búsqueda: Compara y descarta ofertas (Agente de IA); 3. Permiso: Importe, caducidad, devolución (Tú); 4. Pago: Pedido y control de la operación (Agente, red de pago, banco); 5. Revisión: ¿Coincide el pedido con la petición? (Tú).](/uploads/answer-what-is-agentic-commerce-es.webp)

*Un pago correcto no demuestra que se haya comprado lo adecuado. Fuentes: Visa Core Rules, 24 de octubre de 2026, apartado 4.1.23; esquema de AI Caver.*

## ¿Quién da al agente derecho a pagar?

La persona, y la red de pago define cómo se formaliza ese derecho. Las [normas de Visa del 24 de octubre de 2026](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) incluyen un apartado específico, el 4.1.23. El proveedor del agente debe obtener el consentimiento del titular, comprar solo según sus criterios e indicar con claridad cuándo caduca el encargo. Comprar a un vendedor con devoluciones limitadas exige un consentimiento o una confirmación aparte, y los datos del pedido deben estar disponibles durante al menos 120 días.

Mastercard desarrolla [Agent Pay](https://www.mastercard.com/au/en/news-and-trends/stories/2025/agentic-commerce-framework.html): los agentes se registran y verifican, y pagan con tokens «agénticos» especiales que permiten rastrear la operación. Un representante de la empresa [habló](https://www.bankinfosecurity.com/autonomous-payment-or-anarchy-ai-gets-purchasing-power-a-28556) de límites, avisos y la posibilidad de revocar el acceso.

Todo esto son descripciones de normas y productos de las propias redes de pago. Cómo funcionan en un banco, una tienda y un agente concretos hay que comprobarlo caso por caso.

## ¿Quién responde si el agente compra lo que no era?

Aquí termina la comodidad. El punto 4.1.23.10 de las normas de Visa hace responsable de las acciones de ese agente al titular de la tarjeta. Dicho de otro modo, la frase «no he sido yo, ha sido mi IA» puede no servir por sí sola.

Pero responder por el encargo y perder el derecho a reclamar son cosas distintas. Puede que el producto no llegara, que el vendedor se equivocara, que el agente se saliera de tus condiciones o que unos estafadores usaran la tarjeta. Según [un análisis de Chargeflow](https://www.chargeflow.io/blog/agentic-commerce-regulation-what-merchants-need-to-know), empresa dedicada a los contracargos, las normas de Visa no crean un procedimiento de disputa específico para las compras de agentes y se aplican los habituales. El resultado depende del motivo, las pruebas, el banco y las leyes de tu país.

La cuestión está claramente abierta. State of AI Report [espera](https://www.stateof.ai/2026-explore/predictions) que antes del 8 de octubre de 2027 Visa o Mastercard introduzca una norma que asigne la responsabilidad precisamente en las disputas por compras de agentes. También predice que un estado de Estados Unidos obligará a las empresas a aceptar cancelaciones y reclamaciones de los agentes de IA de los consumidores. Son predicciones, no normas en vigor. En nuestro [registro](/research/ai-caver-forecast-tracker-2027/es.html) figuran como F05 y F08.

## ¿Se puede cancelar la compra o recuperar el dinero?

Normalmente rigen las mismas reglas que sin agente: las condiciones de la tienda, la legislación local y los procedimientos del banco. Revocar el acceso frena las compras siguientes, pero no anula un pedido ya pagado. Por eso es mejor incluir las condiciones de devolución en el propio encargo que acordarse de ellas tras la entrega.

Y guarda tres cosas: la petición inicial, las condiciones confirmadas y el recibo. En una disputa tendrás que mostrar la diferencia entre lo que autorizaste y lo que hizo el agente.

## ¿Puede la IA ganar dinero y llevar un negocio por su cuenta?

Saber pagar no lo demuestra. Un agente puede pagar servidores desde una cuenta ajena, igual que una tarjeta de empresa paga un taxi. Eso no lo convierte en una persona jurídica que firma contratos y responde de sus deudas.

Mustafa Suleyman [predice](https://mustafa-suleyman.ai/15-predictions-for-ai-in-2027) para 2027 agentes que dirigen empresas enteras y pagan ellos mismos la computación que necesitan. También opina que esos agentes deberían prohibirse. En nuestro registro es la F02, y para confirmarla hace falta un negocio documentado de forma independiente en el que la IA tome las decisiones importantes y los ingresos cubran el gasto en computación. Ni siquiera eso es aún beneficio: quedan la publicidad, las devoluciones, los impuestos y las personas que alguien olvidó mencionar en la presentación.

## ¿Cómo probarlo sin riesgos innecesarios?

Empieza por una compra barata y fácil de devolver. Fija un importe máximo y una fecha de caducidad, mantén la confirmación antes del pago, activa los avisos del banco y, si puedes, usa una tarjeta aparte con límite. No des al agente acceso al correo y a todas tus cuentas por un molinillo de café. Los riesgos de esos permisos los tratamos en [¿Son seguros los asistentes de IA?](/es/posts/how-safe-are-ai-assistants/)

Un buen agente te ahorrará una tarde. Pero cuánto confiarle conviene decidirlo, de momento, antes de comprar y no en un intercambio de mensajes con atención al cliente.

**Lee también:** [La IA en 2027: en qué discrepan los expertos](/es/posts/ai-in-2027/) · [Ejemplos reales de agentes de IA](/es/answers/ai-agent-examples/) · [IA generativa e IA agéntica](/es/answers/generative-ai-vs-agentic-ai/)

*Datos de la investigación a 30 de diciembre de 2026. Este texto no constituye asesoramiento jurídico ni financiero.*
