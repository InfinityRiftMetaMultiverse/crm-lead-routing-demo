# Lead routing contract

[Overview](../README.md) · [Rules](../rules.js)

## Most open leads one rep can carry

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 10 leads | 20 leads | 40 leads | 5 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "K-181",
  "in": "North area, wants a quote",
  "g": "North",
  "e": "a"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "K-181",
  "result": "done",
  "out": "Rep A assigned, call task set",
  "why": "12 open leads, room for more"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
