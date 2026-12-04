# FastGate research prototype

FastGate is a fictional, browser-only prototype for studying consent in airport face boarding. The passenger, flight, airport data, face scan, gate opening, and deletion countdown are simulated. No face image, boarding pass, ID, or travel history is actually collected or deleted. Do not use real personal data.

## Run locally

Requires Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To check a production build, run `npm run build` and `npm run preview`.

## Run a study

1. Open **Researcher** in the top bar. The panel is hidden by default. Switch any of the four concepts on or off; all are initially off. Use **Current flow** to turn all concepts off or **All concepts on** for the full design. Close the panel before handing the prototype to a participant.
2. Choose **Use face boarding** or **Decline face boarding** on the start screen. Complete check-in in the Traveller app, then use the view switcher or the on-screen button to visit the Gate screen. The Staff view is available throughout.
3. Finish the selected gate check. For a face scan with the receipt enabled, the barrier opens first and the receipt appears automatically. The countdown represents a fictional 24-hour retention period starting at the simulated scan.
4. Rate difficulty from 1 to 5 and select **Save rating and result**. Download all saved results as a CSV from the summary or researcher panel. Start another scenario to run another comparison.

To stop an unfinished run, open **Researcher**, select **End scenario without saving**, and confirm **Discard scenario**. This returns to the start screen without adding a result; existing results remain available. Reloading the page also abandons an unfinished run.

When all four concepts are off, the face journey shows a bundled agreement; the gate emphasizes the face lane; there is no receipt or staff script. The manual path remains available. With separate choices enabled, face boarding requires the face and airport-ID choices; travel history remains optional. The traveller can review these data settings after check-in or switch to a manual check instead.

The staff conversation is a separate simulated assisted-enrolment interaction. With the script enabled, select English or Hindi, and select Yes or No before continuing enrolment. A No leads to the manual-check instruction. The expected manual passenger list is enabled by the equal-lane concept.

## Measurement and data

- Taps count button, checkbox, and language-select activations from selecting a scenario through the **Finish scenario** or **Complete manual check** button, including view switches. Researcher-panel controls, the post-scenario rating, and downloads are excluded. Keyboard activations are counted as taps; the initial scenario selection counts as one.
- Time is elapsed wall-clock time in seconds over the same period, rounded to the nearest second. It includes time spent in other views or with the tab in the background. Concept settings are locked during a scenario and recorded as a snapshot at its start.
- If a traveller switches from face boarding to manual, the result records the final manual scenario and the initial face scenario separately. Existing results from before this field was added export an empty initial scenario rather than guessing it.
- Results are stored in this browser's local storage, not sent to a server. A result is recorded only after a difficulty rating is saved. Browser storage can be cleared by the browser or user; export CSV for analysis. Storage errors are displayed and results remain available for download during the current session.
- CSV columns are completion time (UTC), final scenario, taps, seconds, difficulty, the four concept states, and initial scenario. The CSV contains no passenger names.

Keyboard users can navigate with Tab and activate buttons with Enter or Space. Choice switches and difficulty ratings are native form controls. The prototype is a research aid, not a production consent or biometric system; validate it with participants and relevant accessibility tools before a study.

## Videos

See [VIDEO-SCRIPTS.md](./VIDEO-SCRIPTS.md) for a 2–3 minute teaser, a separate live-demo script, and step-by-step recording and editing guidance.
