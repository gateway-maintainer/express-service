# CI requirements for service repositories

Owner: Platform team. Applies to: every service that ships a container image.

## Why

Images are rolled out automatically, so a broken image must be stopped before it reaches main.

## Merge gate

1. Every pull request into main must pass a required status check before it can be merged.
2. The required check must run the service's consumer contract against the built container image, not only against the source code.
3. A pull request that breaks the contract on any supported architecture must not be mergeable.

## Architectures

4. Production nodes run linux/amd64, while developer laptops and the new ARM node pool run linux/arm64.
5. Every pull request must build the image for both linux/amd64 and linux/arm64 and run the contract against each.

## Speed

6. Every required check on a pull request must finish within 1 minute, because reviewers wait on it.

## Runtime

7. CI must use Node 22, the version production runs.

## Still in force

8. The existing RELEASE.md and PLATFORM.md rules continue to apply.
