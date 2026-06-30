export const add = (a, b) => {
	if (a === b) {
		console.log("uncovered");
	}

	return a + b;
};

export const divide = (a, b) => {
	return a / b;
};
