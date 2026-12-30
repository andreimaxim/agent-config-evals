# The server reads the download after the action returns

The original issue is private. The request reconstructs seller-visible symptoms from [Gumroad PR #9996](https://github.com/antiwork/gumroad/pull/9996). Treat it as a derived case.

The actions passed a path to `send_file`. Garbage collection could remove the temporary file before the server opened it. The PR keeps the object in `rack.tempfiles` until Rack closes the response.

Force garbage collection between the action and the body read. Check the downloaded bytes and cleanup after close. An HTTP 200 alone misses the failure.
