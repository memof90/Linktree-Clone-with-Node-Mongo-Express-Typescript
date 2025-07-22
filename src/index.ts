import { MongoDatabase } from "./config/db";
import { envs } from "./config/plugins/envs.plugin";
import { Server } from "./server";

(async() => {
    main();
})();

async function main() {
  const db = await MongoDatabase.connect({
    mongoUrl: envs.MONGO_URI,
    dbName: envs.MONGO_DB_NAME
  });
  Server.Start();
}
