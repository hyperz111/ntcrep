# ntcrep

> _**N**ode **T**est **C**overage **Rep**orter_

`node:test` reporter for generate coverage reports.

Using [code coverage feature](https://nodejs.org/docs/latest/api/test.html#collecting-code-coverage) on `node:test`.
Will generate coverage reports in [Istanbul](https://istanbul.js.org/) format.

## Install

```text
npm install ntcrep
```

## Usage

### For `node:test` CLI

Please see https://nodejs.org/docs/latest/api/test.html#test-reporters for more information.

```js
// my-test-reporter.js
import { createReporter } from "ntcrep";

export default createReporter({ reporter: "html" });
```

```sh
node --test --experimental-test-coverage --test-reporter=./my-test-reporter.js
```

### For `node:test` API

Please see https://nodejs.org/docs/latest/api/test.html#runoptions for more information.

```js
import { run } from "node:test";

import { createReporter } from "ntcrep";

run({ coverage: true }).compose(createReporter({ reporter: "html" }));
```

## API

### `createReporter(options?)`

Create `node:test` reporter to generate coverage reports.

Parameters:

- `[options]` **{object}**: Reporter options.
- `[options.reporter]` **{string}**: [Report type](https://istanbul.js.org/docs/advanced/alternative-reporters/) to use.
- `[options.reporterOptions]` **{object}**: Options for report type on `options.reporter`
- `[options.outputDirectory]`: **{string}**: Directory to place generated report.

Returns: **{import("node:stream").Transform}**

## Under the hood

This reporter will listen to [`test:coverage`](https://nodejs.org/docs/latest/api/test.html#event-testcoverage) event that available when [code coverage](https://nodejs.org/docs/latest/api/test.html#collecting-code-coverage) is enable.
The event give the _simplified (line-based)_ coverage data that used for generate reports (converted to Istanbul format first). Because the coverage data was simplified, the generation has some **limitations**:

- The conversion isn't 100% accurate (best-effort).
- When you use the html-based report type, you will see if the partial coverage part is highlighted in one full line. Not in branch tokens.

## License

MIT
