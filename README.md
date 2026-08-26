# Winda Static Repository Demo

A public, deterministic static site used to test Winda Deploy's GitHub
repository source flow. It intentionally has no Dockerfile and builds to
`dist/` with:

    npm ci
    npm run build

## Ref fixtures

The repository keeps deliberately distinct refs for resolver and publishing
tests:

- default branch `main`: the current default-branch fixture;
- branch `release`: a branch-specific visual fixture;
- tag `release`: points at a different commit than the branch with the same
  name, proving that ref kind cannot be inferred from text alone;
- tag `v1.0.0`: an immutable version fixture;
- any full 40-character commit SHA can be used for commit-pinned tests.

Each ref renders its identity visibly on the page, so a test can confirm which
source revision was actually built and published.

## Scope

This repository contains only browser assets and build metadata. It does not
contain credentials, backend code, infrastructure, a container image, or a
deployment workflow.
