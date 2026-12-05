# Release checklist for service images

From: The Platform team
To: Service teams
Last reviewed: November 2026

## 1. Image size

- A service image's compressed size must be at most 150 MB, as shown in the CONTENT SIZE column of `docker images`. Every node downloads the image during a rollout or scale-up, so a larger image makes every rollout slower.

## 2. Image contents

- The runtime image must contain only what the service needs to run.
- Development dependencies, TypeScript sources and test files must not be in the runtime image.

## 3. Consumer contract

- Before release, the service's consumer contract tests must pass against the running image, not only against the source code, because an image can differ from the repository it was built from.

## 4. Existing rules

- The rules in PLATFORM.md still apply: containers must not run as `root`, and must exit within 5 seconds of `SIGTERM`.

## 5. Questions

Contact the Platform team in the `#platform-help` channel.
