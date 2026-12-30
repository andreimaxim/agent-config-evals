FROM node:26.15.1-trixie@sha256:92161bd46fb90ae229ff170d73c37f231bb152f52d2264b72b8ac5d00c760f21

RUN npm install -g pnpm@11.0.1 && install -d -o node -g node /workspace
WORKDIR /workspace
USER node

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/usememos/memos.git ce2bd2cc686fae3af7df689e0d940de97cbba328 && \
    git checkout -q --detach FETCH_HEAD

RUN pnpm --dir web install --frozen-lockfile --ignore-scripts
RUN --network=none pnpm --dir web exec vitest run \
    tests/drawing-viewer.test.tsx tests/memo-action-menu.test.tsx tests/memo-body-compact.test.tsx \
    --maxWorkers=2

CMD ["bash"]
