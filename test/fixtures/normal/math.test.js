import { test } from "node:test";
import { equal } from "node:assert/strict";

import { add, divide } from "./math.js";

test("add", () => {
	equal(add(1, 2), 3);
});

test("divide", () => {
	equal(divide(4, 2), 2);
});
