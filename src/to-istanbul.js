/** @import { EventData } from "node:test"; */

/** @import { CoverageMapData } from "istanbul-lib-coverage"; */

/**
 * Convert coverage data to istanbul format (some logics is from v8-to-istanbul).
 * Please note, this conversion isn't 100% compatible with istanbul format.
 * Because the coverage data is line-based.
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

		let previousLine = 0;
		for (const { line, count } of file.lines) {
			for (let j = 0; j < line - previousLine; j++) {
				const location = {
					start: {
						line: line - j,
						column: 0,
					},
					end: {
						line: line - j,
						column: Infinity,
					},
				};
				property.statementMap[previousLine + j] = location;
				property.s[previousLine + j] = j === 0 ? count : 1;
			}
			previousLine = line;
		}

		for (let i = 0; i < file.functions.length; i++) {
			const { name, line, count } = file.functions[i];
			const location = {
				start: {
					line,
					column: 0,
				},
				end: {
					line,
					column: Infinity,
				},
			};
			property.fnMap[i] = {
				name,
				line,
				decl: location,
				loc: location,
			};
			property.f[i] = count;
		}

		for (let i = 0; i < file.branches.length; i++) {
			const { line, count } = file.branches[i];
			const location = {
				start: {
					line,
					column: 0,
				},
				end: {
					line,
					column: Infinity,
				},
			};
			property.branchMap[i] = {
				line,
				type: "branch",
				locations: [location],
				loc: location,
			};
			property.b[i] = [count];
		}
	}

	return result;
};
