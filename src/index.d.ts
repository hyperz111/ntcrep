import { Transform } from "node:stream";
import { type ReportType, type ReportOptions } from "istanbul-reports";

export interface Options<T extends ReportType = "text"> {
	reporter?: T;
	reporterOptions?: ReportOptions[T];
	outputDirectory?: string;
}

/**
 * Create `node:test` reporter to generate coverage reports.
 */
export declare const createReporter: <T>(options?: Options<T>) => Transform;
