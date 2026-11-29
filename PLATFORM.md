# Runtime requirements for services on the shared platform

From: The Platform team
To: Service teams
Last reviewed: September 2026

## 1. Runtime

- Services run as Linux containers on the shared platform.
- Production runs Node.js 22.
- Each service must read its listening port from the `PORT` environment variable.

## 2. Users

- Containers must not run as the `root` user.

## 3. Rollouts

- During a rollout or scale-down, the platform stops routing new requests to an instance and sends `SIGTERM` to the container.
- The container has 5 seconds to exit after receiving `SIGTERM`; after that, the platform sends `SIGKILL`.
- Requests already in progress when `SIGTERM` arrives must be allowed to finish, because clients such as report downloads must not be cut off mid-response.

## 4. How images are run

- The platform runs each image exactly as built, using the image's own command and user.
- It does not add extra run flags or options (for example, it does not use `docker run --init`), so services must not depend on them.

## 5. Questions

Contact the Platform team in the `#platform-help` channel.
