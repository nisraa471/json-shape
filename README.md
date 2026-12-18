# json-shape

A tiny, dependency-free Node CLI that summarizes the **structure** of a JSON file: field names, types (including unions like `null | string`), nested arrays, and which fields are optional (`?`). Handy for getting to know an unfamiliar API response or data dump.

## Run

Requires Node.js 18+.

```
node cli.js sample.json
cat data.json | node cli.js -
node cli.js sample.json --json   # raw shape as JSON
```

## Example

```
root: object
  name: string
  version: integer
  users: array
    [] items: object
      id: integer
      name: null | string
      tags?: array
        [] items: string
      email?: string
  meta: object
    ok: boolean
    ratio: number
```

Array items are merged, so a field present in only some objects is marked `?`.

## Tests

```
npm test
```

## License

MIT
