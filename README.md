# EMR Wireframes

Vendor-neutral, clickable wireframes of hospital EHR workflows. Each screen names who uses it, when, and how it is measured, so two builds of the same task can be compared head to head and the better one shared.

Part of the **Build Once** project: hospitals on any EHR should not each pay to design the same workflow from scratch.

## What's here

| Workflow | Screens | Start |
| --- | --- | --- |
| Admission to discharge | ED handoff, admission order and status, physician advisor queue, care team board, discharge readiness, sign on phone, after discharge | `wireframes/admission-discharge/00-process-map.html` |

More workflows are listed as "Wanted next" on the home page.

## View it

- **On your computer:** download the repository and open `index.html` in a browser. No build step and no server needed.
- **Online:** turn on GitHub Pages (Settings → Pages → Deploy from branch → `main`, folder `/`). Pages for a private repository needs a paid GitHub plan; on a free plan, make the repository public first.

## Layout

```
index.html          Home page: the catalog of wireframes
catalog.js          The list the home page shows. Add new screens here
kit/wireframe.css   Shared look: panels, buttons, checklists, tables, phone frame
templates/blank.html  Starting point for a new screen
wireframes/<workflow>/  One folder per workflow, one HTML file per screen
```

## Ground rules

1. **No patient information.** Sample patients are made up and labeled "Sample".
2. **No vendor material.** No screenshots, logos, icons or copied screen designs from any EHR vendor. Describe the workflow, not a product.
3. **Every screen states its owner, target time and measure.**
4. Target times are proposals for discussion, not clinical standards.

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a workflow.

## License

Not chosen yet. Until a license is added, all rights are reserved by the author.
