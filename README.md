# profanityfilter-scratchext
_profanityfilter-scratchext_ is a simple extension for Scratch mods (eg. [TurboWarp](https://turbowarp.org/)) which is solely designed for filtering profanity from a string using the [PurgoMalum](https://www.purgomalum.com/) API.

## How This Works
This extension sends all strings passed to it to [PurgoMalum's](https://www.purgomalum.com/) API, where it replaces all profanity with a space (or if it is at the beginning/end of the string, it just deletes it). It then returns JSON as a string, where the key "result" is the resulting string, and the key "error" (if it exists) shows any errors that occured (eg. empty string passed).

## Extra Note
This extension is designed to run unsandboxed, and anything that happens as a result of this being ignored will not be considered a bug.
