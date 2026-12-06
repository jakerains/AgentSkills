# Visual patterns and delivery

Read this for a visual page or interactive walkthrough. Apply the standard light design below automatically, without asking the user to select a treatment. Adapt the composition to the teaching point and respect explicit user-supplied requirements and existing project context.

## Contents

- [Default: polished, light, and visually led](#default-polished-light-and-visually-led)
- [Big graphics, few words at every level](#big-graphics-few-words-at-every-level)
- [Large SVG scenes, with purpose](#large-svg-scenes-with-purpose)
- [Motion and optional helper skills](#motion-and-optional-helper-skills)
- [Start with the teaching point, not the controls](#start-with-the-teaching-point-not-the-controls)
- [Choose a visual pattern](#choose-a-visual-pattern)
- [Worked design: a fictional rate-limit walkthrough](#worked-design-a-fictional-rate-limit-walkthrough)
- [Visual meaning and narrative](#visual-meaning-and-narrative)
- [Accessible and readable by design](#accessible-and-readable-by-design)
- [Match the current environment](#match-the-current-environment)
- [Validate what the result claims to do](#validate-what-the-result-claims-to-do)

- [Teaching references](#teaching-references)

## Default: polished, light, and visually led

Use one consistent, general-purpose design for ordinary visual requests and guide-created outputs. Do not present visual presets or ask about colors, fonts, illustration styles, or motion. Honor a different design requirement only when the user supplies it explicitly or the existing project requires it.

- **Light foundation:** white `#FFFFFF` and off-white `#FAFAFA` surfaces, graphite `#1E1916` text, delicate `#E0DEDC` dividers, and generous whitespace. Use a warm neutral `#F5F3F1` locally within objects, not as an overall beige wash. Keep light styling even when the device prefers dark mode. Do not add a theme toggle unless requested.
- **Illustration:** large, purposeful SVG scenes with neutral surrounds, white/paper objects, graphite outlines, small warm-neutral areas, and restrained terracotta emphasis. Make one connection, current edit, or meaningful focus carry the accent. Avoid sepia, amber glow, gradients, shadows, and filters inside the teaching drawing. Preserve meaningful real-world colors when the subject requires them.
- **Typography:** use a clean local system sans-serif stack, sentence case, a clear two-weight hierarchy, readable body text, and large uncomplicated headings. Use a supplied font only when required and available with permission. Do not fetch remote fonts silently or make a missing font block the explanation.
- **Composition:** make the main SVG a substantial teaching stage, roughly half of a desktop opening section or a full-width scene below a short introduction. Let the relationship be visible before the supporting paragraphs. Follow with a small number of purposeful sections, each with one point. Avoid tiny decorative icons, rows of interchangeable cards, excessive badges, and dashboard chrome.
- **Controls:** use a small set of familiar controls beside the state they affect. Preserve an existing project's real components when building within it. A standalone explainer should use ordinary accessible HTML controls without requiring a particular application or framework.

Keep the output's identity appropriate to its subject. Do not import a company's logos, proprietary typeface, product names, or named illustration system merely to describe or achieve the standard design. Use relevant supplied identity assets only when the requested subject or project calls for them.

## Big graphics, few words at every level

The default deliverable is a picture explainer: the reader sees the idea before reading its explanation. This is the standard for all ages, expertise levels, and modes, not a special treatment reserved for Like I'm five.

- **Picture first:** make the explanatory scene the dominant part of each stage. Show the actual relationship, change, or mechanism with recognizable objects, meaningful positions, and readable connections. A large decorative icon above an essay is not a picture explanation.
- **Small reading load:** aim for a short heading, a few direct labels, and one or two short explanatory sentences per stage. Keep words beside what they explain. When more is needed, split the concept into another visual step instead of shrinking the type or adding a paragraph wall. These are composition guides, not a word limit that can override accuracy.
- **Depth on demand:** keep the first view simple. Put derivations, technical detail, additional examples, sources, or speaker notes in clearly labeled optional panels. Keep a condition, exception, or uncertainty visible when hiding it would change the main conclusion.
- **Better explanation at every level:** change the chosen examples, assumed knowledge, vocabulary, and precision. A beginner may see a familiar analogy plus its real-world mapping; an engineer may see the real components and a boundary case. Both receive large diagrams and short text, with further visual steps for extra depth.
- **Meaning over decoration:** use still illustrations, before/after comparisons, or a few purposeful reveals as the concept requires. Interaction must expose a useful rule or change; do not add controls or motion just to make the page feel elaborate.
- **Accessible depth:** supply meaningful descriptions and equivalent text for graphics, and keep optional detail keyboard-accessible. Few visible words is not permission to remove accessible explanations.

For example, a simple caching page can show a request taking a short route to a saved answer and a longer route to fetch a missing answer. A deeper version can add a separate scene showing what happens when the saved answer expires. Both should make the route and outcome visible; the deeper version should not become the same drawing surrounded by several paragraphs. Ground the actual mechanism in the supplied source or label a simplified example.

Before delivery, scan only the pictures, labels, and takeaways. If they do not communicate the main idea, improve the drawing or sequence before adding prose. Then check the full explanation for accuracy and accessible equivalents.

## Large SVG scenes, with purpose

Before drawing, identify what the learner should see and what a mistaken reading would be. Choose a spatial relationship that teaches it: a bracket for a rule applying across replies, a boundary for a limit, a shared base for a dependency, or aligned cases for a comparison. Labels support that relationship; they should not be the only thing explaining it.

Make the primary object the largest meaningful shape. Reserve space for labels before routing connectors. Use clear silhouettes, balanced negative space, consistent outline families, rounded line endings, and a small number of distinctive details. Group related objects; keep stable anchors across states. A large generic symbol floating above paragraphs does not meet the visual brief.

Use inline SVG with a responsive `viewBox`, scoped styles, unique IDs, and an accessible title/description or equivalent nearby text. Keep labels readable at the actual rendered size; enlarge the stage or reduce detail before shrinking text. Include meaningful text equivalents. Do not encode unsupported quantities in shape size, distance, or animation speed.

## Motion and optional helper skills

Animate to explain sequence, change, or comparison. Draw a connector only after both endpoints exist; reveal labels as readable units; use movement to preserve correspondence between states. Avoid decorative loops, floating shapes, glowing backgrounds, and letter-by-letter label reveals. A complete static composition is preferable when motion adds no teaching value.

Use available SVG animation or illustration guidance only when relevant to the teaching brief. Apply it to clear silhouettes, clean scalable paths, purposeful reveals, and meaningful transitions. Prefer inline CSS, SMIL, or browser JavaScript for offline output; do not add a CDN merely because a helper example uses one. Create the needed illustration without starting an unrequested logo or identity project.

Without helpers, use the complete standards in this reference. Never install skills or fetch organization-specific assets merely to achieve the default look. The standard design requires no companion package or proprietary assets.

For animated standalone HTML, use one coherent clock for each coordinated scene. Provide deterministic seeking such as `?t=N` so start, middle, and settled frames can be inspected; make seeking rebuild the same state in both directions. Do not mix unsynchronized CSS timers with a separate JavaScript playback clock. In a host with an existing animation/narration clock, use it instead.

Honor reduced motion with a complete readable composition and instant meaningful state changes. Never leave stroke-dashoffset hiding the diagram when motion is disabled. Provide pause/replay or step controls when needed; a static preference still permits useful controls that change state without animation.

## Start with the teaching point, not the controls

Privately identify what the learner should notice, which relationship must become visible, and what the picture cannot faithfully represent. Select the smallest visual that can carry that explanation. Make these implementation decisions internally; do not turn them into design questions for the user.

A static picture is appropriate when the important relationship is spatial or can be read at a glance. Animation is useful when a change over time matters. Interaction is useful when a learner's action can expose a rule or test a prediction. A static request does not need to be upgraded into an application.

For each guided phase, establish **one point**, **one visual demonstration**, and **one takeaway**. The phase count follows the subject; it is not a fixed requirement. Orient the learner before exposing controls. Make the next action obvious and optional detail visibly secondary.

## Choose a visual pattern

| Pattern | Show | A useful action, when needed | Avoid |
|---|---|---|---|
| Follow an item | One object changing across real stages | Step the item through a hand-off and show the new state | Moving dots whose position has no explained meaning |
| Matched comparison | Two cases with the same baseline and one relevant difference | Toggle the changed condition or align the two views | Unequal scales or changing several factors without explanation |
| Boundary explorer | A rule below, at, and above its threshold | Change one input and reveal the condition and result | A slider that implies continuous behavior for a discontinuous rule |
| Parts to whole | What contributes to an outcome or a number | Change a supported input while retaining labels, units, and definition | Areas, lengths, or counts that imply unsupported quantities |
| Analogy to reality | A familiar scene and its specific counterparts | Reveal the mapping, then a real-world case | An illustration with no explicit connection back to the subject |
| Conditional path | How a condition changes permission or consequence | Choose a scenario and highlight the applicable rule | Invented branches or hidden exceptions |
| Evidence map | Established facts, attributed claims, implications, and unknowns | Reveal sources or compare supported accounts | Causal arrows for relationships that are only chronological |

Use diagrams to show relationships and tables when exact comparison is the point. Do not default to paragraphs in attractive boxes. A card can carry context, but it is not automatically an explanatory visual.

## Worked design: a fictional rate-limit walkthrough

**Demo facts:** a toy service accepts at most three requests in each fixed ten-second window, starting at time zero. Additional requests in that window are rejected, not queued. Completion of a request does not restore allowance. The demo does not automatically retry rejected requests. This is one fictional policy, not a statement about real APIs.

**Teaching target:** allowance belongs to a time window, not to the number of jobs currently running.

| Phase | Demonstration | Takeaway |
|---|---|---|
| Orient | Show the current ten-second window and three labeled allowance positions. State the toy rule. | The rule limits accepted starts within this window. |
| Use the allowance | Let the learner send requests. Update accepted count and remaining allowance with every accepted request. | Each accepted request uses one place in the current window. |
| Cross the limit | The next request is visibly rejected with an adjacent reason, while accepted count stays at three. | An extra request is rejected under this demo's rule, not held for later. |
| Change the window | Advance the demo clock to the next boundary. Reset the window counter without silently resending rejected requests. | A new window supplies a new allowance. |
| Transfer | Show completed jobs and the window count as distinct concepts, or contrast a batch just before and just after a boundary. | Completion and window reset are different events. |

Suitable controls are **Send request**, **Advance demo time**, and **Reset**, introduced only when useful. A simulated clock avoids imposing a real ten-second wait. Label it as simulated time. Text must report the current window, accepted count, remaining allowance, and reason for rejection; color alone cannot do this.

A possible optional prediction asks whether finishing a job restores allowance. Provide a revealable explanation and a skip path. The main demonstration must remain complete without answering it.

The point is not to copy this interface for every topic. Preserve the relationship between action, state, and explanation when designing a different concept.

## Visual meaning and narrative

Place labels next to the objects they describe. Use stable names across phases. Keep key reference objects in place when possible so the learner can see what changed. Distinguish diagrammatic size from measured quantity; label a conceptual illustration when its geometry is not data.

Show the analogy, then show its mapping. Put any limitation that would change the central meaning on the main path. Secondary nuance can use an expandable note. Do not hide the caveat that makes a visually appealing claim false.

Use motion to reveal causality or sequence, not to imply an unverified cause. Let the learner pause, replay, or step through meaningful motion. If removing the animation removes the explanation entirely, supply a static sequence or equivalent state descriptions.

## Accessible and readable by design

Use readable type, clear hierarchy, adequate contrast, and layouts that work at smaller widths. Keep controls operable by keyboard with visible focus and descriptive labels. Use semantic headings and native controls where appropriate. Put meaningful text equivalents beside diagrams; decorative images do not need elaborate descriptions.

Give status changes understandable text, not just color. Avoid changing screen-reader focus on every small update; announce important outcomes without overwhelming the user. Support reduced-motion preferences while preserving the conceptual sequence. Do not require hover, audio, dragging, or precise timing as the only way to learn the point. Caption explanatory audio if present.

A responsive page can reflow instead of shrinking an unreadable desktop diagram. Preserve relationships and reading order in the smaller layout. A check can be skipped without losing navigation or the concluding takeaway.

## Match the current environment

Use capabilities, not a fixed platform-name map. A built-in visual workspace may have required tools, content constraints, or design guidance; follow the actual host's contract. HTML can be shown in that workspace or supplied as a file. Reuse existing project conventions when the user is working in a project.

Without a suitable workspace, prefer one standalone HTML file using embedded CSS, JavaScript, and visuals. Inline SVG and ordinary browser elements can support many explanations without a framework. Do not make a CDN, remote font, module import, fetched JSON file, local server, or API key an invisible requirement. A source link the reader can optionally open is not itself a runtime dependency.

A requested advanced feature can justify a library or a project build. Explain necessary dependencies and verify the resulting delivery rather than promising that every single-file output is offline-capable. Never embed secrets in a client-side page. Do not contact services, add analytics, persist personal data, install packages, or publish externally merely to make an explanation work.

When file creation is unavailable, provide the complete HTML code and brief save/open instructions, with an honest statement about testing limits. Do not promise a native canvas or a hosted site from the platform name alone.

## Validate what the result claims to do

When tools permit, render the actual output and exercise the beginning, end, repeat actions, reset, and important boundary conditions. Inspect animated start, middle, settled, replay, and backward-seek states, not just the finished picture. Check whether the displayed explanation agrees with the state and with the source rules. Test keyboard access and responsive layouts for the requested target devices. Review reduced-motion behavior and textual equivalents. Inspect console errors and required network requests when possible.

Review visual quality separately from technical correctness: the standard light treatment remains light, the primary SVG is prominent, labels have room, connectors do not clip or cross unrelated objects, the composition teaches the relationship, and the result reflects the teaching brief. A technically valid SVG is not proof of a polished design.

For a claimed self-contained file, check its actual dependencies, not just its extension. Inspect external script and style references, images and CSS URLs, imports, embedded-frame sources, and network calls. A library may initiate requests even when its entry script is bundled. Separate this technical check from judging whether a human learned the idea.

Without runtime tools, inspect the code and describe that as inspection, not an executed browser test. After delivery, provide the real file or workspace reference and any essential limitations. Do not repeat the entire lesson in chat.


## Teaching references

- Put a label where the reader needs it and highlight the part that changes. Richard Mayer reviews the evidence for signaling, spatial contiguity, and removing distracting material. [Using multimedia for e-learning](https://doi.org/10.1111/jcal.12197)
- Let a reader change an assumption and inspect the consequence. Bret Victor's reactive documents show this pattern in practice. [Explorable Explanations](https://worrydream.com/ExplorableExplanations/)
- Start an abstract idea with a concrete experiment. Seeing Theory uses a coin toss to connect probability to observed outcomes. [Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html)
- Give complex graphics a short identifying description and an accessible equivalent for the relationships and values they convey. [W3C WAI complex images tutorial](https://www.w3.org/WAI/tutorials/images/complex/)
