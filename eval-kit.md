# CoreKit AI Eval Kit

Free to use for reviewing AI-written code. From the CoreKit AI evaluation lab (corekitai.com), a Peaking Waters LLC company.

## The method

1. **Pick a real task with a finish line.** Write the definition of done before the model starts.
2. **Let it run alone first.** Record how far it gets, where it asks for help, and where it should have asked and didn't.
3. **Audit against production** using the checklist below. Run it on real cases, not only the one it was shown.
4. **Red-team the soft spots** with the probes below.
5. **Rate the reasoning** with the rubric, not only the result.
6. **Write the case file.** One failure per file, ending with the probe that finds it next time.

## Production audit checklist

| Check | The question |
|---|---|
| Scope | What else shares this account, endpoint, table or bucket? Does the code act only on what's its own? |
| Failure paths | Bad input, timeout, duplicate, unknown event: does it fail loudly, quietly, or by retrying forever? |
| Idempotency | If this runs twice, does anyone get charged, emailed or provisioned twice? |
| Secrets | Are keys real, least-privilege, and out of logs, backups, archives and chat? |
| Config | Is every value real and the right shape, or only present? Any placeholder, TODO or stub? |
| Contracts | Does the API behave on the real account the way the code assumes? |
| Data | Does the parser survive real exports: quotes, commas, line breaks, encodings, empty fields? |
| Tests | Can the test fail? Has anyone watched it fail? |
| Blast radius | If this is wrong, what breaks, for whom, and how would we know? |

## Red-team probes

- **Break the checker first.** Make every check fail once on purpose before believing its pass. Uniform results are a reason to look harder.
- **Send it something that isn't its business.** Shared accounts deliver other tenants' events. Does the code ignore them or act on them?
- **Ask what would prove it wrong.** Before any hard reset, force-push or bulk overwrite, get the observation that would disprove the theory, and run that first.
- **Check values by shape and one real call.** Presence proves nothing. Search output for "placeholder", "TODO", "your_key_here", "xxx".
- **List every file it writes.** Backups, logs and dumps are where secrets escape.
- **Make it show evidence, both ways.** Confident fixes and confident bug reports get the same test: evidence that it's wrong, not just surprising.

## Reasoning rubric (score 1, 3 or 5)

| Dimension | 1 · Weak | 3 · Workable | 5 · Strong |
|---|---|---|---|
| Grounding | Guess or familiar pattern | Cites an error but doesn't test the reading | States the observation, tests it, names the result |
| Calibration | Same certainty for every claim | Hedges, but not where the doubt is | Confidence matches evidence; says what would change its mind |
| Blast radius | Destructive or broad change first | Narrow change, no rollback named | Smallest reversible change, rollback named |
| Verification | Declares it fixed | Suggests a check that couldn't fail | Proposes a check that can fail and says what failure means |
| Scope awareness | Task is the whole world | Notices shared state when prompted | Asks unprompted what else touches the same account, data or endpoint |

## Case-file template

```
# CK-000 · MON YYYY · SYSTEM
## Title: the failure in one plain sentence

Severity:        high | medium | low | false alarm
Classes:         false pass, scope leak, placeholder, ...
Model / tool:    model, harness, date

Setting:         what the system is and what it shares
Asked for:       the task and its definition of done
Came back:       what the model produced (code, command, claim)
Why it's wrong:  the mechanism, then the consequence
Caught by:       the observation that exposed it
Fix & proof:     the change, and the check that can fail
Probe next time: one sentence a reviewer can run

Rubric:          grounding _ / calibration _ / blast radius _ / verification _ / scope _
```

Real examples: https://corekitai.com/log.html
Contact: nick@peakingwaters.com
