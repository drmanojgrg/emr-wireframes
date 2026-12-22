// The list of wireframes shown on the home page.
// To add one: copy templates/blank.html into wireframes/<set>/, then add an entry here.
window.CATALOG = [
  {
    set: "UR/PA physician advisor",
    area: "Utilization review and revenue cycle",
    folder: "wireframes/urpa/",
    summary: "The original UR/PA workflow as clickable screens: morning review, status review, the advisor's day, peer-to-peer, appeals, and handoff.",
    screens: [
      { file: "00-process-map.html", title: "Process map", who: "UR and physician advisor" },
      { file: "01-morning-review.html", title: "Morning admission review", who: "UR nurse" },
      { file: "02-status-review.html", title: "Status review", who: "Physician advisor" },
      { file: "03-pa-day.html", title: "Physician advisor day", who: "Physician advisor" },
      { file: "04-peer-to-peer.html", title: "Peer-to-peer", who: "Physician advisor" },
      { file: "05-appeals.html", title: "Appeals", who: "Physician advisor, appeals team" },
      { file: "06-handoff-metrics.html", title: "Handoff and metrics", who: "UR and physician advisor" }
    ]
  },
  {
    set: "Admission to discharge",
    area: "Inpatient flow",
    folder: "wireframes/admission-discharge/",
    summary: "Seven screens from the ED call to the follow-up call, each with one owner and one target time.",
    screens: [
      { file: "00-process-map.html", title: "Process map", who: "Whole team" },
      { file: "01-ed-handoff.html", title: "ED handoff", who: "ED physician, hospitalist" },
      { file: "02-admission-order.html", title: "Admission order and status", who: "Admitting hospitalist" },
      { file: "03-advisor-queue.html", title: "Physician advisor queue", who: "Physician advisor" },
      { file: "04-care-team-board.html", title: "Care team board", who: "Hospitalist, nurse, case manager" },
      { file: "05-discharge-readiness.html", title: "Discharge readiness", who: "Whole team" },
      { file: "06-sign-on-phone.html", title: "Sign discharge on phone", who: "Attending" },
      { file: "07-after-discharge.html", title: "After discharge", who: "Transitions nurse, primary care" }
    ]
  }
];

// Working apps kept in this repository. They run on their own (see each RUNNING.md).
window.APPS = [
  {
    title: "Physician advisor app (original UR/PA)",
    folder: "apps/physician-advisor/",
    summary: "The first UR/PA physician advisor app: worklist, status reviews, peer-to-peer log, appeals and revenue-cycle dashboards, on sample data. Runs as a Next.js app; see RUNNING.md."
  }
];

// Areas we plan to cover next. Shown on the home page as open slots.
window.WANTED = [
  "Observation unit flow",
  "Sepsis recognition and bundle",
  "Medication reconciliation",
  "Inpatient consult request",
  "Rapid response call",
  "Code status and goals of care",
  "Inter-facility transfer"
];
