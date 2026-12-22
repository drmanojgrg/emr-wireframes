// THE single source of sample data for every wireframe in this repository.
// All patients are made up. Change a value here and every screen that shows it changes.
// Screens read values with data-s="path.to.value" (see kit/sample.js) or from the lists below.
window.SAMPLE = {
  notice: "Sample data. All patients are made up.",

  patients: {
    pna:       { bed: "4 West 15", age: 78, short: "pneumonia", dx: "Community-acquired pneumonia with hypoxia", social: "Lives alone, walks with a cane", findings: "O₂ sat 88% on room air, 94% on 2 L; WBC 15.2; lactate 1.4", edGiven: "Ceftriaxone and azithromycin, 1 L fluids", code: "Full code, confirmed with patient", contact: "Daughter, listed in chart", payer: "Medicare", status: "Inpatient" },
    syncope:   { bed: "4 West 12", age: 71, short: "syncope", dx: "Syncope, telemetry for 24 hours", payer: "Medicare", status: "Inpatient" },
    cellulitis:{ bed: "5 East 3", age: 54, short: "cellulitis", dx: "Cellulitis, IV antibiotics day 2", note: "Spreading leg redness, fever, failed oral antibiotics at home. Plan: IV antibiotics, leg elevation, reassess in 48 hours.", payer: "Commercial", status: "Observation" },
    chestpain: { bed: "3 North 8", age: 63, short: "chest pain", dx: "Chest pain, troponin negative", chart: ["Two troponins negative, ECG without acute changes", "Stress test scheduled this morning", "Admitting note: expected discharge after stress test if normal"], admitted: "9:40 p.m.", payer: "Medicare Advantage", status: "Inpatient" },
    copd:      { bed: "4 West 20", age: 69, short: "COPD", dx: "COPD exacerbation", payer: "Medicare", status: "Inpatient" },
    sepsis:    { bed: "ICU 6", age: 58, short: "sepsis", dx: "Septic shock on pressors", payer: "Medicaid", status: "Inpatient" },
    chf:       { bed: "5 East 11", age: 74, short: "heart failure", dx: "Heart failure exacerbation, IV diuretics", payer: "Medicare Advantage", status: "Inpatient" }
  },

  // ED admission requests waiting (admission-to-discharge step 1).
  edQueue: [
    { who: "ED bed 14 · chest pain", wait: "4 min" },
    { who: "ED bed 22 · fall, hip pain", wait: "19 min" },
    { who: "ED bed 9 · GI bleed", wait: "27 min" }
  ],

  // UR morning worklist (URPA step 1). level: red = act now, blue = fine, "" = routine.
  urWorklist: [
    { p: "syncope",    flag: "Expected stay under 2 midnights", level: "red" },
    { p: "cellulitis", flag: "Observation over 24 h", level: "red" },
    { p: "chestpain",  flag: "Criteria not met", level: "red" },
    { p: "sepsis",     flag: "Criteria met", level: "blue" },
    { p: "copd",       flag: "Continued stay due", level: "" }
  ],
  urCounts: { flagged: 4, newAdmissions: 23, continuedStay: 9, reviewed: "11 of 32" },

  // Physician advisor queue (admission-to-discharge step 3).
  advisorQueue: [
    { p: "syncope",    why: "Expected stay under two midnights", since: "3 h", rec: "Observation", level: "blue" },
    { p: "cellulitis", why: "Unsure about length of stay", since: "5 h", rec: "", level: "" },
    { p: "copd",       why: "Reason for hospital care left blank", since: "7 h", rec: "Ask attending", level: "red" },
    { p: "chestpain",  why: "Payer requires review at admission", since: "1 h", rec: "", level: "" }
  ],
  advisorCounts: { toReview: 4, notFlagged: 31 },

  // Payer denials and peer-to-peer calls (URPA step 4).
  denials: [
    { p: "chf",       type: "Inpatient status denied", days: 3, deadline: "Today 4 p.m.", payerRep: "Payer medical director", outcome: "" },
    { p: "copd",      type: "Continued stay, days 4–5 denied", days: 2, deadline: "Tomorrow", payerRep: "Payer medical director", outcome: "" },
    { p: "sepsis",    type: "Level of care: ICU days denied", days: 2, deadline: "Done", payerRep: "Payer medical director", outcome: "Denial overturned" }
  ],

  // Written appeals (URPA step 5).
  appeals: [
    { p: "chf",       stage: "First-level appeal", sent: "Dec 18", due: "Jan 17", amountDays: 3, status: "Waiting for payer" },
    { p: "chestpain", stage: "Not started", sent: "", due: "Jan 20", amountDays: 1, status: "Draft letter" },
    { p: "copd",      stage: "Second-level appeal", sent: "Dec 2", due: "Jan 1", amountDays: 2, status: "Partial overturn" }
  ],

  // End-of-day numbers (URPA step 6). Illustrative only.
  dayMetrics: { reviewedByNoon: "28 of 32", statusChanges: 3, p2pHeld: 2, p2pOverturned: 1, appealsSent: 1, openHandoffs: 4 }
};
