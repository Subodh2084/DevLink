import Redis from "ioredis";
import { getRedisConnection } from "./connect";

class RedisClient {
  public redisConnection: Redis | null = null;

  private async initalizeRedisConnection() {
    if (!this.redisConnection) {
      this.redisConnection = await getRedisConnection();
    }
  }

  public async getRedisClient(): Promise<Redis | undefined> {
    await this.initalizeRedisConnection();
    if (this.redisConnection) {
      return this.redisConnection;
    }
  }
}

const getRedisInstance = (): RedisClient => {
  return new RedisClient();
};

export default getRedisInstance;
