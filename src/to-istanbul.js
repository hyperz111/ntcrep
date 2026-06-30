/** @import { EventData } from "node:test"; */

/** @import { CoverageMapData, FileCoverageData } from "istanbul-lib-coverage"; */

/**
 * Convert coverage data to istanbul format (some logics is from v8-to-istanbul).
 * Please note, this conversion isn't 100% compatible with istanbul format.
 * Because the coverage data is line-based.
 * @param {EventData.TestCoverage} data
 * @return {CoverageMapData}
 */
export const convertToIstanbul = (data) => {
	/** @type {CoverageMapData} */
	const result = {};

	for (const file of data.summary.files) {
		/** @type {FileCoverageData} */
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
				const actualLine = previousLine + i + 1;
				const location = {
					start: {
						line: actualLine,
						column: 0,
					},
					end: {
						line: actualLine,
						column: Infinity,
					},
				};
				const key = String(actualLine - 1);
				property.statementMap[key] = location;
				property.s[key] = i === 0 ? count : 1;
			}
			previousLine = line;
		}

		for (let index = 0; index < file.functions.length; index++) {
			const { name, line, count } = /** @type {{ name: string, line: number, count: number }} */ (file.functions[index]);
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
			const key = String(index);
			property.fnMap[key] = {
				name,
				line,
				decl: location,
				loc: location,
			};
			property.f[key] = count;
		}

		for (let index = 0; index < file.branches.length; index++) {
			const { line, count } = /** @type {{ line: number, count: number }} */ (file.branches[index]);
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
			const key = String(index);
			property.branchMap[key] = {
				line,
				type: "branch",
				locations: [location],
				loc: location,
			};
			property.b[key] = [count];
		}
	}

	return result;
};
