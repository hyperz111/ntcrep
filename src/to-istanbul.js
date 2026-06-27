/** @import { EventData } from "node:test"; */

/** @import { CoverageMapData } from "istanbul-lib-coverage"; */

/**
 * Convert node test coverage to istanbul format.
 * @param {EventData["TestCoverage"]} data
 * @return {CoverageMapData}
 */
export const convertToIstanbul = (data) => {
	/** @type {CoverageMapData} */
	const result = {};

	for (const file of data.summary.files) {
		const property = (result[file.path] = {
			path: file.path,
			statementMap: {},
			fnMap: {},
			branchMap: {},
			s: {},
			f: {},
			b: {},
		});

		for (let i = 0; i < file.lines.length; i++) {
			const { line, count } = file.lines[i];
			property.statementMap[i] = {
				start: {
					line,
					column: Infinity,
				},
				end: {
					line: line + count,
					column: Infinity,
				},
			};
			property.s[i] = 1;
		}

		for (let i = 0; i < file.functions.length; i++) {
			const { name, line, count } = file.functions[i];
			property.fnMap[i] = {
				name,
				line,
				decl: {
					start: {
						line,
						column: 0,
					},
					end: {
						line,
						column: Infinity,
					},
				},
				loc: {
					start: {
						line,
						column: 0,
					},
					end: {
						line,
						column: Infinity,
					},
				},
			};
			property.f[i] = count;
		}

		for (let i = 0; i < file.branches.length; i++) {
			const { line, count } = file.branches[i];
			property.branchMap[i] = {
				line,
				type: "branch",
				locations: [
					{
						start: {
							line,
							column: 0,
						},
						end: {
							line,
							column: Infinity,
						},
					},
				],
				loc: {
					start: {
						line,
						column: 0,
					},
					end: {
						line,
						column: Infinity,
					},
				},
			};
			property.b[i] = [1];
		}
	}

	return result;
};
