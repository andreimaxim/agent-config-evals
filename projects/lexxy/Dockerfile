FROM node:22.24.0-trixie@sha256:797b650165d4bcb42a5b09cf1322cd75269a46d9aa4c7dcfae4442f30b0380ea AS node
FROM ruby:3.4.7-trixie@sha256:779ca68b84fe3804e27f5b7ea5ab001005c708b7236a798c15b860d71cba9d21

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/npm
RUN ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm && \
    ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx && npm install -g yarn@1.22.22
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium-driver ffmpeg libvips42t64 sqlite3 && rm -rf /var/lib/apt/lists/* && \
    echo 'export CHROMIUM_FLAGS="$CHROMIUM_FLAGS --no-sandbox --disable-dev-shm-usage"' > /etc/chromium.d/docker

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/basecamp/lexxy.git 8db48197f9003046f9402616f2c1d20ebaee7968 && \
    git checkout -q --detach FETCH_HEAD

RUN yarn install --frozen-lockfile --non-interactive && yarn build && \
    node_modules/.bin/playwright install --only-shell chromium

# Lexxy ignores Gemfile.lock and follows Rails main. Resolve it at Lexxy's revision date.
RUN gem install bundler -v 2.6.9 --no-document && \
    git init --bare --initial-branch=main /tmp/rails.git && \
    git -C /tmp/rails.git fetch --depth=1 --no-tags https://github.com/rails/rails.git \
        bc4924acd1932bf030d3d288f52f775ac61ad715:refs/heads/main && \
    GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=url.file:///tmp/rails.git.insteadOf \
    GIT_CONFIG_VALUE_0=https://github.com/rails/rails.git bundle _2.6.9_ install --jobs 2 && \
    grep -q 'revision: bc4924acd1932bf030d3d288f52f775ac61ad715' Gemfile.lock && rm -rf /tmp/rails.git

ENV SE_OFFLINE=true
RUN --network=none bin/rails app:db:prepare && \
    bin/rails test test/system/attachments/attachment_url_round_trip_test.rb && \
    yarn test:browser:chromium attachments/attachments.test.js paste/links.test.js --workers=1 --retries=0 --reporter=line

CMD ["bash"]
