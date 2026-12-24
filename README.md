












































































































































































<div align="center">

# jsonsort

**Sort a JSON object or a collection of objects by a criteria — straight from your terminal.**

[![npm version](https://img.shields.io/npm/v/%40drylikov%2Fjsonsort?style=flat-square)](https://www.npmjs.com/package/@drylikov/jsonsort)
[![npm downloads](https://img.shields.io/npm/dm/%40drylikov%2Fjsonsort?style=flat-square)](https://www.npmjs.com/package/@drylikov/jsonsort)
[![license](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](#contributing)
[![stars](https://img.shields.io/github/stars/drylikov/jsonsort?style=social)](https://github.com/drylikov/jsonsort/stargazers)

One command. No config. Pipes in, pipes out.

</div>

---

## Why jsonsort

- **Order collections your way** — by a key name or a fat-arrow function, without writing a script.
- **Readable diffs** — plain objects get their keys sorted recursively, so `package.json` & co. stop shuffling lines in git.
- **Pipe-friendly** — reads stdin, writes stdout. Composes with `jq`, `curl`, `git`, anything.
- **Save in place or elsewhere** — `--save` writes back to the input file, or to a path you choose.
- **Silent mode** — `--quiet` keeps stdout clean when you only want the file updated.
- **Stable & pretty** — equal criteria keep their original order; output is formatted with a 2-space indent.

## Install

```bash
npm install @drylikov/jsonsort --global
```

Or run it without installing:

```bash
npx @drylikov/jsonsort file.json --criteria name
```

## Quick start

`people.json`:

```json
[
  { "name": "cara", "age": 31 },
  { "name": "alice", "age": 27 },
  { "name": "bob", "age": 27 }
]
```

```bash
jsonsort people.json --criteria name
```

```json
[
  { "name": "alice", "age": 27 },
  { "name": "bob", "age": 27 },
  { "name": "cara", "age": 31 }
]
```

That's the whole idea: criteria in, sorted JSON out.

## CLI

```bash
jsonsort <file> [flags]
```

No file argument? JSON is read from stdin and the result goes to stdout.

| Flag | Description |
| --- | --- |
| `--criteria` | Criteria to sort by: a key name or a fat-arrow function. |
| `--save [path]` | Write the output back to the input file, or to `path` when given. Requires a file argument. |
| `--quiet` | Do not print the result to stdout. |
| `--help` | Show usage. |
| `--version` | Print the installed version. |

### How it behaves

- **Arrays** are ordered by the criteria (key value or function result).
- **Objects** get their keys sorted recursively, which keeps diffs and code review calm.
- **Equal criteria** preserve the original order — sorting is stable.

## Recipes

Sort by a key and save in place:

```bash
jsonsort file.json --criteria name --save
```

Sort with a function — nested fields included:

```bash
jsonsort file.json --criteria 'x => x.user.age'
```

Boolean criteria, featured first, saved to a new file without printing:

```bash
jsonsort file.json --criteria 'x => x.featured' --save sorted.json --quiet
```

Tidy an object's keys for cleaner git diffs:

```bash
jsonsort package.json --save --quiet
```

Compose with `jq`:

```bash
jq .redirects now.json | jsonsort --criteria source
```

Fetch, sort, store — using your shell for the writing:

```bash
curl -s https://api.example.com/users | jsonsort --criteria name > users.json
```

## Roadmap

The next major version is being prepared. Pick an item and claim it in a PR:

- [ ] Zero-dependency core with ESM + CJS entries and TypeScript types
- [ ] Key paths with nesting and array indices: `user.profile.age`, `items[0].price`
- [ ] Locale-aware and natural numeric comparison (`"2" < "10"`)
- [ ] `--desc`, `--deep` and `--indent` flags
- [ ] `--save` support for stdin input
- [ ] Test suite on `node:test` + GitHub Actions CI

## Contributing

Contributions are welcome — fixes, docs, recipes, roadmap items.

1. Fork the repo and create a branch: `feat/...` or `fix/...`.
2. Keep changes focused; update `help.txt` and this README when flags change.
3. Open a pull request against `main`.

Pairing is encouraged: add a `Co-authored-by: Name <email>` trailer to shared commits.
Questions and ideas live in [Discussions](https://github.com/drylikov/jsonsort/discussions) — ask away.

If jsonsort saves you a keystroke, **star the repo** — it helps other people find it.

## License

MIT © [Denis Rylikov](https://github.com/drylikov) — see [LICENSE](LICENSE).
