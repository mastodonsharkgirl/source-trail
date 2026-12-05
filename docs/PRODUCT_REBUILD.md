# Source Trail: make it a practical document search desk

Target workflow: a person has a pile of notes and needs the precise passage supporting an answer, including which version it came from. The existing ONNX retrieval and abstention work is the asset; the demo language and generic hero should not dominate it.

## Product decisions
- First screen is a searchable document workspace, not a promotional landing page. Keep a compact toolbar, editable source collection, readable results and inline original context.
- Provide direct import/paste of Markdown or plain text with explicit limits and clear handling of versions. Do not add PDF support unless parsing and privacy are verified.
- Replace the decorative example with a realistic synthetic IT operations knowledge pack: conflicting runbook versions, incident notes, policy amendments and ambiguous acronyms. Keep evaluation fixtures separate or explicitly version them.
- Make semantic vs keyword search intelligible to a user: show what matched, why a passage is ranked and when there is no sufficiently close passage. Similarity is not truth confidence. Do not invent generated answers.
- Preserve existing browser-only privacy, model-download opt-in, pinned model assets, explicit abstention and source locators. Add a visible comparison path for keyword and semantic results on the same question.
- Keep the methodology readable for engineering reviewers; show dataset size and the abstention coverage alongside recall. Do not generalize from the small authored fixture.

## Acceptance checks
1. User adds a note, searches, opens exact passage and exports a citation trail without leaving the main workspace.
2. Unknown-answer, stale-version, lexical-only, model-loading failure and over-limit cases have tests.
3. Run existing QA and frozen evaluation; if corpus or thresholds change, report old/new separately with held-out data.
4. Observe mobile and keyboard-only flows; no unreachable controls or hidden state. Capture before/after screenshots.
5. Obtain real usability feedback before claiming user improvement.

## Stage 1
Plain task-specific title and description in the existing entry page. Major interaction and fixture changes remain unmerged until verified.
