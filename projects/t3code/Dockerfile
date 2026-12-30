FROM node:26.15.1-trixie@sha256:92161bd46fb90ae229ff170d73c37f231bb152f52d2264b72b8ac5d00c760f21

RUN npm install -g pnpm@12.26.0 && install -d -o node -g node /workspace
WORKDIR /workspace
USER node

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/pingdotgg/t3code.git 2cfe2d84f9dcedc4d9180573e839d46e9b988eeb && \
    git checkout -q --detach FETCH_HEAD

RUN pnpm --filter @t3tools/web... --filter @t3tools/monorepo install --frozen-lockfile --ignore-scripts
USER root
RUN pnpm --dir apps/web exec playwright install-deps chromium && rm -rf /var/lib/apt/lists/*
USER node
RUN pnpm --dir apps/web exec playwright install --only-shell chromium
RUN --network=none pnpm --dir apps/web exec vp test run \
    src/components/ThreadNotificationCoordinator.logic.test.ts \
    src/components/ThreadNotificationCoordinator.badge.browser.test.ts

CMD ["bash"]
