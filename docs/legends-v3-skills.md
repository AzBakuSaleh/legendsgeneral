# Legends General V3 — development skill pack

Project-local Codex skills live in `.agents/skills/` and are loaded when the corresponding workflow is selected. Open a new Codex session in the checkout containing this pack if necessary. Use any model available in Codex; no specific model or paid tool is required by these instructions.

| Skill | Purpose |
|---|---|
| legends-web-development | Scope-safe frontend development and content integrity |
| legends-design-qa | Reference fidelity, responsive UI, fonts, photos and light/dark accessibility |
| legends-code-audit | Read-only functional/security review with prioritized evidence |
| legends-release-qa | Regression checklist, syntax/build verification, and release guardrails |

Example: "Use legends-web-development and legends-design-qa to fix the V3 hero, then run legends-release-qa. Do not deploy." For audit: "Use legends-code-audit on the v3 branch. Report evidence before fixing."

These are custom workflow instructions, not a claim that Playwright, Lighthouse, Graphify or any external scanner is installed. Use available integrations and disclose tool limitations. This pack does not alter the app, add dependencies, execute CI, or publish either website. It is proposed in a separate branch for review.
