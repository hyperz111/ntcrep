import * as fs from "node:fs";
import * as path from "node:path";
import { Transform } from "node:stream";

import libCoverage from "istanbul-lib-coverage";
import libReport from "istanbul-lib-report";
import reports from "istanbul-reports";

import { convertToIstanbul } from "./to-istanbul.js";
/** @import { Options } from "./types.js"; */

/**
 * @param {Options} options
 * @return {Transform}
 */
const createReporter = (options = {}) => {
	return new Transform({
		writableObjectMode: true,
		transform: (event, _encoding, callback) => {
			const { type, data } = event;
			if (type === "test:coverage") {
				const outputPath = path.resolve(data.workingDirectory, options.outputDirectory ?? ".coverage");
				if (options.clean && fs.existsSync(outputPath)) {
					fs.rmSync(outputPath, { force: true, recursive: true });
				}

				const coverageMap = libCoverage.createCoverageMap(convertToIstanbul(data));
				const context = libReport.createContext({
					dir: outputPath,
					watermarks: libReport.getDefaultWatermarks(),
					coverageMap,
				});

				const report = reports.create(options.reporter, options.reporterOptions);
				report.execute(context);
			}

			callback(null, "");
		},
	});
};

export { createReporter };
