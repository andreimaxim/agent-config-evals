FROM ruby:4.0.10-trixie@sha256:cac7ef0b451e3e19621bc7991f8dd0dd045f4ee57fe208ffbd2e23a9cfc38d49

RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium-driver ffmpeg libmariadb-dev-compat libvips42t64 sqlite3 && \
    rm -rf /var/lib/apt/lists/* && \
    echo 'export CHROMIUM_FLAGS="$CHROMIUM_FLAGS --no-sandbox --disable-dev-shm-usage"' > /etc/chromium.d/docker

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/basecamp/fizzy.git 98ac31f74cdf6e6f5d58d173d49e4f7471a1d148 && \
    git checkout -q --detach FETCH_HEAD

ENV BUNDLE_FROZEN=true DATABASE_ADAPTER=sqlite SE_OFFLINE=true
RUN gem install bundler -v 4.0.18 --no-document && bundle install --jobs 2
RUN --network=none RAILS_ENV=test bin/rails db:prepare && \
    bin/rails test test/models/filter_test.rb test/controllers/filters_controller_test.rb && \
    PARALLEL_WORKERS=1 bin/rails test test/system/back_link_navigation_test.rb:4:17

CMD ["bash"]
