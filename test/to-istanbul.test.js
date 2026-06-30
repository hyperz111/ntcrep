import { describe, it } from "node:test";
import * as fs from "node:fs/promises";
import * as path from "node:path";
/** @import { EventData } from "node:test"; */

import { convertToIstanbul } from "../src/to-istanbul.js";

describe("convertToIstanbul", () => {
	const fixturesDirectory = path.resolve(import.meta.dirname, "fixtures");

	it("convert the report to istanbul-compatible format", async (t) => {
		const file = path.resolve(fixturesDirectory, "normal", "coverage.json");
		const content = JSON.parse(await fs.readFile(file, "utf8"));

		t.assert.snapshot({
			raw: content.summary.files,
			result: convertToIstanbul(content),
		});
	});

	it("handle ignored lines", async (t) => {
		const file = path.resolve(fixturesDirectory, "ignored", "coverage.json");
		const content = JSON.parse(await fs.readFile(file, "utf8"));

		t.assert.snapshot({
			raw: content.summary.files,
			result: convertToIstanbul(content),
		});
	});
});
