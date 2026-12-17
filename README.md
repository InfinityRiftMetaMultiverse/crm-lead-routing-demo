# Every new lead gets an owner

Leads sat in a shared inbox until someone noticed. This build finds the right rep, checks they have room, sets the follow-up and respects anyone who said stop.

**What it changes:** New leads get an owner and a follow-up, so fewer are lost.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/crm-lead-routing)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Lead arrives"] --> S1
  S1["Clean the details"] --> S2
  S2["Check for a match"] --> S3
  S3["Check consent"] --> S4
  S4["Pick a rep"] --> S5
  S5["Set follow-up"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Most open leads one rep can carry" set to 20 leads:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| K-181 | North area, wants a quote | Done | Rep A assigned, call task set | 12 open leads, room for more |
| K-182 | South area, wants a demo | Needs a person | Manager alerted, Rep C is full | 25 open leads is at or over the limit of 20 |
| K-183 | Same person as K-181, different form | Done | Added to the existing record | Same person, so one rep keeps the lead |
| K-184 | Asked last month not to be contacted | Stopped | No follow-up created | The do-not-contact list is checked first |
| K-185 | Area left blank | Needs a person | Sales manager asked to pick | No area, so no guess |

Move the slider on the page and the results change.

## Rules it never breaks

- Do-not-contact is checked first
- One person, one record, one rep
- A full rep is never handed more

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use Power Automate, Dynamics 365, Dataverse, Teams, Outlook, REST APIs. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
