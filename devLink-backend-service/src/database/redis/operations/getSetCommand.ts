import Redis from "ioredis";

class GetSetCommand {
  public async getCommand(client: Redis, key: string) {
    const redisResponse = await client.get(key);
    return redisResponse;
  }

  public async setCommand(
    client: Redis,
    key: string,
    value: string,
    expires = 60 * 60 * 24
  ) {
    const saveResponse = await client.setex(key, expires, value);
    return typeof saveResponse === "string" && saveResponse.includes("OK");
  }
}

const getGetSetCommand = (): GetSetCommand => {
  return new GetSetCommand();
};

export default getGetSetCommand;
