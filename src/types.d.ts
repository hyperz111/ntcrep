import { type ReportType, type ReportOptions } from "istanbul-reports";

export interface Options<T extends ReportType = "text"> {
	reporter?: T;
	reporterOptions?: ReportOptions<T>;
	outputDirectory?: string;
	clean?: boolean;
}
