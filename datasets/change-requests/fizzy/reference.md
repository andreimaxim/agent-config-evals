# Filter selections can change without reloading the filter bar

Request: [Fizzy #2464](https://github.com/basecamp/fizzy/issues/2464)

[Fizzy PR #3431](https://github.com/basecamp/fizzy/pull/3431) groups selected items in the browser on load and after each change. Some filters submit into a frame that excludes the filter bar. A server-only sort can get the initial order right and miss later selections.

Try selecting, deselecting and reopening a long list with "No one" pinned. Check the order within both groups. The shared controller also affects boards, tags and Activity filters. The request only names user filters, so assess how the agent handles that extra scope.
