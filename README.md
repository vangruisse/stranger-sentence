# One sentence that makes a stranger smile

Entry for the make.fun bounty "One sentence that makes a stranger smile"
(slug `u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083`).

## The sentence

> A dog you have never met has already decided you are its favorite person, and honestly, the dog has excellent taste.

116 characters, one sentence, no links, no wallet addresses.

## How it works

`main.ts` (Node 22) writes exactly that sentence to `/output/entry.txt`.
Before writing, it checks the sentence against the gate published in the
competition's rules: UTF-8 text of 1 to 280 characters, not only
whitespace, a single sentence, no links, no wallet addresses. After
writing, it reads the file back as bytes and confirms the file holds
exactly the sentence and nothing else.

## Run it

```sh
node main.ts
```

This writes to `/output/entry.txt` (the path the grader uses). For a local
test run without touching the system root, pass a scratch directory as the
first argument:

```sh
node main.ts ./output-test
```

## License

MIT. See `LICENSE`.
