# Dependency contract policy

The managed dependency slots now state the contract; manifests and lockfiles
remain the authority for current versions and integrity. Registry, peer,
immutable-package, source-transition, progress, architecture and functional gates
remain active. The source graph is unchanged for this migration; validator
adoption follows as a dependency-only change.

`node --test scripts/dependency-automation/dependency-contract.test.mjs` first
reported two failures and one pass. The same three cases now pass, and all 25
intake cases pass. A source formatter check first identified four changed files;
these were formatted without changing the gate. Final spec qualification follows.
