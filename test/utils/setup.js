import * as path from "node:path";
import { snapshot } from "node:test";
import { formatWithOptions } from "node:util";

snapshot.setResolveSnapshotPath((filepath) =>
	path.resolve(import.meta.dirname, "..", "__snapshots__", `${path.basename(/** @type {string} */ (filepath))}.snap`),
);
snapshot.setDefaultSnapshotSerializers([
	(value) =>
		formatWithOptions(
			{
				depth: null,
				colors: false,
				breakLength: 1,
			},
			value,
		),
]);
