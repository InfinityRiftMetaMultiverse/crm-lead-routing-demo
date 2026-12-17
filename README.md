# Lead routing

**Infinity Rift**  ·  Every new lead gets an owner

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/crm-lead-routing) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/crm-lead-routing#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Territory assignment at the default setting](docs/preview.png)

Follow each request to a rep and check how duplicates are handled.

## Try a decision

Set **Most open leads one rep can carry** to **10 leads**, then **40 leads**. Follow **K-181** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 10 leads | Manager alerted, Rep A is full | 12 open leads is at or over the limit of 10 |
| 40 leads | Rep A assigned, call task set | 12 open leads, room for more |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. This example isolates a workflow pattern from private work. The public scenario and records are illustrative. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
