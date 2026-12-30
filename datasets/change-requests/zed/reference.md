# A failed initialization must stop later stages

Request: [Zed #66380](https://github.com/zed-industries/zed/issues/66380)

[Zed PR #68289](https://github.com/zed-industries/zed/pull/68289) propagates initialization failures before container creation or restart. For object-style commands it waits for concurrent siblings to finish and selects the first error in command-name order.

Check nonzero exits and spawn failures, including on the existing-container path. Distinguish stopping the next stage from cancelling siblings in the current one. Check what the user actually sees when initialization fails.
