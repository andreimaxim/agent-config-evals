FROM golang:1.26.7-trixie@sha256:978084e7adea0904b6d76cbc9afcb9baeed6ee170eecdc8866566aaa9f22ad0c

RUN useradd --create-home evaluator && install -d -o evaluator -g evaluator /workspace
WORKDIR /workspace
USER evaluator

RUN git init -q && \
    git fetch --depth=1 --no-tags https://github.com/jesseduffield/lazygit.git 3fdd1a60e6b5699ab22065048ee2aaaa6929eee7 && \
    git checkout -q --detach FETCH_HEAD

RUN --network=none go test -mod=vendor -count=1 -short \
    ./pkg/gocui ./pkg/gui ./pkg/gui/controllers/helpers ./pkg/gui/services/custom_commands -run 'Input|Key|Paste|Menu' && \
    go test -mod=vendor -count=1 -timeout 30m pkg/integration/clients/*.go \
    -run 'TestIntegration/filter_and_search/(filter_menu.*|paste_into_menu_filter)$'

CMD ["bash"]
