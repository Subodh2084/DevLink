import jwt from "jsonwebtoken";
import { getEnvValue } from "../uitls/env.utils";
import { IJWTPayload } from "../interface/jwt.interface";

class JSONWebTokenHelper {
  public async createAccessToken(payload: IJWTPayload) {
    return new Promise((resolve, reject) => {
      const options = {
        issuer: "DEV-Link",
        expiresIn: "1h",
      } as jwt.SignOptions;
      try {
        const token = jwt.sign(
          payload,
          getEnvValue("SECRET_ACCESS_TOKEN"),
          options
        );
        resolve(token);
      } catch (err) {
        reject(err);
      }
    });
  }

  public async createRefreshToken(payload: IJWTPayload) {
    return new Promise((resolve, reject) => {
      const options = {
        issuer: "DEV-Link",
        expiresIn: "1d",
      } as jwt.SignOptions;
      try {
        const token = jwt.sign(
          payload,
          getEnvValue("SECRET_REFRESH_TOKEN"),
          options
        );
        resolve(token);
      } catch (err) {
        reject(err);
      }
    });
  }

  public async verifyAccessToken(token: string) {
    return new Promise((resolve, reject) => {
      try {
        const decodedToken = jwt.verify(
          token,
          getEnvValue("SECRET_ACCESS_TOKEN")
        );
        resolve(decodedToken);
      } catch (err) {
        reject(err);
      }
    });
  }
}

const getJSONWebTokenInstance = (): JSONWebTokenHelper => {
  return new JSONWebTokenHelper();
};

export default getJSONWebTokenInstance;
