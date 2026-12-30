FROM rust:1.100.0-trixie@sha256:e84068000361bf3d4a5ba2b7647f62893528b1eb9f847d7a23b493f5ce8ea254

RUN apt-get update && apt-get install -y --no-install-recommends \
    clang cmake elfutils gettext-base jq libasound2-dev libclang-dev libfontconfig-dev \
    libgit2-dev libglib2.0-dev libsqlite3-dev libssl-dev libva-dev libvulkan1 \
    libwayland-dev libx11-xcb-dev libxkbcommon-x11-dev libzstd-dev lld llvm \
    musl-tools pipewire pkg-config xdg-desktop-portal && rm -rf /var/lib/apt/lists/*

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/zed-industries/zed.git 329ef4875474f3074993e546f7f64034836ef073 && \
    git checkout -q --detach FETCH_HEAD

# Use the image's native toolchain without installing the editor's cross-compilation targets.
ENV RUSTUP_TOOLCHAIN=1.100.0 CARGO_HOME=/home/evaluator/.cargo \
    CARGO_PROFILE_TEST_DEBUG=0 CARGO_PROFILE_TEST_BUILD_OVERRIDE_DEBUG=0 CARGO_INCREMENTAL=0
RUN cargo fetch --locked --target x86_64-unknown-linux-gnu
RUN --network=none cargo test --frozen -j2 -p dev_container --lib \
    --config profile.test.package.cranelift-codegen.opt-level=0 \
    --config profile.test.package.wasmtime.opt-level=0 \
    --config profile.test.package.wasmtime-environ.opt-level=0 \
    --config profile.test.package.wasmtime-internal-cranelift.opt-level=0

CMD ["bash"]
