import { defineDatabaseDriver } from "@genius/workspace-plugin-sdk";

export default defineDatabaseDriver({
	driver: "libsql",
	load: () => import("@libsql/client"),
});
