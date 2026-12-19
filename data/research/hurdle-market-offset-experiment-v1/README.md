# Hurdle market-offset experiment V1

Research-only freeze. The freeze manifest records coefficients, cutoff, input contract, source digests and evaluation protocol. The two source transcripts and the pre-freeze results document the original work and are never run by the evaluator.

For independent evaluation, preserve a retained generation ledger and a dated canonical Sporting Life result export made read-only with the existing scripts/export-full-history-profitability.sql query, bounded to the relevant dates. Verify this directory with shasum -a 256 -c SHA256SUMS. Then run the following from the development workspace.

    bun data/research/hurdle-market-offset-experiment-v1/evaluate.mjs /path/to/retained-generation-ledger.json /path/to/canonical-result-export.ndjson

The evaluator prints coverage only until the first 150 qualifying races have been resolved. It uses chronological scheduled off order with race ID as the tie-breaker. An unresolved earlier race blocks a later replacement. The output goes to standard output. No collection, settlement, or selection process imports this batch evaluator.
