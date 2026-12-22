// Library entries shown on the home page (Library and Head to head).
// To add one: open a "New workflow" issue from the Contribute form, or add an object here by pull request.
// "example: true" marks illustrative entries whose numbers are not measured data.
window.WORKFLOWS = [
  {
    id: "ex-dc-a",
    title: "Mobile discharge order with team checklist",
    area: "Discharge", vendor: "Epic", status: "Standard of care",
    summary: "Discharge order signed from the phone once nursing, pharmacy and case management tick a shared checklist.",
    steps: [
      "Team checklist opens when discharge is expected within 24 hours",
      "Nurse, pharmacist and case manager each tick their items",
      "Physician gets a message when the checklist is complete",
      "Physician reviews and signs the discharge order from the phone",
      "After-visit summary prints at the nursing station"
    ],
    sites: 3, role: "hospitalist", example: true,
    m: { min: 4, clk: 18, err: 1.5, sus: 81 },
    wireframe: "wireframes/admission-discharge/05-discharge-readiness.html"
  },
  {
    id: "ex-status-a",
    title: "Status review at the time of the admission order",
    area: "Observation vs. inpatient status", vendor: "Any vendor", status: "Under test",
    summary: "The admitting clinician answers three structured questions in the admission order; a physician advisor reviews only flagged cases.",
    steps: [
      "Admitting clinician places the admission order",
      "Order asks for expected length of stay, main reason for hospital care and planned treatment",
      "Rules flag cases expected to stay under two midnights or with unclear reason",
      "Physician advisor reviews flagged cases the same day",
      "Status is confirmed in the order; case management is notified automatically"
    ],
    sites: 2, role: "physician advisor", example: true,
    m: { min: 3.5, clk: 14, err: 2, sus: 74 },
    wireframe: "wireframes/admission-discharge/02-admission-order.html"
  },
  {
    id: "ex-status-b",
    title: "Next-day status review by case management",
    area: "Observation vs. inpatient status", vendor: "Any vendor", status: "Draft",
    summary: "Case managers screen all new admissions the next morning and send questions to the physician advisor.",
    steps: [
      "Admitting clinician places the admission order with free-text reason",
      "Case manager screens every new admission the next morning",
      "Unclear cases go to the physician advisor by message",
      "Physician advisor reviews and documents a status recommendation",
      "Attending updates the status order if needed"
    ],
    sites: 1, role: "physician advisor", example: true,
    m: { min: 9, clk: 31, err: 6.5, sus: 52 }
  },
  {
    id: "ex-dc-b",
    title: "Desktop discharge navigator",
    area: "Discharge", vendor: "Epic", status: "Draft",
    summary: "Physician completes every discharge section at a workstation, then pages nursing.",
    steps: [
      "Physician opens the discharge navigator at a workstation",
      "Completes medication reconciliation, follow-up and instructions sections",
      "Signs the discharge order",
      "Pages the nurse that the discharge is ready"
    ],
    sites: 1, role: "hospitalist", example: true,
    m: { min: 11, clk: 46, err: 3, sus: 58 }
  }
];
