import { spec } from "node:test/reporters";
import { Transform } from "node:stream";

import { createReporter } from "../../src/index.js";

const main = spec();
const coverage = createReporter({ reporter: "lcov" });

export default new Transform({
	writableObjectMode: true,
	transform: (event, encoding, callback) => {
		if (event.type === "test:coverage") {
			// @ts-expect-error
			coverage._transform(event, encoding, Function());
		}

		main._transform(event, encoding, callback);
	},
});
