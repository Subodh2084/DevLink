import dotenv from "dotenv";
dotenv.config();

const getEnvValue = (key: string) => {
  let envValue: string | undefined;
  if (Object.prototype.hasOwnProperty.call(process.env, key)) {
    envValue = process.env[key];
  }
  if (!envValue) {
    throw new Error(
      `The Key ${key} Does not Exists on the Environment Variable`
    );
  }
  return envValue;
};

export { getEnvValue };
