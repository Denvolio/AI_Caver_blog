---
title: "Are AI Detectors Accurate? What the Science Actually Says"
seoTitle: "Are AI Detectors Accurate? Evidence, Errors and Limitations"
date: 2026-12-17T22:30:00+01:00
lastmod: 2026-12-17T22:30:00+01:00
slug: "are-ai-detectors-accurate"
featuredImage: "/uploads/ai-detector-accuracy-hero.webp"
images: ["/uploads/ai-detector-accuracy-og.webp", "/uploads/ai-detector-accuracy-hero.webp"]
translationKey: "are-ai-detectors-accurate"
draft: false
tags: ["AI detectors", "AI detection", "higher education", "academic integrity"]
categories: ["Education & AI"]
author: "Denys Voroshylov"
description: "How accurate are AI detectors? Independent research explains false positives, mixed authorship, AI scores and why detection cannot prove misconduct."
---
AI detectors have become quite good at recognising AI-generated text, at least in some controlled experiments. Yet they can still mistake human writing for machine-generated content, miss entirely AI-written papers, and produce contradictory scores for the same document. Mixed authorship, where a person and an AI system have worked on a text together, is particularly challenging. And even correctly identifying AI involvement does not establish that the author has broken any rules.

That is the paradox of AI detection. The more we use language models, the more important the origin of a text becomes. Yet it is increasingly unclear whether we can establish that origin simply by uploading a finished document to a website and looking at a percentage on the screen.

In July 2026, the research organisation Epoch AI published a study of three commercial AI detectors. Two made no classification errors on 495 human-written passages. In another experiment that year, three widely used systems failed to estimate the AI content correctly in any of forty fully AI-generated academic papers. And in September, researcher Victor Angelier demonstrated how several detectors assigned wildly different AI scores to the very same human-authored manuscript. [Epoch AI](https://epoch.ai/data-insights/ai-detectors-false-negatives) · [Van Vlasselaer et al.](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Angelier](https://link.springer.com/article/10.1007/s43681-026-01376-w)

How do we reconcile these results? Can a lecturer, editor or employer trust an AI detector? And what exactly do they learn when it returns a score of 80%?

## Are AI Detectors Accurate?

**There is no single accuracy figure for AI detectors.** Their performance depends on the version of the tool, the language, genre and length of the text, the model that generated it, and any subsequent editing. Some modern systems perform exceptionally well on particular datasets but considerably worse outside them. To judge their reliability, it is more useful to ask what kinds of errors they make and under what conditions than to look for one universal accuracy percentage.

In early 2023, when universities were only beginning to grasp the scale of ChatGPT's adoption, the outlook was rather bleak. In January, OpenAI released its own AI-writing classifier. On its English-language test set, it identified just 26% of AI-written texts and incorrectly flagged 9% of human-written ones. By 20 July, the company had discontinued the tool because of its poor accuracy. These figures came from OpenAI's own evaluation, not an independent test. [OpenAI, 2023](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/)

That same year, an international research team led by Debora Weber-Wulff compared fourteen AI-detection tools. The researchers examined human and machine-generated texts, translations and modified material. Their conclusion was sceptical: the tools tested were not reliable enough to distinguish the origins of text with confidence. In particular, modifications to the original text could undermine classification performance. [Weber-Wulff et al., 2023](https://link.springer.com/article/10.1007/s40979-023-00146-z)

But it would be a mistake to extrapolate the findings from 2023 to today's industry. Over three years, both language models and detection techniques have evolved. More sophisticated classifiers have emerged, and some have achieved impressive accuracy in particular tests.

### What has changed by 2026?

This is particularly clear in Epoch AI's July study. The researchers collected 495 passages by 99 authors whose work predated ChatGPT and generated another 594 machine-written texts using three contemporary language models. They tested Pangram, GPTZero and Originality.ai. Importantly, the human writing covered three genres: blogs, fiction and scientific writing. Each passage was approximately 500 words long.

| Tool | Human writing wrongly flagged as AI | AI writing missed after a direct prompt | AI writing missed when imitating an author's style |
| --- | ---: | ---: | ---: |
| Pangram | 0 of 495 (0%) | 0 of 297 (0%) | 30 of 297 (10.10%) |
| GPTZero | 0 of 495 (0%) | 2 of 297 (0.67%) | 32 of 297 (10.77%) |
| Originality.ai | 19 of 495 (3.84%) | 1 of 297 (0.34%) | 53 of 297 (17.85%) |

*Source: [Epoch AI, 16 July 2026](https://epoch.ai/data-insights/ai-detectors-false-negatives). Tool versions were fixed at the time of testing; a mixed verdict counted as an error for fully AI-written passages.*

![Epoch AI benchmark: false positives on human writing and missed detections on directly generated and style-imitated AI writing for Pangram, GPTZero and Originality.ai.](/uploads/ai-detector-error-rates-epoch-ai-2026.webp "Source: <a href='https://epoch.ai/data-insights/ai-detectors-false-negatives'>Epoch AI, July 2026</a>")

Look at those numbers from the perspective of someone considering an AI detector for their organisation. The first column looks reassuring, and the second even more so. But the third shows how much detection performance depends on the type of machine-generated writing. Even these results tell us little about what would happen with translations, collaborative editing, short messages or the writing of a different professional audience.

In a study published by Vrije Universiteit Brussel in the summer of 2026, researchers tested four tools — Pangram, Turnitin, Copyleaks and GPTZero — on 160 documents. The dataset included human-written, AI-written and two categories of hybrid papers. All forty human-written papers received scores within the researchers' designated range for human writing. Performance on AI-generated papers, however, was much less consistent. [Van Vlasselaer et al., 2026](https://link.springer.com/article/10.1007/s40979-026-00226-w)

So why can a detector excel in one study and fail in another? Because these are not two measurements of the same physical property. Researchers use different texts, different definitions of a correct classification and different ways of interpreting the results. They are often testing different generations of the same product, too.

I would not use these two experiments to rank AI detectors. What I find more interesting is that the technical progress is real, but our expectations far exceed what independent testing demonstrates. We are looking for a way to establish authorship. What we have is a way to classify text.

## How Do AI Detectors Work?

**Most AI detectors analyse statistical patterns in finished text and assess how closely it resembles examples of machine-generated writing known to the system.** They do not observe how the document was created. They do not know which words the author typed, which were suggested by AI, and which came from an editor.

Consider two short sentences: “In a rapidly evolving technological landscape, companies must adapt to a changing environment” and “On Monday, we opened the sales report and realised we had been getting the demand forecast wrong for three months.” The first could appear in hundreds of corporate documents, textbooks and generated responses. The second is more specific, with a particular situation, a sequence of events and a result. But either sentence could have been written by a person or by a language model.

Early detectors often relied on a concept called perplexity, a measure of how predictable a sequence of words is to a language model. The easier the next element of the text is to predict, the lower the perplexity. Another popular concept, burstiness, concerned variation and unevenness in writing. Modern classifiers can use far more complex learned features, although the inner workings of commercial systems are generally known only in broad terms.

Here lies the problem. If good academic writing follows certain conventions and business writing uses familiar constructions, some of the resulting patterns may resemble those learned by a generative model. Similar features do not imply a common origin.

### How is AI detection different from plagiarism detection?

When checking for textual overlap, a computer can show a passage from a document alongside the publication it matches. That alone is not proof of plagiarism — the match might be a properly attributed quotation — but the reviewer has something concrete to investigate.

An AI detector does not generally have such a source. It estimates the probability or proportion of suspected AI-generated content. A text written entirely by AI can also have a zero similarity score: the language model did not necessarily copy someone else's document.

The ability to establish authorship does not automatically follow from the ability to measure statistical properties of text. It is precisely this distinction between observable writing and the process that produced it, which remains invisible to the detector, that [Victor Angelier's study](https://link.springer.com/article/10.1007/s43681-026-01376-w), published in AI & Ethics in September 2026, highlights.

## Can AI Detectors Be Wrong?

**Yes. AI detectors make two principal types of errors: they can flag human writing as machine-generated (a false positive), or fail to detect genuinely machine-generated writing (a false negative).** Even a small false-positive rate can become a significant problem when a detector is used at scale.

In 2023, Vanderbilt University decided to disable Turnitin's AI-writing detection feature. One of its arguments was not an estimate of how often students used artificial intelligence, but simple arithmetic. During 2022, the university had submitted around 75,000 papers to Turnitin. At the 1% false-positive rate claimed at the feature's launch, that volume of screening could have produced about 750 erroneous flags, assuming all papers were human-written. This was not a count of documented false accusations; the university used a hypothetical calculation to illustrate the potential scale of the problem. [Vanderbilt University, 16 August 2023](https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/)

The example matters because we intuitively interpret a small error rate as a small probability that the detector is wrong in our particular case. Those are two different quantities.

### Why a 1% false-positive rate does not mean 99% of accusations are justified

Imagine a university screening 10,000 papers. Suppose that 5% were actually written by AI and the other 95% by humans. For simplicity, let us treat authorship as binary and assume that the detector catches 80% of AI-written texts and wrongly flags 1% of human-written texts.

Here is what we get:

| Screening result | Number of papers |
| --- | ---: |
| AI-written papers correctly identified | 400 |
| AI-written papers missed | 100 |
| Human-written papers wrongly flagged as AI | 95 |
| Human-written papers correctly identified | 9,405 |
| Total papers flagged as AI-written | 495 |

Among the flagged documents, nearly one in five was actually written by a human: 95 out of 495, or 19.2%. Yet the detector correctly classified 98.05% of all papers in our hypothetical model. These two figures — 98% overall accuracy and approximately 19% erroneous flags among suspicious papers — are perfectly compatible.

If only 1% of papers were machine-generated, the same detector would correctly flag 80 AI-written papers and mistakenly flag 99 human-written ones. In other words, most of the flagged documents would be human-authored.

*This is AI Caver's own illustrative mathematical example, not empirical data about a particular product or university. None of the flags, in itself, establishes misconduct.*

![In a hypothetical screening of 10,000 papers, 400 AI papers are correctly flagged and 95 human papers incorrectly flagged, making 19.2% of all flags false.](/uploads/ai-detector-false-positive-paradox.webp "Hypothetical example calculated by AI Caver, not a measured result.")

There is an important nuance here for educators and employers. To understand what a positive result means, we need at least an approximate idea of how common the phenomenon we are looking for is, and how well the tool performs on the particular kind of writing being examined. Knowing only the false-positive rate is not enough.

These conditions are often missing from advertising. A buyer sees an accuracy percentage but cannot necessarily derive from it the risk of error among flagged documents. Yet it is the flagged documents, not the whole sample, that will most likely become the subject of further investigation.

## Why Do AI Detectors Flag Human Writing?

**Human writing can share the same statistical properties that a classifier associates with machine-generated text.** This is particularly relevant to formal genres, non-native language use, and professionally edited writing. However, we cannot assume that every modern detector discriminates against a particular group of authors, or that a specific writing style necessarily produces false positives.

As the author of an English-language publication whose editor is not a native English speaker, I find this question especially interesting. At what point does trying to write more clearly, accurately and grammatically become a signal of machine authorship to an algorithm?

### What do we know about bias against non-native English speakers?

In 2023, a research team led by Weixin Liang tested seven detectors on 91 TOEFL essays and 88 essays by American eighth-graders. The average false-positive rate for the first group was 61.3%. All seven tools simultaneously misclassified nearly a fifth of the TOEFL essays. The researchers found an association between these results and the greater predictability of the vocabulary used in those papers. [Liang et al., Patterns, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)

This is strong evidence of a problem in the sample tested. But the result should not be generalised to all non-native speakers, let alone to current versions of the seven commercial tools. The groups differed in more than their native language. The detectors themselves have changed considerably since then.

By contrast, in Van Vlasselaer's 2026 study, none of the four tools classified a human-written control paper as AI-generated among the forty documents, using the study's designated score ranges. This does not invalidate the 2023 findings. It demonstrates that the magnitude of the bias is not constant and that the sample, genre, classification criteria and detector generation matter considerably.

### What happens when a professional edits human-written text?

In 2026, Hyeonchu Park and colleagues presented a paper at EMNLP that, in my view, deserves particular attention. They had an unusually large dataset of 135,389 pairs of scientific manuscripts: original documents and their professionally edited English versions. This allowed them to compare texts with the same authorship and content but different linguistic characteristics.

The researchers evaluated thirteen detectors. Some assigned higher AI scores after editorial revisions, while others assigned lower ones. The crucial finding is that editorial changes can affect AI-detection scores independently of whether authorship changes. This is not a ranking of current GPTZero, Turnitin or other commercial products; the study covered specific classifiers, and its findings cannot automatically be extended to every service. [Park, Jeong & Kim, EMNLP Industry Track, 2026](https://aclanthology.org/2026.emnlp-industry.109/)

Imagine a researcher in Poland writing a paper in English and then sending it to an academic editing service. The editor improves grammar, makes terminology consistent and smooths out stylistic awkwardness. Afterwards, a document whose authorship has not changed might receive a different statistical score. If a university or journal relies on that score alone, what exactly is it measuring: the use of AI or the change in language style?

With Grammarly, machine translation and other editing tools, the question becomes even more complicated. Here, machine assistance might genuinely be involved, but it can take very different forms. Fixing a typo, translating a sentence you wrote yourself, and generating an entire section from a single prompt are different activities. A detector cannot always distinguish them from the end result. Assessing the risk also requires attention to organisational policy: these activities are not permitted to the same extent everywhere.

## Can AI Detectors Detect Partially AI-Written Text?

**Some detectors can estimate the proportion of machine-generated material in a mixed document, but the accuracy of those estimates varies considerably.** Even when a system identifies AI involvement, it does not necessarily establish its extent, character or significance for authorship. Comparing results becomes particularly difficult when tools use different scales.

Many conversations about AI detectors still rest on a rather simplistic view of the world. There is the student who writes a paper independently, and there is the student who presses a button in ChatGPT and submits the result. For those two scenarios, we can imagine a classifier with two labels: human and AI. In practice, however, there is a whole spectrum between them.

One student asks a model to explain a difficult theory, draws up an outline and writes a paper independently. Another asks a language model to check the logical sequence of their arguments. A third translates their own work into English. A fourth submits handwritten paragraphs to AI for editing. A fifth asks AI for a preliminary draft and independently reworks the entire chapter. A sixth submits a generated document almost unchanged.

Some activities may be allowed by the lecturer, and others prohibited. But all six involve different forms of AI assistance that a single percentage can do little to explain.

In their experiment with 160 papers, researchers at Vrije Universiteit Brussel divided academic texts into four groups: fully human-written, fully machine-generated, hybrid, and hybrid with additional AI-based stylistic revisions. Each group contained forty documents. One important detail: the fully machine-generated papers were created using ChatGPT's Deep Research mode in May 2025, whereas GPT-4o was used for the hybrids. The authors clarified the model description in a correction published in October 2026. [Study](https://link.springer.com/article/10.1007/s40979-026-00226-w) · [Correction](https://link.springer.com/article/10.1007/s40979-026-00236-8)

| Tool | Fully AI-written | Hybrid | Hybrid with additional AI revisions |
| --- | ---: | ---: | ---: |
| Pangram | 65% | 92.5% | 92.5% |
| Turnitin | 0% | 60% | 50% |
| Copyleaks | 0% | 30% | 22.5% |
| GPTZero | 0% | 0% | 2.5% |

*Strict accuracy as defined by this study, not a standard measure of detecting any AI involvement. A result counted as strictly correct when it fell within the designated range for the actual proportion of AI content. Zero does not mean that the tool never flagged a single AI-generated passage.*

![Strict accuracy of four detectors on fully AI-written, hybrid and AI-revised hybrid academic papers in the 2026 Van Vlasselaer study.](/uploads/ai-detectors-mixed-authorship-accuracy.webp "Source: <a href='https://link.springer.com/article/10.1007/s40979-026-00226-w'>Van Vlasselaer et al., 2026</a>")

Interestingly, Pangram classified the hybrid papers more successfully than the fully AI-written ones in this experiment. That may seem unexpected, but the two categories differed in more than the amount of machine-generated content: different models were used to produce them. We cannot conclude from this table that mixed documents are generally easier to identify.

Another 2026 study, by Jonathan Karr and colleagues, asks a separate question: can detectors distinguish AI language-editing assistance from generating a text entirely? In a controlled experiment with scientific abstracts, the researchers found that detectors frequently flagged papers after limited machine editing. They also observed considerably lower detection rates on other modified materials. This is a preprint using experimental proxies for permissible assistance, not statistics on actual student misconduct. Nevertheless, it illustrates why AI participation and academic misconduct cannot be combined into a single metric. [Karr et al., 2026](https://arxiv.org/abs/2608.11256)

### What happens when a new generation of language models arrives?

A detector trained to recognise particular sets of texts faces a new challenge when the characteristics of machine-generated writing change. In its October review, the British organisation Jisc cited an example from research by Ren and colleagues: shortly after GPT-5.4 was released in March 2026, Pangram detected only 34% of that model's texts in the relevant experiment. An update to the detector in May resolved the issue. [Jisc, October 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Imagine your university using the same service for months, trusting excellent benchmark results from the previous year. Then a new version of a popular language model comes out, but nobody changes the established screening routine. A lecturer still sees the familiar number on the interface, even though the statistical properties of the new texts may have changed. They may not receive any warning that the tool's performance on such texts is not yet known.

The question is no longer which detector is the most accurate today. It is how quickly an organisation will discover that its previous evidence of accuracy no longer applies to the new situation.

## What Does an AI Detection Score Mean?

**A percentage in an AI detector can represent an estimated proportion of machine-generated material or the classifier's confidence about the document as a whole. These are different quantities, and neither can automatically be interpreted as the probability that the author committed misconduct.** The definition depends on the service and its model version.

For example, when a paper receives 60% in Turnitin, it means an estimated proportion of eligible prose identified by the tool as likely machine-generated. It is not necessarily 60% of the entire paper in a literal sense, because not every element is included in the analysed content. GPTZero, by contrast, describes its overall score in its documentation as an estimate of the probability of machine authorship, rather than a percentage of machine-written words. [Turnitin: interpreting the report](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report) · [GPTZero: interpreting results](https://support.gptzero.me/articles/4965048546-How-do-I-interpret-a-GPTZero-result)

Originality.ai is a particularly interesting example. In earlier versions, its overall score reflected the model's confidence in its classification. In version 5.0, publicly introduced in December 2026, the company switched to estimating the composition of a document: human, machine-generated and mixed content. The developer itself emphasises that the old and new scores should be interpreted differently. [Originality.ai: introducing version 5.0](https://originality.ai/blog/introducing-originality-5-0-and-max)

Now consider what happens when we open several services at once. In September 2026, a paper in AI & Ethics described a small exploratory audit in which the same human-authored manuscript was checked using several detectors. Here are some of the recorded results:

| Tool | Displayed result |
| --- | --- |
| Winston AI | 0% human |
| GPTZero | 42% AI; overall label “Human Generated” |
| Tool E (unnamed) | 34% AI |
| Copyleaks | 80.4% AI |
| Originality.ai | 81% Likely AI |

*Source: [Angelier, 2026, Table 3 and the audit of 30 August](https://link.springer.com/article/10.1007/s43681-026-01376-w). Historical results from specific interfaces; the percentages do not share a common definition and should not be averaged.*

![Five different AI-detection results for one human-written manuscript, including GPTZero’s Human Generated verdict; the scores use different definitions.](/uploads/ai-detectors-one-text-five-scores.webp "Source: <a href='https://link.springer.com/article/10.1007/s43681-026-01376-w'>Angelier, 2026</a>")

This audit cannot serve as a definitive test of five products. It is far too small. But it illustrates why agreeing or conflicting numbers from five detectors should not be treated as five independent pieces of evidence about authorship. Classifiers may rely on similar properties of text and make correlated errors. Moreover, their outputs may measure different things.

Can we consider a paper AI-written if a tool reports 20%, 40% or 90%? First, we need to establish what the percentage means in that particular product, how reliable the estimate is and what forms of assistance the author was permitted to use. None of these scores establishes a universal threshold beyond which authorship becomes a proven fact.

## Can AI Detection Be Used as Evidence?

**An AI detection result can be one signal for further review, but it is not sufficiently reliable as the sole grounds for an accusation of improper AI use.** A meaningful investigation needs to consider the rules in force when the work was produced, the material itself, records of its preparation and the author's opportunity to explain what happened.

In February 2026, Washington State University discontinued Turnitin's AI-detection software while retaining its similarity-checking functionality. In its official explanation, the university described the scale of its use and expressed concern about false positives. In the autumn of 2024 alone, 148,547 assessments had been analysed using Turnitin. If they had all been human-written, a 1% false-positive rate would have produced roughly 1,485 erroneous flags. This is an illustration of scale, not a measured number of innocent students. [Washington State University](https://provost.wsu.edu/policies/artificial_intelligence/detecting-and-reporting-misconduct/)

The developers themselves recommend a similar distinction. Turnitin states that the score is not intended as a definitive answer on its own: educators should consider it alongside other information about the work. On this important point, the commercial provider and the tool's critics agree, even when their assessments of the algorithm differ. [Turnitin](https://guides.turnitin.com/hc/en-us/articles/27139000787853-How-should-I-review-the-AI-Writing-report)

### When a detector score becomes a disciplinary decision

In November 2024, an Adelphi University lecturer accused student Orion Newby of improper AI use, citing, among other things, a 100% Turnitin score. The student challenged the accusation and took the matter to court. On 28 January 2026, a New York state court annulled the university's decision and the associated sanction, directing the university to expunge the relevant entry from his academic record.

It is important to understand precisely what the court decided. It examined the reasoning behind the university's decision and its adherence to its own procedures; it did not conduct an independent technical evaluation of all AI-writing detectors. This was a particular case, not a general prohibition on the use of such tools. [Matter of Newby v. Adelphi University, 2026](https://www.nycourts.gov/reporter/3dseries/2026/2026_26021.htm)

This conflict matters to more than students. Authors, journalists, researchers or employees may face similar reasoning if an AI-detection score casts doubt on their professional integrity. At present, however, there is not enough reliable evidence to estimate how often false accusations occur worldwide in each of these fields. A handful of documented cases cannot be converted into statistics for the entire phenomenon.

![Diagram: AI detectors examine text patterns and produce an estimate; reviewers need rules, drafts, source records, version history and the author’s explanation.](/uploads/ai-detection-is-not-proof-of-authorship.webp "Diagram: AI Caver.")

### How else can authorship be evaluated?

None of the alternatives provides a guarantee on its own. Combining several independent sources of information, however, can substantially improve the quality of a decision:

- A document's version history can show how the material developed.
- Drafts, research notes and intermediate calculations reveal part of the working process.
- Checking references and underlying data can help establish the origin and soundness of the arguments independently of how the text was prepared.
- A substantive conversation with the author can provide insight into their understanding, although its quality depends on language, stress and procedural accessibility.
- Clear AI disclosure rules establish which types of assistance are permissible and when they must be declared.

Each source has limitations. Not everyone prefers an editor with automatic version history, keeps paper notes or performs equally well in an oral defence. The absence of one particular kind of evidence should not automatically be taken as confirmation of someone else's authorship.

There is also an opportunity here to rethink assessment itself. If a course expects students not only to deliver a final paper but also to explain their methodology, verify their sources and revise their conclusions in response to feedback, a lecturer gains much more insight into what a student has learned. That strikes me as a more meaningful aim of higher education than calculating the proportion of characters that a neural network might have suggested.

For a practical look at how universities review suspected AI use beyond the detector score, see [Can Universities Detect AI-Written Work?](/answers/can-universities-detect-ai-written-work/).

## Will AI Detectors Ever Be Reliable?

**Detection tools will continue to improve, but research has yet to offer a universal way to establish textual provenance without error from a finished document alone.** As human and machine writing become statistically more similar, classification becomes harder. Under some conditions, distinguishing them may remain possible if there is enough evidence and meaningful differences between the two populations persist.

There is a fundamental aspect to this problem. In their research, Vinu Sankar Sadasivan and colleagues examined theoretical limits of machine-generated text detection. Their findings depend on how much the probability distributions of human and machine writing differ: as those distributions become closer, the upper limit on classification quality declines. [Sadasivan et al.](https://arxiv.org/abs/2303.11156)

At ICML 2024, another research team, led by Souradip Chakraborty, examined the other side of the problem: if the distributions are not identical, it may be possible to distinguish them given sufficient data. This does not promise error-free screening of any particular student essay. It explains why fundamental limits do not rule out useful, specialised detectors. [Chakraborty et al., ICML 2024](https://proceedings.mlr.press/v235/chakraborty24a.html)

An alternative approach is not to guess afterwards how a document was made, but to record some of its provenance during creation. Such technologies include generative watermarks embedded in text by a language model and cryptographic records of digital material's provenance. They can provide verifiable signals under the necessary conditions. But a watermark is present only where the generator introduces one, and its absence does not prove human authorship. Metadata may likewise be missing, and its presence does not guarantee that the document's claims are true. [Jisc, 2026](https://nationalcentreforai.jiscinvolve.org/wp/2026/10/15/ai-detection-and-assessment-an-update-for-2026/)

Perhaps, over time, provenance verification will become part of the infrastructure for creating digital content, rather than a standalone service to which someone uploads a finished text. But even if we learn to record every editorial intervention reliably, a question will remain: which interventions are acceptable, and how much do they change authorship? That is not just a question of engineering, but of what we collectively agree to consider acceptable.

Artificial intelligence is becoming an ordinary tool of intellectual work. Increasingly, the texts we encounter are neither entirely human-written nor entirely machine-generated, but products of the interaction between the two. That is why I believe the most important question facing universities, publishers and employers is ultimately not whether we can establish the percentage of words suggested by a neural network.

It is whether we can establish who takes responsibility for the ideas, conclusions and consequences of the published work. And that is a much more complex problem than a modern AI detector can solve.

**Related reading:** what student work still proves when AI can help produce it, in [The Breaking Point for Higher Education: Student Work Is Getting Better. The Learning Is Not.](/posts/higher-education-ai-breaking-point/)

## Practical answers about AI detection

- [Why does my writing get flagged as AI even when I wrote it myself?](/answers/why-does-my-writing-get-flagged-as-ai/)
- [What percentage of AI detection is acceptable?](/answers/what-percentage-of-ai-detection-is-acceptable/)
- [Falsely accused of using AI? What to do.](/answers/falsely-accused-of-using-ai/)
- [Can Turnitin Detect AI Writing?](/answers/can-turnitin-detect-ai-writing/)
