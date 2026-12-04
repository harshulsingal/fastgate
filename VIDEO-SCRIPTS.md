# FastGate video scripts and recording guide

These are two **separate** 2–3 minute videos. Timings are targets: rehearse at a natural pace and adjust pauses. Replace any team or university details yourself; none are assumed below. The prototype is fictional, and the current flow is a research baseline, not a representation or evaluation of a particular airport or product.

## 1. Teaser: problem and proposed solution (about 2:30)

**Goal:** Explain why the project exists and show the idea. This is not a full tutorial.

| Time | Show | Narration |
|---|---|---|
| 0:00–0:25 | Start screen. Add the title “FastGate: making boarding choices clearer”. | “Imagine arriving at an airport gate and being asked to use your face to board. The process may be quick, but is the choice clear? Do you know what information is used, how long it might be kept, or whether you can comfortably say no?” |
| 0:25–0:50 | Show the current-flow agreement, then the unequal lanes. | “FastGate explores a consent problem: a traveller may encounter a bundled agreement or a manual option that feels less prominent. Those interface choices could make it harder to understand or exercise a preference. Our baseline is an illustrative research scenario, not a claim about a real airport.” |
| 0:50–1:20 | Show the separate settings, then the equal lane screen. | “Our proposed design separates decisions. A traveller can see individual choices about using a face scan, sharing an ID with the airport, and keeping travel history. The first two are needed for this simulated face-boarding flow; travel history is optional. A manual check remains available. At the gate, both lanes have equal visual weight.” |
| 1:20–1:45 | Show the barrier opening and receipt. Select **See details**. | “After a simulated scan, the gate opens first. A short receipt then explains what was used, which departure airport would hold it in this example, and a countdown representing deletion after 24 hours. The details are written in plain language.” |
| 1:45–2:10 | Show Staff view and change English to Hindi. | “FastGate also gives staff an ask, explain, confirm guide. It supports English and Hindi, and the simulated enrolment cannot continue until the traveller makes an explicit choice.” |
| 2:10–2:35 | Show the researcher panel and a completed summary. | “Researchers can turn each concept on or off, compare experiences, and export a CSV with time, taps, difficulty, and concept settings. FastGate is a clickable research prototype, not a deployed biometric service. No real face or travel data is collected. The next step is to evaluate these ideas with participants.” |

End card: **“FastGate — clearer choices, more considerate travel.”** Optionally add your name, course, and institution.

## 2. Live demonstration (about 2:45)

**Preparation:** Start the app using the README. Reload the page to reset an unfinished run. Open **Researcher** and select **Current flow**, then close it. Prepare a second run with **All concepts on** as described below. Keep all data fictional.

| Time | Action on screen | Narration |
|---|---|---|
| 0:00–0:15 | Open the start screen. | “This is FastGate, a browser-only prototype for a study of consent in airport face boarding. Everything shown is simulated.” |
| 0:15–0:40 | Open **Researcher**. Show **Current flow** and the individual toggles; close the panel. Choose **Use face boarding**, then **Continue check-in**. Show the bundled agreement. | “First, I have selected the current-flow baseline. All four concepts are off. In the face-boarding scenario, the baseline presents one bundled agreement.” |
| 0:40–0:55 | Open **Researcher**, select **End scenario without saving**, then **Discard scenario**. Select **All concepts on** and close the panel. | “For the comparison, I'll discard this unfinished run and turn on all four design concepts. The discard does not add a research result.” |
| 0:55–1:30 | Choose **Use face boarding**, then **Continue check-in**. Show that all switches start off. Turn on face and airport-ID choices; leave travel history off. Select **Save choices and continue**, then **Go to gate screen**. | “The improved version lets the traveller consider each use separately. Here I choose face and airport ID for this simulated face journey, but leave travel history off. The traveller can also choose a manual check.” |
| 1:30–1:55 | Show the two lanes. Select **Simulate face scan**. Wait for the barrier and receipt, then select **See details**. | “The two lanes are equally prominent. I simulate a face scan. The barrier opens before the receipt appears. The receipt explains the data used, the airport holding it, and the simulated 24-hour deletion countdown. No camera or real personal data is involved.” |
| 1:55–2:15 | Select **Staff view**. Point to Ask, Explain and Confirm. Switch language to Hindi and select either answer. | “Staff can use this three-step guide in English or Hindi. The answer is selected for this simulated conversation; only a yes allows enrolment to continue. A no directs staff to help with a manual check.” |
| 2:15–2:35 | Return to **Gate screen**, select **Finish scenario**, choose a difficulty rating, and select **Save rating and result**. Show the summary and **Download results (CSV)**. | “At the end, we record the elapsed time, number of taps, scenario, concept settings, and the participant's difficulty rating. Results stay in the browser and can be downloaded as a CSV.” |
| 2:35–2:55 | Select **Start another scenario**, choose **Decline face boarding**, and select **I prefer a manual check**. Open **Staff view** and show the expected passenger. | “A second run demonstrates declining face boarding. One tap selects the manual check, and the staff view shows the fictional passenger as expected. This helps us compare the two paths without collecting biometric data.” |

If needed, finish the second run via **Gate screen → Complete manual check**, rate it, and save it after the recording. The staff consent script is a separate simulated interaction; it does not change the traveller's check-in or gate selection.

## How to make the videos

1. **Set up.** In a terminal, open the project folder and run `npm install` once, then `npm run dev`. Open the displayed local address. Keep the terminal running. Use a clean browser window and close unrelated or private tabs and notifications.
2. **Rehearse.** Follow the actions above once. Check that the labels are readable at your recording resolution and that your microphone is clear. Use a fictional name and data already in the prototype. Do not enter real personal information.
3. **Record.** On macOS, press **Shift–Command–5**, choose a screen or window recording, and select your microphone under **Options**. Start recording, speak slowly, and stop using the recording control in the menu bar. Alternatively use OBS Studio or another recorder you already have. Record the teaser and demo separately.
4. **Edit.** Trim the beginning, end, and long pauses. For the teaser, combine short screen recordings in the order above and add the title and end card. For the demo, keep the actual clicks visible; do not imply an edited sequence happened in real time. If a click goes wrong, pause and rerecord that section.
5. **Make it accessible.** Add accurate captions, use readable high-contrast text, and keep the pointer visible. Check audio volume and avoid relying on colour alone. Use only material you have the right to use; background music is optional.
6. **Export and check.** Export each video as MP4 if your submission accepts it. Watch both from start to finish, check that each is 2–3 minutes and that captions match the narration, then follow your course's submission instructions.

**Research caution:** Tap and time measurements are descriptive prototype observations, not proof that the design improves consent or accessibility. Do not present hypothetical retention, functionality, or results as real-world facts.
