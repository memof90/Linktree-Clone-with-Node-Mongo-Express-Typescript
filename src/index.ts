import { envs } from "./config";
import { MongoDatabase } from "./data/mongo";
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
