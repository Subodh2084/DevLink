import Redis from "ioredis";
import devLogger from "../../../libs/logger.libs";

async function generateAllPostKey(userId: string) {
  return `${userId}-allPost`;
}
async function generateAllPostKeyElastic(userId: string) {
  return `${userId}-allPostElastic`;
}
async function generateUserPostKey(userId: string) {
  return `${userId}-userPost`;
}

async function isRedisKeyExists(
  redisClient: Redis,
  key: string
) {
  let redisKeyExists = false;
  const redisResponse = await redisClient.get(key);
  if (!redisResponse) {
    devLogger.info(`The Redis Key Does not Exists, Creating the Redis Key`);
  } else {
    redisKeyExists = true;
  }

  return redisKeyExists;
}

export { isRedisKeyExists, generateAllPostKey, generateUserPostKey,generateAllPostKeyElastic };
