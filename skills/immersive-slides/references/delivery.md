# Cross-host delivery and installation

Checked against official product documentation on 7 December 2026. Actual tools, account eligibility, rendering policies, and menus can differ by host. Select the delivery route from capabilities present in the current session.

## Portable source first

Keep one source of truth for the narrative, scene states, interactions, text alternatives, and asset manifest. Generate a browser-runnable `index.html` with inline CSS and JavaScript as the default handoff. State its dependency mode explicitly. A fully offline file embeds required assets and libraries with their licenses. An HTML file with CDN imports requires network access. Serve a local preview when module imports or browser asset restrictions require HTTP.

Keep hosting and generation separate in the skill's procedure. When a user requests a page or site, prepare it through an available site tool and inspect the preview. Apply the user's chosen audience and publishing authority. Return the verified preview or live URL along with the downloadable source.

## Package a long-running scene deck

For a hosted build, use a thin HTML shell and let the opening scene become interactive before loading distant chapters. Load the next scene and its transition before the viewer cues them. Do heavyweight warm-up while the view is idle. Keep overview stills, fonts and larger media individually cacheable when that helps delivery. If a device has a tight GPU budget, release distant scene buffers and rebuild them deterministically on return. Keep shared recap frames alive until the ending has used them. When a host needs a listing poster, capture a representative later frame and give the viewer the intended opening.

## Claude Code and Claude.ai

For Claude Code, install the skill directory at `~/.claude/skills/<skill-name>/` for personal use or `.claude/skills/<skill-name>/` for project use, with `SKILL.md` and its referenced resources. Claude's platform documentation describes filesystem discovery and does not require an API upload for this route. [Claude Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)

For Claude.ai, package the skill folder as a ZIP, keeping the named folder at the archive root. In the documented UI, use Customize → Skills → + → Create skill → Upload a skill, then enable it. Code execution and file creation must be available and enabled. Organization controls can restrict upload. Verify the current UI if labels change. [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [Create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

When Claude exposes an artifact creation capability, ask it to create an interactive design or single-page website artifact and preserve the portable HTML export. Current docs describe Design artifacts with standalone HTML export. They call artifacts made before 16 September 2026 “legacy artifacts” and say those continue working but new ones cannot be created. Therefore the skill should discover the available artifact surface and request a compatible design, without depending on legacy artifact markup. Validate WebGL and asset loading in the actual preview. [Claude artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)

## ChatGPT and Codex

Eligible ChatGPT Business, Enterprise, Healthcare, and Edu users can install skills through Plugins → Skills → Add → Upload from your computer. Availability and upload permissions depend on the workspace. Skills may also work in Codex, with product-specific installation and discovery. Test invocation in each intended host instead of assuming automatic cross-product syncing. [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

For a quick in-chat demonstration, request an HTML or React code preview using the code-block preview capability present in the session. Current documentation lists HTML, React, SVG, Mermaid, and Vega/Vega-Lite previews, with sandbox and network permissions varying by account. Verify the result in that sandbox and offer the HTML source for browser use. Use “Canvas” only when the current host exposes it. [Working with writing blocks and code blocks](https://help.openai.com/en/articles/20001246-working-with-writing-blocks-and-code-blocks-in-chatgpt)

For a hosted page, use an available Sites tool or ask for a website with @Sites. Sites supports a private preview, iteration, deployment, and audience controls. Documented availability covers Plus, Pro, Business, and Enterprise, subject to workspace permissions. New Sites start private. Review both the rendered experience and resulting URL before sharing. Request an exported source copy as part of delivery. [Creating and using ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-using-chatgpt-sites)

Build this workflow as an Agent Skill. New custom GPT creation is currently unavailable on personal accounts, and official documentation describes the transition of custom GPTs to plugins. For an existing eligible GPT, the core behavior belongs in Instructions and reference material belongs in Knowledge, while preview depends on available capabilities. [Creating and editing GPTs](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts)

## Capability checks to include in the skill

1. Detect filesystem write access, package/build tools, and a browser preview.
2. Detect artifact, HTML-preview, and Sites capabilities exposed by the host.
3. Choose inline procedural geometry or lightweight graphics when external models cannot be loaded.
4. Test required libraries, WebGL, fonts, and assets in the selected surface.
5. If the host cannot preview, provide the complete HTML file and clearly label preview verification as pending.
6. If a requested host capability is absent, produce the portable file and explain the specific missing capability. Retain the content and interaction design so the same source can be delivered through another supported surface.
