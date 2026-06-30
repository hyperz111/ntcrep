import { Transform } from "node:stream";
import { type ReportType, type ReportOptions } from "istanbul-reports";

export interface Options<T extends ReportType = "text"> {
	reporter?: T;
	reporterOptions?: ReportOptions[T];
	outputDirectory?: string;
}

/**
 * Create `node:test` reporter to generate istanbul coverage report.
 * @param {Options} [options]
 * @return {Transform}
 */
export declare const createReporter: (options?: Options) => Transform;
