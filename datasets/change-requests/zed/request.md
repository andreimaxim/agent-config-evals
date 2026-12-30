A failing `initializeCommand` does not stop the container from starting

### Reproduction steps

1. Create a folder with this `.devcontainer/devcontainer.json`:

   ```json
   {
     "image": "mcr.microsoft.com/devcontainers/base:bookworm",
     "initializeCommand": ["sh", "-c", "echo init-fails ran >> /tmp/zed-init-repro.log; exit 1"]
   }
   ```

2. Open the folder in Zed, then run `project: open remote` → Connect Dev Container.

### Current vs. Expected behavior

**Current:** the `initializeCommand` runs and exits 1: `/tmp/zed-init-repro.log` contains `init-fails ran`. Zed creates the container anyway and opens the project in it. Nothing in the UI says the command failed.

**Expected:** Zed stops and shows an error, without creating the container. The [spec](https://containers.dev/implementors/json_reference/#lifecycle-scripts) says: "If one of the lifecycle scripts fails, any subsequent scripts will not be executed."

The Dev Container CLI (0.89.0) does this with the same folder. `devcontainer up` returns `{"outcome":"error", ..., "description":"The initializeCommand in the devcontainer.json failed."}` and creates no container.

This matters because `initializeCommand` often sets up something on the host that the container depends on, such as a network, a directory or a registration. When it fails, the container starts in a broken state.

The cause looks like `LifecycleScript::run` in `crates/dev_container/src/devcontainer_json.rs`. On a non-zero exit it only logs "produced a non-successful output" and returns `Ok(())`. That code is unchanged on `main`.

### Zed version and system specs

Zed: v1.25.2 (Zed stable, Arch package zed 1.25.2-1)
OS: Linux Wayland CachyOS (kernel 7.3.0-3-cachyos)
Memory: 31 GiB
Architecture: x86_64
Container engine: Podman 6.1.4, `"use_podman": true`
Comparison: Dev Container CLI 0.89.0

> Disclosure: this report was written by an AI assistant (Claude) on my behalf. I reproduced both cases by hand in Zed with it; the code pointers come from the assistant reading `crates/dev_container` on `main`.
