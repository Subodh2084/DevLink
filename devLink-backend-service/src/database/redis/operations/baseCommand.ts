import getGetSetCommand from "./getSetCommand";

class RedisBaseCommand {
  public async getSet() {
    return getGetSetCommand();
  }
}

const getRedisBase = (): RedisBaseCommand => {
  return new RedisBaseCommand();
};

export default getRedisBase;
