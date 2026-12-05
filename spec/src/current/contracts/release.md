# Repository automation and versioning

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

## Requirements

Generated version PRs MUST use the existing dependency App only on canonical
main, scoped to this repository with contents and pull-request write permissions.
Missing credentials MUST fail closed. Checkout MUST NOT retain credentials.
The explicit exact-head CI and specification dispatch MUST retain the workflow
token and actions-write authority; publication and native/signature gates remain
separate. Changesets MUST NOT create GitHub releases directly.

| ID                | Requirement                                                                                                                                                                                                                                                                                                                                                            |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| LTERM-RELEASE-001 | Changesets MUST prepare one coordinated version for the npm terminal package and its three Cargo crates, update internal version requirements, lockfiles and changelogs for changed workspace packages, retain private tooling/demo packages, and record canonical release evidence. Version preparation MUST NOT merge PRs, create tags or publish registry packages. |
| LTERM-RELEASE-002 | CI MUST validate committed changes on main and PRs with spec-first, governance, formatting, lint, types, unit tests, both Storybook themes, builds, packaged consumers and cold macOS ARM64 native acceptance. Bot version PRs MUST receive the same checks at their exact head.                                                                                       |
| LTERM-RELEASE-003 | The canonical specification MUST build on PRs and publish from main through GitHub Pages artifacts and deployment, with deployment permission limited to the deploy job. Generated books MUST remain untracked.                                                                                                                                                        |
| LTERM-RELEASE-004 | Cargo publication MUST use a successful CI revision that is still main, require all source checks and consumed changesets, and use crates.io OIDC restricted to this repository, publish-crates.yml and the crates-io environment. Existing versions MUST be skipped, registry errors MUST fail closed, and unknown upload outcomes MUST NOT be retried automatically. |
| LTERM-RELEASE-005 | Main MUST require pull requests, up-to-date branches and successful macOS ARM64 checks and Build specification checks from GitHub Actions. These requirements MUST apply to administrators, with no PR bypass allowances, force pushes or branch deletion.                                                                                                             |

| LTERM-RELEASE-006 | npm publication MUST use the immutable tarball and digest manifest from successful exact-main CI, consumed changesets and protected source checks. Uploads MUST require the npm-production environment, use OIDC after bootstrap and never automatically retry ambiguous outcomes. |
| LTERM-RELEASE-007 | Release completion MUST verify the exact registry version, downloaded tarball integrity, cryptographic signatures, source-bound provenance and a clean frozen registry consumer covering every public entrypoint before creating its package-scoped GitHub release. Existing mismatched tags or artifacts MUST fail closed. |

Prepared version: **0.1.2**.

The npm `@lapismd/terminal` package is the Changesets coordinator. The three
Cargo packages, private tooling root, private demo and Tauri demo metadata use
the same version. Version PR #1 prepared 0.1.1 and was merged after its full
checks passed. Registry availability is never inferred from a version string
or a passing archive check.

`pnpm release:check` rejects version drift, stale Cargo locks, invalid private
package policy and changesets targeting anything other than the coordinator.
`pnpm release:version` consumes changesets, updates Cargo offline after a locked
fetch, refreshes the pnpm lock, formats generated metadata and adds append-only
release evidence. Manifest/version files map to this chapter; runtime source
retains its existing engine, runtime, Tauri and UI mappings. Version-only PRs
have no exemption from spec-first or other CI checks.

The Changesets workflow uses signed GitHub API commits. Because bot pushes may
not trigger ordinary PR workflows, it explicitly dispatches CI and the spec
build on the version branch; CI verifies the expected commit SHA. The workflow
has no publish command and cannot auto-merge the PR. Cargo publication follows
the separately authorized workflow below. npm publication and tagged releases
follow the separately authorized workflow below.

Coordinated 0.1.2 consumes the attachment repair, ordered capture correction
and npm delivery changesets. Version PR #5 was approved and merged after its
required PR checks passed. The three Cargo crates are published and registry
consumer acceptance passed. npm 0.1.2 is public at latest with identical qualified bytes, verified signatures and
provenance, a clean frozen registry consumer and its scoped GitHub release.
[0.1.2 delivery](../../history/2026-10-31-release-0.1.2.md) records exact scope.
Specification tooling uses the released Node-only validator `^0.2.1`.

The development-tooling security intake preserves LTERM-RELEASE-001/002/007:
the coordinated0.1.2 product version, public package contracts, CLI2 version
recipe and every native/signature gate are unchanged. The aligned Storybook10
cohort excludes its audited vulnerable ranges. The official signing-only SDK5 replaces the
high-level Sigstore/TUF verifier dependency; the pinned Go GitHub CLI verifies
detached DSSE bundles. No transitive override forces an unsupported major.
Only the private tooling root's Node floor follows the signing SDK engines; the published browser/native package is unchanged.
Actual cryptographic fixtures and complete source qualification remain required.

CI qualifies the current macOS ARM64 boundary. Linux builds the specification
and prepares release metadata; that is not Linux native terminal acceptance.
The catalog remains visual-pending and the idle-host benchmark remains a
separate gate. CI caches dependencies/build outputs, never acceptance results.

Version preparation maintains the private demo changelog as well as the public
package changelog: Changesets reads both changed workspace packages when
constructing the PR. The CI runner installs actionlint from its pinned upstream
archive with SHA-256 verification; mdBook uses the pinned installer action.

Fresh CI checkouts build the demo frontend before Rust checks: Tauri's context
macro validates its configured frontend distribution even during Clippy.

[Hosted delivery evidence](../../history/2026-10-16-hosted-delivery.md) records
the first repository, Pages and signed version-PR runs. Later source updates
continue through the same full validation, without automatically merging the PR.

## Cargo trusted publishing

`publish-crates.yml` runs after successful main push CI. Its read-only planning
job verifies the revision is still main, the exact CI run passed and both
required GitHub Actions checks succeeded. Coordinated version metadata, consumed
changesets and canonical release evidence are required. It queries each exact
registry version; only 404 means absent. Read-only lookups may retry HTTP 429,
500/502/503/504 and recognized transport/time-out failures, with at most four
attempts within one 60-second monotonic deadline and ten-second request caps.
Retry-After seconds or HTTP dates set a minimum delay; a delay outside the
remaining deadline stops the lookup rather than retrying early. Other errors,
malformed or yanked versions stop the release. Fully published versions need no authentication or upload.
Ordinary commits with pending changesets defer publication until the version
PR consumes them. Explicit verification of an unprepared version fails.
Automatic and manual publication additionally require the repository variable
`CRATES_IO_BOOTSTRAP_COMPLETE=true`, set only after all initial crates and their
publisher registrations are verified. Manual OIDC verification remains usable
during bootstrap; it cannot upload packages.

The publishing job uses the `crates-io` environment, restricted to the `main`
branch. Only this job has `id-token: write`; the pinned official Rust action
exchanges OIDC for a temporary crates.io token and revokes it after the job.
Each of the three crates trusts owner `lapismd`, repository `lapis-terminal`,
workflow `publish-crates.yml` and environment `crates-io`. No long-lived Cargo
token is stored in GitHub. Node and pnpm remain build/release tooling only.

Cargo publishes missing packages in dependency order with locked dependencies
and ordinary archive verification. The job rechecks qualification immediately
before uploading and confirms all three versions are visible afterward.
Interrupted or ambiguous uploads stop; a later explicit rerun queries registry
state before selecting remaining crates. Crates.io rate-limit errors must be
honored, not bypassed with alternate credentials or duplicate requests.

Manual dispatch on main defaults to `mode=verify`, which checks eligibility and
exercises real OIDC without uploading. `mode=publish` can recover a partial
release after inspecting its outcome. Failed or non-main CI, PR workflows and
fork workflows cannot trigger publication. The private demo is never published.

Crates.io requires an initial publication before publisher registration. The
authorized bootstrap uses the existing local Cargo credential from the clean,
qualified merged version; that credential is never copied into this repository
or GitHub. All later Cargo releases use the registered publisher.

The initial 0.1.1 bootstrap is complete: all three versions and publisher
registrations were verified, a registry consumer passed a real PTY example,
and hosted OIDC authentication/revocation succeeded. Automatic publishing is
enabled. [Cargo delivery evidence](../../history/2026-10-16-cargo-delivery.md)
records the exact runs and registry checks.

## Branch protection

Both required checks are bound to GitHub Actions app 15368. PRs must be current
with main, and unresolved review conversations block merging. No human approval
count is added beyond the user's PR-and-checks requirement. Administrators and
automation receive no bypass. New source checks must be added to protection and
the release qualification guard together. Changesets continues to update its
own version branch and must pass the ordinary protected merge path.

## npm delivery

`publish-npm.yml` requires an explicit main dispatch. Its read-only plan
rechecks a successful main-push CI run and both protected GitHub Actions checks
at the current main SHA, coordinated versions, consumed changesets and release
evidence. Only registry 404 means absent; authentication, service and malformed
metadata errors fail closed. CI preserves the actual package-check tarball and
a SHA-256/SHA-512 manifest after full native acceptance. Publication downloads
that immutable artifact from the qualified CI run and verifies its source,
version, content and checksums without rebuilding it.

Only the publishing job has OIDC permission and uses the `npm-production`
environment restricted to main. The initial package requires an already
protected bootstrap credential or a separately approved staged-publication
bootstrap; no user credential is copied into CI. After registration, owner
`lapismd`, repository `lapis-terminal`, workflow `publish-npm.yml` and environment
`npm-production` define its trusted publisher. Token fallback is rejected.
A missing bootstrap credential fails visibly without attempting an upload.

One upload is attempted. A later explicit rerun rechecks registry state before
selecting work. Existing exact versions skip upload only when their integrity
matches the qualified artifact. Verification retries only bounded registry
propagation 404s. Tarball bytes, npm signatures and provenance must bind the
source SHA, main ref, repository and publishing workflow. A fresh public-only
consumer uses an exact registry version, a generated lockfile and `npm ci`,
exercises generic, Svelte, Tauri and testing entrypoints, builds with Vite and
runs `npm audit signatures` to validate cryptography.

The publish-mode GitHub release job runs only after verification. Its scoped
tag is `@lapismd/terminal@VERSION`; existing mismatched or unstable releases
fail. It attaches the qualified manifest and tarball. Verify mode never uploads
a package or creates a release. Cargo retains its existing coordinated delivery.

[Initial npm delivery qualification](../../history/2026-10-30-npm-delivery.md)
records the source and external publication gates separately.

For first-package bootstrap without an inherited protected npm credential,
`mode=attest` requalifies the exact source CI and immutable artifact in
`npm-production`, probes existing protected authentication without printing
credentials, and signs detached npm-compatible provenance with GitHub OIDC.
It binds the sole npm PURL/SHA-512 subject, source SHA, main workflow and run.
The pinned public signing SDK creates the bundle. The independently hash-checked
GitHub CLI2.102.0 verifies its cryptography, transparency evidence, sole PURL and
actual artifact SHA-512, exact issuer/workflow/main/source/signer and GitHub-hosted
certificate ownership before artifact upload. Verification reads pinned public
trust-root data from qualified Node24 npm seeds without importing its TUF code;
unknown binary, platform, seed or root bytes fail closed. Its child environment
contains no inherited credentials. It never
uploads to npm or creates a tag. A task-scoped local npm session can submit
the exact tarball with `npm stage publish TARBALL --provenance-file BUNDLE`;
npm revalidates the signature, PURL and digest before staging. A maintainer's
2FA approval completes bootstrap; verification mode must subsequently prove
registry bytes, signatures, provenance and the clean consumer before release.
No local npm credential is read, modified or copied by this repository.

Version PR #5 includes the initial-resize/reader correction, earlier attach
repair and npm delivery changes. Source and cold standalone native acceptance
passed; the fresh Desktop native consumer gate remains separate.

Detached bootstrap verification retains the exact issuer/workflow policy and
independently checks the Go verifier's authenticated certificate and unchanged
statement. Invalid digests, source claims, foreign ownership and missing log
evidence fail before a bundle is written. Signing retains the production Fulcio
and Rekor endpoints, DSSE entry type, retry and timeout policy; no npm credential
is needed. npm schema admission remains separate from cryptographic validity.
A valid signature from another repository does not qualify this artifact.
[Identity-verification correction](../../history/2026-10-31-bootstrap-identity.md)
records the public-library regression before initial npm publication.

crates.io rejects OIDC from `workflow_run`. The successful exact-main CI event
therefore performs read-only planning and, only for missing prepared versions,
relays to a new main `workflow_dispatch`. The supported dispatch repeats source,
check, changeset and registry qualification before entering `crates-io` and
requesting OIDC. The relay has only scoped Actions dispatch permission and no
OIDC or registry credential. Already published versions and pending changesets
never dispatch another publication. Direct workflow-run uploads are forbidden.

npm provenance MUST include `buildDefinition.internalParameters.github` with
`event_name`, `repository_id` and `repository_owner_id`, matching the verified
GitHub workflow context. Terminal binds repository 1422167487 and owner 311425888;
missing or foreign IDs fail before signing. Registry provenance verification
also requires those exact fields. The [registry-schema correction](../../history/2026-10-31-npm-github-metadata.md)
retains the rejected staging attempt and exact regression without treating a
cryptographically valid bundle as proof of npm schema admission.

The completed 0.1.2 bootstrap used the signed artifact and maintainer 2FA. Its
registered trusted publisher is GitHub owner `lapismd`, repository
`lapis-terminal`, `publish-npm.yml`, environment `npm-production`; publish and
stage-publish permissions were independently read back. The source and tag are
`9575ac0d0cf02ddf1dea660c2cc3409ba64f7928`. Historical verification uses the
scoped tag and attached immutable manifest; the manual workflow qualifies an
exact current-main candidate, not an arbitrary later documentation revision.

The GitHub release job explicitly requires successful plan and verification
results under `always()`, so an intentionally skipped already-published npm
upload cannot silently skip the final tag. A failed consumer still blocks the
release. The [delivery receipt](../../history/2026-10-31-release-0.1.2.md) records
the initial skip and guarded exact-source recovery separately.

The released Design Core 0.13 catalog intake preserves terminal runtime,
package versions and host admission. Its target Select is verified through
the public combobox role while retaining button, selection and layout checks.
The exact PR revision passed macOS ARM64 checks including cold native
acceptance; the merged intake must retain this release-contract evidence so
the main-push spec-first range qualifies the same dependency change.

The compatible Core 0.13.2 floor refresh from PR #18 retains that same terminal
runtime and release contract. Its main-push range changes only development
package/lock metadata and the existing release intent; it adds no runtime API,
version mutation or publication authority. This unchanged-contract confirmation
must accompany the refreshed floor so the mapped main-push gate remains strict.

The source-pinned shared runtime guard MUST validate installed Changesets2.31.1,
exact config/recipe hashes and pnpm10.32.1 after frozen setup and releasability
checks, before acquiring a writer token. Actual CLI planning MUST succeed and
bound inputs MUST requalify before intent is emitted. Only explicit true intent
may mint the existing scoped App or invoke the unchanged version action;
empty notes alone MUST NOT request a writer. Unavailable or changed inputs fail
before writes rather than becoming false. The version job pins Node24.15.0.

The [native recipe and guard record](../../history/2026-11-16-version-runtime-guard.md)
retains the actual credential-free Linux Node24/Rust offline whole-recipe proof,
exact seven-file closure and independent Cargo/npm/Tauri/canonical outputs.
The real public patch and private demo `none` CLI entry remain distinct from
source-owned coordinated demo output. The guard neither executes that version
recipe nor authorizes registry publication; existing macOS/native/crypto and
exact-head version-PR checks remain required. Product version0.1.2 is unchanged.

## Shared dependency intake

LTERM-GOV-100/103 and LTERM-RELEASE-001/002 preserve the actual native version
recipe and every existing package/publication gate. Only compatible Core0.13
development patches are admitted automatically; latest Node-only validator0.2.1
stays unchanged and unqualified SDK/runtime/peer migrations remain held. The
independent normal check validates complete registry closure and managed facts
outside trusted-bot spec exemptions. Candidate source never executes in the
read-only completion observer; exact reviewed workflow identities and the same
implementation/policy pin qualify before any scoped App minting.

<!-- dependency-intake:framework-registry:start -->

Current registry dependency coordinates; qualification remains separate.

<!-- prettier-ignore -->
| Manifest | Dependency | Range | Locked version |
| --- | --- | --- | --- |
| `package.json` (devDependencies) | `@lapismd/design-core` | `0.13.9` | `0.13.9` |
| `package.json` (devDependencies) | `@lapismd/spec-validator` | `^0.2.1` | `0.2.1` |

Manifest, peer and integrity facts SHA256: `b732b35af740b3c49df667d6d797a6fd1faa246faaf4a2e5be1db091530b2062`.

<!-- dependency-intake:framework-registry:end -->

Source-owned registry development preparation covers every consumed first-party
package and active importer. Independent offline checks retain public peers,
immutable metadata, compatible patch scope and canonical prose. Historical
Core fixtures keep their original policy and negative assertions; native, audit,
frozen installation, packaging and publication gates remain required.
