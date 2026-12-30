# Parallel renders share process state

[Kamal PR #1933](https://github.com/basecamp/kamal/pull/1933) gives each render its own environment instead of writing accessory values into process-wide `ENV`.

Force one host to finish cleanup after the other loads its values but before it reads them. Check both outputs and a pre-existing shell value. Trace rendering for volume arguments as well as uploads. Moving only the upload render can leave another path exposed.
