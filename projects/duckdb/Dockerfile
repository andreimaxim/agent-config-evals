FROM debian:trixie-slim@sha256:faa19aad47c2bab02ff384beff2e98af8a452d6a089015a639b502e123d48979

RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential ca-certificates clang-19 cmake git libssl-dev lld-19 ninja-build python3 \
    && rm -rf /var/lib/apt/lists/*

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/duckdb/duckdb.git 963fdefcd1046f08835a685cf7ededad2c471994 && \
    git checkout -q --detach FETCH_HEAD

RUN cmake -S . -B build/eval -G Ninja \
    -DCMAKE_C_COMPILER=clang-19 -DCMAKE_CXX_COMPILER=clang++-19 -DDUCKDB_LINKER=lld-19 \
    -DCMAKE_BUILD_TYPE=Release -DCXX_EXTRA=-O0 -DENABLE_UNITTEST_CPP_TESTS=OFF \
    '-DSTATICALLY_LINK_EXTENSIONS=core_functions;json' && \
    cmake --build build/eval -j 2 --target shell test_loadable_extension

RUN --network=none for name in test_basic_window test_dense_rank test_window_rows; do \
        build/eval/test/unittest "test/sql/window/$name.test" || exit 1; \
    done

CMD ["bash"]
