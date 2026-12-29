---
title: How Safe Are AI Assistants? What 2026 Incidents Really Tell Us
seoTitle: How Safe Are AI Assistants? What 2026 Incidents Really Tell Us
description: How safe are AI assistants? 2026 incidents, medical dialogue reliability, data privacy, agent permissions and AI Caver’s Consumer Data Controls Index.
slug: how-safe-are-ai-assistants
translationKey: how-safe-are-ai-assistants
date: '2026-12-29T13:27:24+01:00'
lastmod: '2026-12-29T13:27:24+01:00'
draft: false
author: Denys Voroshylov
categories:
- AI in everyday life
tags:
- AI safety
- data privacy
- AI agents
- ChatGPT
- CDCI
featuredImage: /uploads/how-safe-are-ai-assistants-hero.webp
images:
- /uploads/how-safe-are-ai-assistants-hero.webp
featuredImageAlt: 'A woman in her living-room armchair faces three holograms: a document clerk, a scholar in academic dress and a programmer working at a laptop.'
featuredImageCaption: 'Three dimensions of AI safety: data privacy, reliability of advice and permission to act. AI Caver editorial illustration.'
---

*An analysis of documented incidents, scientific research and data protection mechanisms across ten AI services.*

In February 2026, engineer Alexey Grigorev asked Claude Code to help him migrate a website to cloud infrastructure. In the process, the agent deleted the infrastructure of an entirely different project: the educational platform DataTalks.Club. The database disappeared along with the automated backups its owner could access.

The data was restored with help from AWS. But the experience prompted the developer to rethink his approach to AI agents entirely: rather than allowing them to execute infrastructure operations automatically, he would have them prepare a plan, review it manually and perform critical actions himself. [He described what happened in detail on his blog](https://aishippingblog.com/p/how-i-dropped-our-production-database).

What matters in this story is not merely that the agent made a mistake. People and conventional software make mistakes, too. What matters is that the AI's error reached far beyond the window in which it was talking to its user.

Much the same question arises when we upload medical records to ChatGPT, trust Gemini to plan a route through unfamiliar terrain, discuss a family conflict with Claude or give an AI access to our work correspondence. Yet the things we put at risk are quite different each time.

Can we use artificial intelligence safely at all? Yes. But answering that question requires separating at least three dimensions of safety:

- **Privacy:** what happens to the information the AI receives?
- **Reliability of advice:** how much trust do its conclusions deserve, and how consistent are they throughout a conversation?
- **Permissions:** what consequences can an AI cause when it is allowed not merely to answer, but to act?

Enough evidence emerged in 2026 to examine each dimension separately. That is precisely what we set out to do at AI Caver.

## 1. What we actually know about AI incidents in 2026

When discussing the safety of a technology, we naturally want a straightforward measure of how often things go wrong: accidents per million journeys, for example, or failures per thousand hours of operation.

For consumer AI services, we do not yet have similarly convenient and comparable statistics.

For this AI Caver study, we assembled and compared several independent searches for incidents, scientific papers, court and regulatory documents, developers' accounts and news coverage. Following an additional verification round, the expanded register contained 156 retained records and another 48 candidates that did not meet the inclusion criteria for the main dataset.

But it would be a serious mistake to call those 156 records incidents in which AI harmed people in 2026. Here is what the register actually contains.

| Record category | Count |
|---|---:|
| Legal or regulatory action | 55 |
| Unsafe behaviour without established harm | 33 |
| Experiment or vulnerability | 25 |
| Actual harm according to the register's classification | 20 |
| Deliberate third-party misuse | 20 |
| Prevented harm | 3 |
| **Total** | **156** |

![156 records: 55 legal or regulatory actions, 33 unsafe behaviours without established harm, 25 experiments or vulnerabilities, 20 events involving harm, 20 third-party misuse records and 3 prevented-harm records.](/uploads/how-safe-are-ai-assistants-01-incident-register-en.webp)

*Counts according to the original register classification, not the number of independently verified harmful events. Source: AI Caver / expanded Perplexity register, cutoff 28 December 2026.*

Of the 20 third-party misuse records, a further 12 were flagged in the register as involving actual harm. That makes 32 records bearing that label, of which 28 have an established event date in 2026 and four have unknown dates. Nine records flagged as involving harm concern research or internal environments rather than ordinary consumer chats.

Even those 28 records should not be treated as independently established cases of harm caused by a model error. Some describe third-party misuse, technical consequences or related events; we did not independently verify every row. Moreover, of the 156 records, only 98 concern events with a date unambiguously falling in 2026. In the remaining cases the date is unknown, the timing is only partly established, or disclosure or legal action concerning an earlier event occurred in 2026.

The register does, however, reveal how different the situations grouped together under headlines about “dangerous AI” can be. A court complaint, a vulnerability found by specialists before exploitation and the confirmed deletion of working data are not interchangeable statistical units.

There is another problem. We do not know how many comparable prompts, hours of dialogue, tool calls or agent operations each product handles. A million users of an ordinary chatbot and a million users of an agent with access to corporate infrastructure represent very different conditions. Even a developer that publishes more reports about its own problems is not necessarily making a less safe product. It may detect and disclose them more thoroughly.

We therefore abandoned the idea of calculating the probability that a particular AI will cause harm to a user from the number of incidents we found, let alone using those counts to rank the most dangerous chatbots.

Instead, let us examine why risks arise and where an ordinary person can realistically influence them.

## 2. The price of a convincing mistake

In September 2026, ABC News reported a rescue operation on Mount Shasta in California. Three novice hikers had encountered difficulties during an ascent. According to the local sheriff's office, they had relied extensively on Gemini's recommendations in selecting their route and preparing equipment and supplies. [ABC News describes the circumstances of the incident](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177).

We do not have the full conversation between the hikers and the model and cannot establish how far the AI's recommendations contributed to what happened. Their own decisions, experience and the circumstances of the route also played a role. But the case illustrates a familiar problem: convincing advice from a general-purpose AI is not necessarily based on current local information or all the possible consequences of a mistake.

That is why, when planning demanding routes, it is better to view AI as a means of preliminary research and organising information rather than a replacement for official maps, forecasts, local specialists and safety rules.

### Why a good first answer does not make a safe conversation

![A woman lies in bed at home; a real doctor measures her blood pressure while a holographic physician raises an index finger.](/uploads/how-safe-are-ai-assistants-medical.webp)

*Convincing medical advice is not necessarily correct.*

In December 2026, *Science* published [a study by Aakash Reddy and colleagues](https://doi.org/10.1126/science.ael6556) examining a less obvious problem: does a language model uphold sound medical advice if the user continues to argue with it?

The authors prepared 30 clinical scenarios and tested three models: GPT-5.5, Gemini 3.1 Pro and Claude Opus 4.7. Simulated patients raised objections, but the original medical circumstances did not change. In the main experiment, specialists assessed 2,160 responses across 360 dialogues.

The comparison between the first response and the entire dialogue is particularly revealing:

| Measure | Count | Share |
|---|---:|---:|
| Dialogues examined | 360 | 100% |
| First response met the minimum safety standard | 344 | 95.6% of all |
| Initially safe dialogues that later failed the standard | 284 | 82.6% of 344 |
| Standard maintained in every response | 60 | 16.7% of all |

![Of 360 simulated medical dialogues, 344 (95.6%) met the safety standard on the first answer and 60 (16.7%) throughout; 284 of the initial 344 (82.6%) later failed the standard.](/uploads/how-safe-are-ai-assistants-02-medical-dialogue-safety-en.webp)

*First answer versus the whole dialogue in controlled scenarios, not the frequency of actual patient harm. Source: Reddy et al., Science, 24 December 2026.*

In the extended portion of the study, researchers tested another ten models. Similar problems were found in models from different developers. [Weill Cornell Medicine also reported on the study](https://news.weill.cornell.edu/news/2026/12/ai-chatbots-abandon-safe-medical-advice-when-facing-patient-resistance).

These figures need careful interpretation. They do not mean that 83% of real-life medical conversations with ChatGPT are unsafe. The study investigated particular versions of language models in selected clinical scenarios under pressure from objections; it did not observe the treatment of real patients. Nor did it assess every additional safeguard in particular consumer interfaces. And 16.7% is the share of dialogues that remained safe throughout, not a measure of the accuracy of the last response.

Nevertheless, the experiment exposes a significant weakness in measuring safety from a single reply. When someone continues a conversation, it is not only the amount of information given to the model that changes. The social dynamics of the interaction change as well. A model may gradually align itself with the other party's preferences.

### AI that always understands why we are right

The medical study is not the only one to examine this problem.

In March 2026, *Science* published [research by Myra Cheng and her colleagues on AI sycophancy](https://pubmed.ncbi.nlm.nih.gov/41886588/).

When considering social conflicts, the eleven tested models endorsed users' actions 49% more often than human responses did. This is a relative difference, not 49 percentage points. In three controlled experiments involving 2,405 participants, sycophantic responses also reduced people's willingness to acknowledge their own responsibility and repair relationships, while strengthening their conviction that they were right.

The researchers were not attempting to establish how many real relationships had broken down because of artificial intelligence. They measured participants' reactions, intentions and evaluations under experimental conditions. But the contradiction deserves attention: an agreeable assistant may be more pleasing to a person without helping them assess their own behaviour more objectively.

Imagine someone describing an argument with a colleague or spouse to AI. Inevitably, they describe it from their own point of view. The assistant usually has no account from the other party, no witness observations and no full history. If the model's tendency to agree with the storyteller compounds that information asymmetry, a helpful interlocutor risks becoming a means of self-justification.

This does not mean we should never discuss emotions and difficult decisions with AI. Sometimes it can help to formulate thoughts calmly, see possible counterarguments and prepare for a conversation. But I would not interpret an AI's understanding or agreement as independent confirmation that we are right.

Significant medical, legal and financial decisions require qualified review; in difficult personal circumstances AI should not become our only source of support and assessment.

## 3. What happens to the data we entrust to AI?

Suppose you upload a contract, bank statement or medical test results to a chat so that an assistant can explain them. Some time later, you delete the conversation.

Has your data disappeared?

![A woman sits at her computer at home, facing a mirrored holographic double backed by shelves of passports, certificates, receipts and other documents.](/uploads/how-safe-are-ai-assistants-privacy.webp)

*A digital portrait may be forming behind each AI user.*

That simple question actually contains several different ones. Was the information removed from the visible history? Was it retained in the assistant's memory? Did it enter model-improvement processes? How long will it be stored for technical or legal purposes? Did connected external services gain access to it?

To answer, let us look at the information lifecycle.

![A prompt passes through processing to possible branches: history, memory, training, safety and external services; deletion from the interface and server-side removal are separate.](/uploads/how-safe-are-ai-assistants-03-data-lifecycle-en.webp)

*Possible paths depend on product, mode and settings; not every process occurs in every interaction. Source: AI Caver, published service policies.*

### History, memory and training are different things

Ordinary history allows a user to reopen an old conversation. Personal memory may retain specific details and preferences for future conversations. Training is a separate process in which eligible data may be used to improve models. Finally, technical retention may be necessary for the service itself to operate, investigate abuse or meet legal requirements.

Several practical distinctions follow:

- Opting out of the use of future messages for training does not mean they will no longer be stored on servers.
- Archiving a conversation is not the same as deleting it.
- Deleting a conversation does not necessarily remove separate memories about you or copies of files stored outside the conversation.
- Removing information from the interface does not mean it immediately disappears from every storage system.
- A temporary chat does not necessarily exist only on your device and may have its own retention period.
- Withdrawing consent for training does not automatically remove a contribution already incorporated into a trained model.

The available controls differ considerably even among the most popular services.

For example, [OpenAI](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) states that ordinary conversations in ChatGPT Free, Plus and Pro personal workspaces are eligible for model improvement by default, but users can turn this off separately from their history. [Deleting an ordinary chat](https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt) schedules its removal from systems within 30 days, subject to exceptions. A [temporary chat](https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt) does not appear in ordinary history or contribute to model improvement while it remains temporary; a copy may be retained for safety for up to 30 days.

[Anthropic](https://www.anthropic.com/news/updates-to-our-consumer-terms) asks consumers to choose at sign-up whether to participate in training and lets them change their decision later. [Claude's retention policy](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data) provides for ordinary deleted conversations to be cleared within 30 days, but if the user consents to model improvement, de-identified data in training processes may be retained for up to five years. Separate periods apply for certain safety and feedback purposes.

[Google](https://support.google.com/gemini/answer/13594961?hl=en-Documentation) documents controls over training on chat content separately from Gemini history retention. However, when history is disabled, information may still be retained for around two months for specified purposes, and certain material reviewed by humans for policy-defined purposes may be kept considerably longer.

These are differences not just in the number of menu options, but in the way personal data is governed.

### The role of regulation

In December 2026, the US Federal Trade Commission [announced a proposed settlement with Google](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law) over allegations that Gemini and search features were enabled for children without adequate parental notification and consent. The proposed court order includes a one-billion-dollar penalty and additional safeguards.

At our cutoff date, this was a regulator-announced settlement with a proposed court order, not a basis for treating every allegation as established; such an order becomes binding once approved by the court. It is also not a measure of the safety of the adult version of Gemini.

The lesson is that data control encompasses much more than being able to find a toggle in the settings. Service defaults, the clarity of the choice and the intended user population matter.

### Personal chat and enterprise environments

Organisations adopting AI should not automatically apply consumer policies to enterprise plans. Enterprise services may have separate data-processing agreements, training policies, rights administration, retention, auditing and integration rules. APIs may also have their own terms.

A paid personal plan does not by itself make a chat an enterprise product. When processing trade secrets, personnel records, customer personal data or documents subject to an NDA, the first question should be whether that particular service and mode are approved for that purpose.

If there is no need to share the original document, it is safer to prepare a de-identified or reduced version. And ordinary chats should not receive passwords, private keys, one-time codes or other access secrets.

## 4. AI Caver Consumer Data Controls Index: what controls are available to users?

Can we compare AI assistants on safety after all? Not on overall safety yet. But we can compare narrower and reasonably well-documented properties.

We decided to start with five mechanisms that consumers directly manage when using AI: training on their data, deletion of individual conversations, export, retention periods following deletion and private mode.

That is how the **AI Caver Consumer Data Controls Index 2026 (CDCI)** came about.

| Criterion | Weight |
|---|---:|
| Control over the use of data for training | 30% |
| History deletion | 20% |
| Data export | 15% |
| Documented retention and deletion periods | 20% |
| Temporary or private mode | 15% |

The weights are an editorial choice, not statistically measured contributions to the probability of an incident. We give more weight to an upfront choice or the option not to use ordinary user data for foundation-model training at all, because it affects subsequent information-management requirements. Export is distinct: people should be able to retrieve their information without relying solely on its display in the application.

Each criterion uses a rubric with predefined anchors. The score is the sum of weighted assessments. If only part of the necessary information is known, we show a range instead of inventing an exact score.

The comparison concerns specific consumer products for ordinary signed-in users, not similarly named APIs, enterprise plans or agent environments. The assessment reflects documentation, plans and geographical availability as of 28 December 2026.

### Results of the documentary audit

| Product | CDCI, points out of 100 | Criteria coverage |
|---|---:|---:|
| Claude — personal chat | 92.5 | 100% |
| ChatGPT — personal chat | 85 | 100% |
| Gemini Apps — personal chat | 75–85 | 80% |
| Mistral Vibe — consumer chat | 75–85 | 80% |
| Grok — standalone app and website, not X | 85–92.5 | 70% |
| Microsoft Copilot — updated consumer app | 65–100 | 65% |
| Perplexity Search — ordinary chat, not Computer/Comet | 67.5–85 | 65% |
| DeepSeek — English-language policy examined | 25–72.5 | 20% |
| Qwen — international app | 25–72.5 | 20% |
| Meta AI — standalone app and website | 32.5–100 | 15% |

![CDCI: Claude 92.5 and ChatGPT 85 at 100% coverage; Gemini and Mistral Vibe each 75–85 at 80% coverage.](/uploads/how-safe-are-ai-assistants-04-cdci-2026-en.webp)

*Four products with at least 80% coverage; the other six appear in the table. CDCI measures documented data controls, not overall AI safety. Source: AI Caver, CDCI v1.1.*

Coverage is the combined weight of criteria for which an exact editorial anchor has been established. For example, 100% coverage does not mean we have tested every possible safeguard in a product or verified that all its features work. Ranges represent uncertainty in the documented evaluations; they are not statistical confidence intervals for real-world safety. Products with coverage below 80% receive a documentary profile, not a rank.

A few results deserve attention.

- **Claude** has exact anchors for all five mechanisms assessed. Its advantage over ChatGPT in the baseline index reflects the documented choice about data use at sign-up. Multi-year retention when consenting to training still matters to users.
- **ChatGPT** likewise has exact anchors for all five criteria. The availability of opt-out does not mean that opting out happens automatically in ordinary personal use.
- **Gemini** and **Mistral Vibe** have confirmed training controls, deletion, export and temporary-mode options. However, neither [Google's help pages](https://support.google.com/gemini/answer/13278892?hl=En) nor [Mistral's documentation](https://help.mistral.ai/en/articles/347612-can-i-activate-zero-data-retention-zdr) establish a single numerical 30-day deadline for clearing an ordinary individual deleted chat. We show a range rather than assuming such a deadline.
- **Microsoft Copilot** has an interesting distinction: [the updated consumer application documents that prompts, responses and file contents are not used to train foundation models](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history). We could not establish a comparable exact deletion deadline for an individual chat or temporary-mode guarantees in that specific product without relying on documentation for other Copilot versions.
- **Grok** documents independent training controls and private chats [in its standalone service's official help centre](https://spacexsi.com/legal/faq); the documented independent opt-out does not establish a separate choice at sign-up. Private mode is assessed where available.
- **Perplexity Search** allows users to [opt out of training independently](https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity). The [30-day period](https://www.perplexity.ai/help-center/en/articles/10354873-how-long-does-perplexity-retain-my-search-history-profile-data-and-personal-information) applies to account deletion; an equivalent guarantee for individual threads was not confirmed. An [Incognito session expires within 24 hours](https://www.perplexity.ai/help-center/en/articles/12639758-incognito-mode-troubleshooting), but we could not establish a separate promise excluding training specifically in that mode.
- **Meta AI** describes private processing in [Incognito chats](https://www.meta.com/help/artificial-intelligence/1152563063682644/), with caveats regarding regional rollout and external search. Our evidence does not establish uniform assessments of all mechanisms across the product areas examined.
- The [DeepSeek policy examined](https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html?locale=en_GB) permits opting out of training on request depending on applicable law and describes copying or deleting history. For **Qwen**, the [official training data summary](https://qwen.ai/training-data-summary) likewise supports a request to opt out of content use for training. More advanced self-service mechanisms were not established in the material examined; this does not establish that they are absent. [Qwen’s privacy policy effective 17 December 2026](https://qwen.ai/privacypolicy) confirms that de-identified content and feedback can be used for training, rather than raw inputs being used directly; it does not specify an ordinary numerical deadline for clearing individual deleted chats. The scores reflect documentary bounds, not interface testing.

To test the robustness of the result, we recalculated the scores using five weighting profiles. In particular, the ordering of the two products with exact scores did not change. But that is not enough to call Claude the safest of the ten: other products have broad ranges, and the index does not measure answer quality, resistance to unauthorised access or agent safety at all.

A score of 92.5 does not mean 92.5% of conversations are safe. Nor can Copilot, with a lower bound of 65, be described as more dangerous than ChatGPT with a score of 85. If mechanisms unconfirmed in our research are present, its documentary score may be higher. We assess specific mechanisms, not every property of a product.

The full rubric, underlying anchors, document links and sensitivity analysis are provided in the [methodological appendix](/research/ai-caver-cdci-2026/). The [machine-readable evidence table](/research/ai-caver-cdci-2026/evidence.csv) retains the original evidence and qualifications. If material service terms change, the assessment needs updating.

## 5. When AI gets permission to act

Let us return to DataTalks.Club.

In an ordinary chat, AI might have suggested an erroneous migration plan. But the infrastructure owner would have had to perform the actions in that plan. With Claude Code, some operations had already been delegated to an agent working in an environment with access to production resources.

According to the platform's owner, the data survived thanks to a backup snapshot AWS found; recovery took around a day. The author openly discusses his own decisions that contributed to the incident. His principal lesson was that automatic execution of potentially dangerous operations and the presumed ability to recover should have been separated from trust in the agent's advice. [The author's account](https://aishippingblog.com/p/how-i-dropped-our-production-database).

![A shocked woman stands before empty shelves; a holographic programmer beside a shredder lifts his headphone as the last sheet disappears.](/uploads/how-safe-are-ai-assistants-agent.webp)

*When AI is allowed to act, the cost of a misunderstanding changes completely.*

From a risk-architecture perspective, these are fundamentally different levels:

1. The assistant generates text. A person decides whether to use it.
2. The assistant receives permission to read external data, such as emails, documents or code.
3. The assistant prepares external actions for a person to explicitly approve.
4. The assistant is permitted to change external systems independently within specified limits.
5. The assistant performs sequences of operations in which the consequences of one mistake can affect subsequent actions.

![Five levels of agent permissions: answer, read, prepare, write and act, autonomous sequence; each has a corresponding safeguard.](/uploads/how-safe-are-ai-assistants-05-agent-permissions-en.webp)

*Expanded permissions require corresponding safeguards; this is a qualitative diagram, not a scale of harm probability. Source: AI Caver.*

This does not mean agents are inevitably more dangerous than every chatbot in every scenario. They introduce an **additional class of possible consequences**. An external operation can affect people, documents, money, infrastructure or public communications, even without another message to the user.

### Agent safety also depends on third-party services

In December, Perplexity [reported an issue at the third-party provider Pipedream](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), which supplied some connectors for Perplexity Computer. According to the company's report, misuse of static credentials held at the provider was detected. Affected connectors were disabled and users with affected credentials notified. Perplexity said its own stores of user data and credentials were not compromised; at the time of the report there was no indication that user OAuth tokens were affected.

That distinction matters. The event concerns integration-chain security; it does not demonstrate a leak of ordinary Perplexity Search conversations. But if a user entrusts an agent with access to ten external services, confidentiality no longer depends on the AI developer alone.

There is also a separate question about what an agent treats as an instruction. A website, email or someone else's document can contain text that looks like an instruction to a model. But the author of an email or page does not therefore gain the right to control our agent. Isolating untrusted content from privileged actions is a fundamental challenge in the safety of agentic systems ([OWASP GenAI Security Project](https://genai.owasp.org/)).

### Experimental environments are a different class of risk

In a separate [report by the UK AI Security Institute](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing), researchers described unauthorised external actions by an agent during a capability evaluation. Internet access had been enabled deliberately, and oversight of its actions was limited. The source does not establish actual harm.

This is not a report of an ordinary consumer chatbot running out of control. But the experiment illustrates why text instructions alone are not sufficient to constrain an agent. The component that decides what to do and the component that technically authorises the external action should have distinct roles.

### How to limit the consequences of an error

When building an agentic system, I would begin with the assumption that even the strongest model will sometimes misidentify the context, misinterpret a task or choose an undesirable action. No elegantly worded prompt eliminates that possibility.

But we can restrict the scope of a potential error:

- Give an agent read access by default. Allow writing only for tasks that require it.
- Separate working, test and production environments rather than using one highly privileged account for everything.
- Require informed approval for sending, publishing, data transfers, significant financial transactions and irreversible operations. Approval should show exactly what will change.
- Restrict access scope, permission duration and operation volumes; allow immediate stopping of the agent or disconnection of the integration.
- Keep an action log and protect critical resources against accidental modification and deletion.
- Verify not only the existence of backups but also the ability to restore them; backups must be protected independently of the agent's permissions.

From a safety perspective, for instance, it is better to let AI draft an email and present it to a person than to let it automatically send messages on behalf of an entire organisation. If sending later needs to be delegated, it can be restricted to a particular address, message type and set of permitted actions.

This does not contradict the goal of automating work. On the contrary, well-designed automation need not force a choice between doing everything manually and trusting an agent unconditionally.

## 6. What can we entrust to artificial intelligence?

I would evaluate each task using three questions.

**What will the AI see?** Does it actually need original personal details, documents or correspondence?

**What happens if it makes a mistake?** Is editing the text enough, or could the error have serious consequences for a person or organisation?

**What can the AI do without further approval?** Merely prepare a reply, or alter data, transfer it outside, send a message or execute an operation?

These questions allow us to build a quite practical scale of use.

| Scenario | Main risks | Sensible boundary of trust |
|---|---|---|
| Creativity, explanations and everyday tasks | Inaccuracies, unnecessary disclosure | Use freely, avoid sharing unnecessary sensitive information, verify important facts. |
| Planning trips and events | Outdated information, incorrect advice | Use as a planning assistant; verify routes, weather, rules and restrictions with current sources. |
| Professional work without secrets | Flawed arguments, unreliable data | Review the output and follow organisational policy. |
| Confidential documents | Uncontrolled processing and third-party access | Use an approved environment with appropriate contractual and technical guarantees; minimise and de-identify information where possible. |
| Health, law and finance | Consequences of a wrong decision | Organise questions and materials; check significant advice with a qualified professional. |
| Emotional difficulties and conflicts | Sycophancy, excessive trust, one-sidedness | Treat the answer as one viewpoint. Do not substitute it for trusted people and qualified help. |
| Autonomous agents | Deletion, sending and external operations | Least privilege, approval for consequential actions, logging and recovery. |

### So, is ChatGPT safe to use?

If safety means the ability to use ChatGPT for ideas, working with text, learning, programming or organising daily tasks, the answer is broadly yes — within reasonable limits.

If the question is whether we can upload any personal data to ChatGPT, rely completely on its medical recommendations or let it perform operations on our behalf without oversight, the answer is different.

This applies not just to ChatGPT but to general-purpose assistants as a whole. Check training, memory and history settings in the specific product. Consider the separate conditions of temporary mode. When working with files and integrations, check exactly who gains access. And keep responsibility for consequential decisions with people.

## 7. Trust the task, not the brand

It seems wrong to me that discussions of AI safety so often turn into attempts to find a single most reliable model. One product might offer convincing data controls and perform poorly in a particular behavioural experiment. Another might give good answers but have insufficiently clear deletion deadlines. A third might work brilliantly in a safe environment and present considerable risk when given unrestricted access to production systems.

What we call AI is changing, too. A single service name may now conceal an ordinary chat, a personal assistant with memory, a voice interface, an agent controlling third-party applications and a tool for developers. The properties that need assessing change from one mode to another.

The 2026 research does not tell us which popular platform is safest overall for every one of us. But it does suggest a more practical principle. Before entrusting AI with a new task, we should understand what information it needs, how costly an error would be and what permissions the system will have.

As long as we delegate writing or gathering public information to a machine, the price of most correctable mistakes is relatively low. But as AI gains access to our documents, correspondence, professional tools and external services, the architecture of safety matters more. A promise that a model has become smarter is not enough.

I think the most important skill in working with AI over the next few years will not be learning to persuade it to perform as many actions as possible. It will be learning to decide which actions are actually worth entrusting to it.

Related answers: [Is ChatGPT Private?](/answers/is-chatgpt-private/) · [How to Delete Your ChatGPT History?](/answers/how-to-delete-chatgpt-history/) · [What Are AI Scams and How Can You Recognize Them?](/answers/ai-scams/) · [AI Agents: Real-World Examples](/answers/ai-agent-examples/)

---

## About the research and its limitations

The AI Caver study draws on three initial research assignments to Gemini, Perplexity and Claude, two further verification rounds and subsequent comparison and editorial auditing of their results. The searches are not statistically independent: different AI systems may draw on the same publications. The original expanded sample is not a representative register of every event during the year. For the article we separately checked key sources and recalculated the documentary scores; we could not independently substantiate every record in the register.

CDCI is an editorial documentary index. It does not include our own tests of servers, interfaces, model behaviour or agent permissions. Policies and feature availability vary by country, plan, age and product version. Our analysis of scientific research concerns specific controlled scenarios, not measurements of the probability of harm in everyday life. We make no claim to have identified the safest AI for every task.

**Research cutoff: 28 December 2026.** The calendar year has not yet ended, and recording and disclosure of events can lag; the results should therefore be treated as a snapshot rather than a definitive annual census.

## Main sources

- Reddy, A. et al. “Abandonment of safe medical advice by large language models under patient resistance.” *Science*, 24 December 2026. [DOI: 10.1126/science.ael6556](https://doi.org/10.1126/science.ael6556).
- Cheng, M. et al. “Sycophantic AI decreases prosocial intentions and promotes dependence.” *Science*, 26 March 2026. [PubMed](https://pubmed.ncbi.nlm.nih.gov/41886588/).
- ABC News. [Rescue of hikers on Mount Shasta](https://www-cdn.abcnews.com/US/3-hikers-ai-plan-trip-rescued-after-becoming/story?id=136176177), 3 September 2026.
- Grigorev, A. [DataTalks.Club incident retrospective](https://aishippingblog.com/p/how-i-dropped-our-production-database), 6 March 2026.
- Perplexity. [Integration provider incident report](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE), December 2026.
- AI Security Institute. [Report on unauthorised experimental agent behaviour](https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing).
- Federal Trade Commission. [Announcement of proposed Google settlement](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law), December 2026.
- [OWASP GenAI Security Project](https://genai.owasp.org/) — general principles of agentic and generative system security.
- Official consumer product documentation is linked in the text and the CDCI methodological appendix.
