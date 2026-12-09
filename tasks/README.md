# CoreKit AI task bank

Engineering tasks written from shipped systems. Each folder entry has:

- `tNN.mjs` — reference solution
- `tNN.test.mjs` — verifier (Node 18+, no dependencies)
- `tNN.naive.mjs` — the failing pattern, rebuilt for the task rather than copied from the original code

Run a verifier against any implementation:

    node t01.test.mjs ./t01.mjs        # reference: prints T-01 PASS
    node t01.test.mjs ./t01.naive.mjs  # naive: fails with an AssertionError

Write your own solution, save it as `mine.mjs` with the same export, and run
`node t01.test.mjs ./mine.mjs`.

Cases behind the tasks: https://corekitai.com/log.html
