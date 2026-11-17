# First-party dependency preparation

The Core-only policy excluded the consumed Node-only specification tooling.
The source policy now covers both consumed first-party registry packages.
No dependency manifest, lock, runtime, native API or peer promise changes.
An offline source-owned functional guard verifies complete importer coverage,
current registry identities, immutable metadata and bounded patch deltas.
Existing Core regression fixtures preserve their original policy and assertions.
Complete qualification runs in GitHub CI per operator preference; no local
native acceptance or registry publication is claimed.
