# Lead routing architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Leads sat in a shared inbox until someone noticed. This build finds the right rep, checks they have room, sets the follow-up and respects anyone who said stop.

```mermaid
flowchart LR
  S0["Lead arrives"] --> S1
  S1["Clean the details"] --> S2
  S2["Check for a match"] --> S3
  S3["Check consent"] --> S4
  S4["Pick a rep"] --> S5
  S5["Set follow-up"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **territory assignment** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Do-not-contact is checked first
- One person, one record, one rep
- A full rep is never handed more

## Integration boundary

The broader architecture involves Power Automate, Dynamics 365, Dataverse, Teams, Outlook, REST APIs. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
