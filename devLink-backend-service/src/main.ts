import devLogger from "./libs/logger.libs";
import initalizeMiddleware from "./middleware/server.middleware";
import initalizeRouter from "./routers/server.router";
import express from "express";
import connectMongoDatabase from "./database/mongodb/connect";
import { connectRedis } from "./database/redis/connect";
import { closeServer } from "./uitls/node.utils";
import { UnkownAny } from "./types/types";
import { getEnvValue } from "./uitls/env.utils";
import { ERROR_TRACE_ENABLED } from "./constant/error.constant";
import { elasticClient } from "./elasticSearch/connect";

async function startExpressServer() {
  try {
    const app = express();
    await initalizeMiddleware(app);
    await initalizeRouter(app);
    await elasticClient()
    async function encapsulateConnectionServer() {
      connectRedis().then((status: boolean) => {
        if (status) {
          devLogger.info(`The Redis Has been Connected Successfully`);
          connectMongoDatabase()
            .then(() => {
              app.listen(getEnvValue("PORT"), () => {
                devLogger.info(
                  `The Backend Server is Running on the Server http://localhost:${getEnvValue(
                    "PORT"
                  )}/api/v1`
                );
              });
            })
            .catch((err) => {
              throw new Error(err);
            });
        }
      });
    }

    await encapsulateConnectionServer();
  } catch (err: UnkownAny) {
    if (err instanceof Error && ERROR_TRACE_ENABLED) {
      console.error(err);
    }
    devLogger.error(
      `Error Starting the Express Server, Backend Service is not Running`
    );
    closeServer();
  }
}

export default startExpressServer;
