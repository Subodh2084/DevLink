import Redis, { RedisOptions } from "ioredis";
import { getEnvValue } from "../../uitls/env.utils";

const redisInstance = new Redis({
  port: Number(getEnvValue("REDIS_PORT")),
  host: String(getEnvValue("REDIS_HOST")),
} as RedisOptions);

async function connectRedis(): Promise<boolean> {
  return new Promise(async (resolve, reject) => {
    await redisInstance.flushall();
    const redisResponse: "PONG" = await redisInstance.ping();
    resolve(
      typeof redisResponse === "string" && redisResponse.includes("PONG")
    );
  });
}

async function getRedisConnection(): Promise<Redis> {
  return redisInstance;
}

export { connectRedis, getRedisConnection };
