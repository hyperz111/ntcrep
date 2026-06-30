export const add = (a, b) => {
	return a + b;
};

export const divide = (a, b) => {
	/* node:coverage ignore next 3 */
	if (a === b) {
		console.log("ignored");
	}

	return a / b;
};
