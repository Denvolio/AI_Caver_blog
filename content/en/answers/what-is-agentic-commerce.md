---
title: "What Is Agentic Commerce, and How Do AI Agents Pay for Things?"
seoTitle: "What Is Agentic Commerce? How AI Agents Pay"
description: "How AI agents find products, get permission to pay and check out, plus who is liable when they buy the wrong thing and how refunds work."
date: '2026-12-31T21:44:00+01:00'
lastmod: '2026-12-31T21:44:00+01:00'
slug: what-is-agentic-commerce
translationKey: what-is-agentic-commerce
author: Denys Voroshylov
draft: false
type: answers
answer_topic: business
tags:
- "AI agents"
- "payments"
- "automation"
categories:
- "Business & AI"
images:
- /uploads/answer-what-is-agentic-commerce-en.webp
---

**Agentic commerce is shopping in which an AI agent, acting on a person's instructions, looks for a product, compares offers and can complete the payment itself.** The agent has no money of its own. It uses a payment permission granted by the cardholder, within set limits: for what, how much and until when.

## How does an AI agent make a purchase?

Say you write: "Buy a coffee grinder for up to €120, delivered by Friday, with the option to return it." What follows looks roughly like this.

1. **Request.** The agent turns your message into conditions: product, price ceiling, deadline, return terms.
2. **Search.** It compares offers and drops the ones that don't fit, such as a cheap model that arrives on Monday.
3. **Permission.** You confirm that the agent may use your card on those terms. Instead of the card number, a token is usually used: a digital stand-in for the payment details.
4. **Payment.** The store receives the order, and the card network and bank check the transaction. The bank can decline it.
5. **Check.** The agent returns the order number, the amount and the terms. What remains is to compare them with the original request.

The last step is easy to skip, and that's a mistake. A successful payment proves that money left the account. It doesn't prove that the right grinder was bought.

An assistant that finds the product and sends you to the store's page is a milder version of the same idea. We explain how a system that answers differs from one that acts [here](/answers/generative-ai-vs-agentic-ai/).

![The path of one agent purchase. Example: a coffee grinder for up to €120. 1. Request: Product, price, deadline (You); 2. Search: Compares offers, drops the misfits (AI agent); 3. Permission: Amount, expiry date, return terms (You); 4. Payment: Order placed, transaction checked (Agent, card network, bank); 5. Check: Does the order match the request? (You).](/uploads/answer-what-is-agentic-commerce-en.webp)

*A successful payment doesn’t prove the right item was bought. Sources: Visa Core Rules, October 24, 2026, section 4.1.23; AI Caver scheme.*

## Who gives the agent the right to pay?

You do, and the card network defines how that right is set up. [Visa's rules of October 24, 2026](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) have a dedicated section, 4.1.23. The agent's provider must obtain the cardholder's consent, buy only according to the cardholder's criteria and state clearly when the instruction expires. Buying from a merchant with a limited returns policy needs separate consent or acknowledgment, and order details must stay available for at least 120 days.

Mastercard is developing [Agent Pay](https://www.mastercard.com/au/en/news-and-trends/stories/2025/agentic-commerce-framework.html): agents are registered and verified, and they pay with special "agentic" tokens that make a transaction traceable. A company representative [has described](https://www.bankinfosecurity.com/autonomous-payment-or-anarchy-ai-gets-purchasing-power-a-28556) limits, alerts and the ability to revoke access.

All of this comes from the networks' own rules and product descriptions. How smoothly it works with a particular bank, store and agent has to be checked case by case.

## Who is liable if the agent buys the wrong thing?

This is where the convenience ends. Visa's rule 4.1.23.10 makes the cardholder responsible for the actions of such an agent. In other words, "it wasn't me, it was my AI" may not help on its own.

Being responsible for the instruction and losing the right to dispute a charge are different things, though. The item may never have arrived, the seller may have made a mistake, the agent may have stepped outside your terms, or a fraudster may have used the card. According to [an analysis by Chargeflow](https://www.chargeflow.io/blog/agentic-commerce-regulation-what-merchants-need-to-know), a company that handles chargebacks, Visa's rules add no separate dispute procedure for agent purchases, so the usual ones apply. The outcome depends on the reason for the dispute, the evidence, the bank and the law where you live.

The question is clearly not closed. The State of AI Report [expects](https://www.stateof.ai/2026-explore/predictions) Visa or Mastercard to introduce, by October 8, 2027, a rule assigning liability specifically in disputes over purchases made by agents. It also predicts that a US state will require businesses to accept cancellations and claims from consumers' AI agents. These are forecasts, not rules in force. In our [tracker](/research/ai-caver-forecast-tracker-2027/en.html) they are F05 and F08.

## Can you cancel a purchase or get your money back?

Usually the same rules apply as without an agent: the store's terms, local law and the bank's procedures. Revoking access stops future purchases but doesn't cancel an order already paid for. That's why return terms belong in the request itself, before anything is delivered.

Keep three things: the original request, the terms you confirmed and the receipt. In a dispute you'll need to show the difference between what you allowed and what the agent did.

## Can AI earn money and run a business on its own?

The ability to pay doesn't prove it. An agent can pay for servers from someone else's account the way a corporate card pays for a taxi. That doesn't make it a legal person that signs contracts and answers for debts.

Mustafa Suleyman [predicts](https://mustafa-suleyman.ai/15-predictions-for-ai-in-2027) that 2027 will bring agents that run whole companies and pay for their own computing. He also thinks such agents should be banned. In our tracker this is F02, and confirming it takes an independently documented business in which AI makes the material decisions and revenue covers the computing costs. Even that isn't profit yet: there are still ads, returns, taxes and the people someone forgot to mention in the presentation.

## How can you try it without unnecessary risk?

Start with a cheap purchase that is easy to return. Set a spending limit and an expiry date, keep confirmation before payment, turn on bank alerts and, if you can, use a separate card with a limit. Don't give an agent access to your email and all your accounts for the sake of one coffee grinder. We cover the risks of such permissions in [How Safe Are AI Assistants?](/posts/how-safe-are-ai-assistants/)

A good agent will save you an evening. But how much to trust it with is still best decided before the purchase, not in an exchange with customer support.

**Read next:** [AI in 2027: What Experts Disagree On](/posts/ai-in-2027/) · [AI Agents: Real-World Examples](/answers/ai-agent-examples/) · [Generative AI vs Agentic AI](/answers/generative-ai-vs-agentic-ai/)

*Research snapshot: December 30, 2026. This is not legal or financial advice.*
