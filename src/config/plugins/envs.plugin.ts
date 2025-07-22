import "dotenv/config";
import * as env from "env-var";

export const envs = {
  // mongoDB
  MONGO_URI: env.get("MONGO_URI").required().asString(),
  MONGO_DB_NAME: env.get("MONGO_DB_NAME").required().asString(),
  MONGO_USER: env.get("MONGO_USER").required().asString(),
  MONGO_PASS: env.get("MONGO_PASS").required().asString(),
};
