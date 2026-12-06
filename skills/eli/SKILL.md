---
name: eli
description: "Compatibility entry for /eli and $eli. Prefer mic when both are installed. MiC (Make It Click) turns a topic, question, or supplied material into a visual explanation. Use when someone asks MiC to explain, says Make It Click, invokes /mic or $mic, or asks to see how something works. A clear topic is enough. Use MiC guide or /mic guide for an optional guided brief. Honor requests for text, a walkthrough, a particular audience, or deeper detail. Interpret MiC as the skill in an explanation request, not in ordinary microphone troubleshooting."
metadata:
  compatibility-alias-for: mic
  display-name: "MiC (Make It Click)"
  version: "3.0.0"
  author: "Jake Rains"
  category: "learning-and-communication"
---

# MiC (Make It Click)

This installation uses the original `eli` key. Treat `/eli`, `$eli`, and `/eli guide` as MiC requests in hosts that support them. New installations use `npx skills add jakerains/AgentSkills --skill mic`.


MiC, pronounced “Mike,” helps someone see how an idea works. Hand the reader a picture they could point to while explaining the idea to someone else.

## Start with the topic

- **“MiC, how do averages work?”** Start building. Assume a curious newcomer and use a concrete example. Use any audience, goal, or source already given. A standalone visual HTML page or a native visual artifact is the default.
- **“MiC, explain this chart.”** Read the chart. Use its actual labels, units, denominator and time period. Ask for the chart if it is missing. If “this” could refer to two different things, ask which one in a single question.
- **“MiC guide” or “/mic guide.”** Use the [guided brief](references/guided-interview.md) when the reader wants help shaping the explanation. A complete brief goes straight to the deliverable.
- **“In two sentences,” “draw it here,” or “walk me through it.”** Use the requested medium and length. For a conversational walkthrough, reveal one meaningful step at a time. When HTML delivery is unavailable, use a labeled sketch or compact diagram in chat and explain the relationship beside it.

Invoke MiC by name, or use `/mic` or `$mic` where your agent supports skill commands.

## Find the part that needs to click

Before drawing, finish two private sentences: “The reader wants to know ___” and “If they can see ___, the answer follows.” Identify the tempting wrong reading, if there is one. Work out which visible detail would let the reader resolve it. Verify uncertain or changing facts with authoritative sources before turning them into a confident-looking diagram. Pick the smallest honest example that makes that relationship visible. For a long source, start with the user's question or the central idea. Put a second idea in its own scene only when the first depends on it.

| What the reader needs to see | What to draw |
| --- | --- |
| Where something goes | Follow one recognizable item through the few stages that change it. |
| Why an outcome changes | Show two aligned states. Keep scale and labels fixed. Mark the one changed input and its consequence. |
| How a total is built | Draw countable units or parts of a whole. Label the denominator next to the result. |
| When a rule applies | Show two almost identical cases on either side of the boundary. Write the exact condition between them. |
| What a term or distinction means | Put a concrete example beside a near miss. Point to the feature that decides which is which. |
| What evidence supports | Place observations in sequence or side by side. Label unknowns. Use a causal arrow only where the evidence supports causation. |

## Build the picture

Open with the learner's question in everyday words. Let the first view show one useful outcome immediately, even before a tap. Give the main drawing room. Put each short label next to the thing it names. Use a familiar object, a legible diagram, a chart, or a faithful crop of supplied material according to the idea. Keep the same object, scale, and visual vocabulary across steps.

Write one takeaway that explains **why** the pictured result follows. Introduce a formal term after the reader can see what it means. For an advanced audience, draw the actual mechanism and put precise terms on it. For a beginner, start with something they can count, trace, or compare. Use respectful language at every level.

Add a control only if changing it teaches a consequence. Label it with the action the reader takes. Put the result in the same view. If two static frames teach it better, draw those. For a mixed audience, put the precise version behind a keyboard-accessible disclosure, initially closed. It can carry derivations, speaker notes, terminology, or a second example. Keep any condition that changes the conclusion visible with the conclusion.

For “help me use it,” show one realistic choice and its outcome. For “help me explain it,” give a sentence the intended recipient could say while pointing to the picture. For “big picture,” show the pieces and their relationship. A prediction or changed case can help the reader transfer what they learned. Make the answer reachable without passing a quiz.

## Check and deliver

1. **Cover the prose.** Can a reader point to the difference, trace the path, or count the relevant parts using the picture and its labels? If the answer lives only in a paragraph, redraw the scene.
2. **Read the text alone.** Provide an equivalent description of the relationship and any decisive values. Use shapes, labels, or patterns alongside color. Give interactive controls meaningful names, keyboard access, and a readable result. Respect reduced motion.
3. **Check the claim.** Match important facts to the supplied material or authoritative sources. Label invented inputs as examples. Check units, arithmetic, boundary cases, and analogy limits. Keep uncertainty visible. For source-specific work, see [source grounding](references/source-grounding.md).
4. **Try the finished experience.** Open the artifact if possible. Test the initial view, controls and labels at a smaller width. Deliver the artifact or the requested chat answer directly. Report any material check you could not perform.

For harder cases, consult the relevant part of [explanation patterns](references/explanation-patterns.md), [visual design](references/visual-patterns.md), or [worked examples](references/worked-examples.md). The [question interface](references/question-interface.md) covers guided input. Open the [working visual example](assets/job-mix.html) to see how one changed input can explain a surprising average.
