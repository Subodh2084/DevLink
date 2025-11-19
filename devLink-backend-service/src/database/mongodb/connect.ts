import devLogger from "../../libs/logger.libs";
import mongoose from "mongoose";
import { UnkownAny } from "../../types/types";
import { getEnvValue } from "../../uitls/env.utils";

async function connectMongoDatabase() {
  let retryCount = 5;
  let retryStatus = true;

  while (retryCount > 0 && retryStatus) {
    try {
      const mongoConnection = await mongoose.connect(
        getEnvValue("MONGO_URL") as string
      );
      const connectionName = mongoConnection.connection.name;
      if (connectionName) {
        devLogger.info(`Database Connected SuccessFully ${connectionName}`);
      }
      return mongoConnection;
    } catch (err: UnkownAny) {
      devLogger.error(
        `Error Connecting to the Database At the Retry Count ${retryCount} and Status : ${retryStatus}`
      );
    }
  }
}

export default connectMongoDatabase;
