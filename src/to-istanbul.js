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
			for (let i = 0; i < line - previousLine; i++) {
				const location = {
					start: {
						line: line - i,
						column: 0,
					},
					end: {
						line: line - i,
						column: Infinity,
					},
				};
				property.statementMap[String(previousLine + i)] = location;
				property.s[String(previousLine + i)] = i === 0 ? count : 1;
			}
			previousLine = line;
		}

		for (let index = 0; index < file.functions.length; index++) {
			const { name, line, count } = file.functions[index];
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
			property.fnMap[String(index)] = {
				name,
				line,
				decl: location,
				loc: location,
			};
			property.f[String(index)] = count;
		}

		for (let index = 0; index < file.branches.length; index++) {
			const { line, count } = file.branches[index];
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
			property.branchMap[String(index)] = {
				line,
				type: "branch",
				locations: [location],
				loc: location,
			};
			property.b[String(index)] = [count];
		}
	}

	return result;
};
