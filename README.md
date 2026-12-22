# EMR Wireframes

## Mission

**Build each hospital workflow once, test it in the open, and share the best version with every hospital, on any EHR.**

### The problem

American hospitals now run on a few EHR platforms; one vendor alone serves 43.7% of acute care hospitals and 56.9% of their beds ([KLAS 2026, via Becker's](https://www.beckershospitalreview.com/healthcare-information-technology/ehrs/epic-up-by-77-hospitals-8-things-to-know/)). Yet each hospital still designs its own admission, discharge and status-review workflows, often with paid consultants, and the results are rarely compared or shared. Federal incentives paid $34.7 billion for hospitals and clinicians to adopt certified records ([Healthcare Innovation](https://www.hcinnovationgroup.com/policy-value-based-care/news/13027074/report-meaningful-use-payments-total-347-billion)), but certification tested sample workflows and left each organization to build its own ([HHS](https://www.hhs.gov/guidance/document/24-question-03-11-024-1)).

### What we do

Publish clickable, vendor-neutral wireframes of real clinical workflows. Each screen names who uses it, when, and how it is measured, so two builds of the same task can be compared head to head and the better one shared.

### Principles

1. **Test head to head.** Two builds of the same task, measured the same way: minutes, clicks, errors, usability.
2. **Make the winner the standard.** The build that wins becomes the starting point, the way evidence becomes a guideline.
3. **Keep it visible.** Every screen shows its steps and its numbers; what broke and how it was fixed is shared.
4. **Keep it open to challenge.** Anyone can submit a better build. A standard no one can challenge locks in its flaws.

### Who it's for

Hospitalists, physician advisors, nurses, case managers, pharmacists and informatics teams, and especially community and rural hospitals without large build teams.

Part of the **Build Once** project.

## What's here

| Workflow | Screens | Start |
| --- | --- | --- |
| UR/PA physician advisor | Morning admission review, status review, physician advisor day, peer-to-peer, appeals, handoff and metrics | `wireframes/urpa/00-process-map.html` |
| Admission to discharge | ED handoff, admission order and status, physician advisor queue, care team board, discharge readiness, sign on phone, after discharge | `wireframes/admission-discharge/00-process-map.html` |

More workflows are listed as "Wanted next" on the home page.

### Working apps

| App | Folder | Notes |
| --- | --- | --- |
| Physician advisor app (original UR/PA) | `apps/physician-advisor/` | The original UR/PA app from `kent-hospital-urpa` at commit `c2fa05f` (Nov 11, 2025). Next.js; needs Firebase keys to run. See `apps/physician-advisor/RUNNING.md`. |

## View it

- **On your computer:** download the repository and open `index.html` in a browser. No build step and no server needed.
- **Online:** turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, folder `/`). Pages for a private repository needs a paid GitHub plan; on a free plan, make the repository public first.

## Deploy to Vercel

The repository is set up for Vercel. `vercel.json` runs `build-site.sh`, which copies only the wireframe pages into `site/`. The `apps/` folder (the original UR/PA app source) is **not** deployed. Every page is sent with a `noindex` header so search engines leave it alone.

1. Sign in at vercel.com with GitHub, choose **Add New → Project**, and import `drmanojgrg/emr-wireframes`.
2. Leave the framework as **Other**; Vercel reads the build settings from `vercel.json`. Click **Deploy**.
3. In the project, open **Settings → Deployment Protection**, turn on **Vercel Authentication**, and choose **All Deployments** so only people you allow can open the site.

After that, every push to `main` redeploys automatically.

## Layout

```
index.html          Home page: the catalog of wireframes
catalog.js          The list of wireframe screens the home page shows
workflows.js        Library entries (steps and measures) for Library and Head to head
data/sample-data.js The ONE source of sample patients, cases and numbers for every screen
kit/sample.js       Fills sample data into a page (data-s="patients.pna.bed")
kit/wireframe.css   Shared look: panels, buttons, checklists, tables, phone frame
templates/blank.html  Starting point for a new screen
wireframes/<workflow>/  One folder per workflow, one HTML file per screen
```

## Ground rules

1. **No patient information.** Sample patients are made up, labeled "Sample", and live only in `data/sample-data.js`. Never type a patient detail into a screen; read it from that file.
2. **No vendor material.** No screenshots, logos, icons or copied screen designs from any EHR vendor. Describe the workflow, not a product.
3. **Every screen states its owner, target time and measure.**
4. Target times are proposals for discussion, not clinical standards.

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a workflow.

## License

Not chosen yet. Until a license is added, all rights are reserved by the author.
