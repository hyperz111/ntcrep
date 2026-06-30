import * as fs from "node:fs";
import * as path from "node:path";
import { run } from "node:test";
/** @import { TestEvent } from "node:test/reporters"; */

import { format } from "prettier";

import prettierConfig from "../../prettier.config.js";

const fixturesDirectory = path.resolve(import.meta.dirname, "..", "fixtures");
const fixtures = fs.readdirSync(fixturesDirectory);

/**
 * @param {AsyncIterable<TestEvent>} source
 * @return {AsyncGenerator<string>}
 */
async function* collectCoverage(source) {
	for await (const event of source) {
		if (event.type === "test:coverage") {
			const result = event.data;
			for (const file of result.summary.files) {
				file.path = file.path.slice(result.summary.workingDirectory.length).replaceAll("\\", "/");
			}
			result.summary.workingDirectory = result.summary.workingDirectory
				.slice(fixturesDirectory.length)
				.replaceAll("\\", "/");

			yield await format(JSON.stringify(result), {
				...prettierConfig,
				parser: "json",
			});
		}
	}
}

for (const fixture of fixtures) {
	await new Promise((resolve, reject) => {
		const cwd = path.resolve(fixturesDirectory, fixture);

		const coverageFile = path.resolve(cwd, "coverage.json");
		fs.rmSync(coverageFile, { force: true });

		run({
			cwd,
			coverage: true,
		})
			.on("error", reject)
			.on("close", resolve)
			.compose(collectCoverage)
			.pipe(fs.createWriteStream(coverageFile));
	});
}
