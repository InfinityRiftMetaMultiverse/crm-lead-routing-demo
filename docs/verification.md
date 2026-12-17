# Lead routing verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 10 leads | 20 leads | 40 leads |
|---|---|---|---|---|
| K-181 | North area, wants a quote | review | done | done |
| K-182 | South area, wants a demo | review | review | done |
| K-183 | Same person as K-181, different form | done | done | done |
| K-184 | Asked last month not to be contacted | stop | stop | stop |
| K-185 | Area left blank | review | review | review |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **territory assignment** panel fits.
2. Set **Most open leads one rep can carry** to **40 leads**. Confirm **K-181** shows “Rep A assigned, call task set”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **20 leads**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Stop routing new work to a rep with 25 open leads. Apply each setting, then compare the highlighted K-182 record with its corresponding card. Reset the batch before performing the next check.
