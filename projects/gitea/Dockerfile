FROM golang:1.27.5-trixie@sha256:9e90ede802d84ae4c908cea5ebd9751386bd5c925d94e51c45b38844341e4e50

RUN apt-get update && apt-get install -y --no-install-recommends git-lfs && rm -rf /var/lib/apt/lists/*
RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/go-gitea/gitea.git 37dbf2346ebd8babbb65a3a357fa7d9c0b461976 && \
    git checkout -q --detach FETCH_HEAD

ENV CGO_ENABLED=0 GITEA_TEST_DATABASE=sqlite
RUN go mod download
RUN --network=none go test -count=1 -run '^TestActionsConfig_' ./models/repo && \
    make 'test-integration#^TestActions(ListFilters|ReusableWorkflow|ScopedWorkflows)$' GOTEST_FLAGS=-count=1

CMD ["bash"]
