FROM ruby:3.3.14@sha256:8a8d748085995df984541049220191b95ee4cdf295dca02fef2dfaaeba4b3cd8

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/basecamp/kamal.git eee0083b38661c3707c6b6052cc89e85038a096c && \
    git checkout -q --detach FETCH_HEAD

ENV BUNDLE_FROZEN=true
RUN gem install bundler -v 2.6.5 --no-document && bundle _2.6.5_ install --jobs 3
RUN --network=none bundle _2.6.5_ exec bin/test \
    test/configuration/accessory_test.rb test/commands/accessory_test.rb test/cli/accessory_test.rb && \
    test -z "$(git status --porcelain)"

CMD ["bash"]
