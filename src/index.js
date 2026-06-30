import { rmSync } from "node:fs";
import { resolve } from "node:path";
import { Transform } from "node:stream";

import libCoverage from "istanbul-lib-coverage";
import libReport from "istanbul-lib-report";
import reports from "istanbul-reports";

import { convertToIstanbul } from "./to-istanbul.js";
/** @import { Options } from "./index.js"; */

/**
 * Create `node:test` reporter to generate istanbul coverage report.
 * @param {Options} [options]
 * @return {Transform}
 */
export const createReporter = (options = {}) => {
	const {
		outputDirectory = "coverage",
		reporter = "text",
		reporterOptions = {
			skipEmpty: false,
			skipFull: false,
			maxCols: process.stdout.columns || 100,
		},
	} = options;

	return new Transform({
		writableObjectMode: true,
		transform: (event, _encoding, callback) => {
			const { type, data } = event;
			if (type === "test:coverage") {
				const outputPath = resolve(data.summary.workingDirectory, outputDirectory);
				rmSync(outputPath, { force: true, recursive: true });

				const coverageMap = libCoverage.createCoverageMap(convertToIstanbul(data));
				const context = libReport.createContext({
					dir: outputPath,
					watermarks: libReport.getDefaultWatermarks(),
					coverageMap,
				});

				const report = reports.create(reporter, reporterOptions);
				report.execute(context);
			}

			callback(null);
		},
	});
};
