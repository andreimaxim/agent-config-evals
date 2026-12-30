FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979

RUN apt-get update && apt-get install -y --no-install-recommends \
    autoconf automake build-essential ca-certificates git libssl-dev libyaml-dev ruby ruby-dev zlib1g-dev \
    && rm -rf /var/lib/apt/lists/*

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/ruby/ruby.git a1f829c0a280cc8c13cd8fd4a595d47d37d65777 && \
    git checkout -q --detach FETCH_HEAD

# These core tests use the in-tree libraries, so skip the bundled gem downloads.
RUN ./autogen.sh && mkdir build && cd build && \
    ../configure --disable-install-doc --disable-yjit --disable-zjit optflags=-Og debugflags=-g1 && \
    make -j2 -o extract-gems
RUN --network=none make -C build -j2 -o extract-gems test-all TEST_EXCLUDES= \
    TESTS='../test/ruby/test_call.rb ../test/ruby/test_keyword.rb ../test/ruby/test_super.rb ../test/ruby/test_syntax.rb'

CMD ["bash"]
