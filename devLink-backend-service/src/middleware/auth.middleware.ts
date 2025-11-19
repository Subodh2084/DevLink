import { NextFunction, Request } from "express";
import { UnkownAny } from "../types/types";
import devLogger from "../libs/logger.libs";
import { DatabaseException, UnauthorizedException } from "../exceptions";
import { StatusCodes } from "http-status-codes";
import getJSONWebTokenInstance from "../helpers/jsonwebtoken.helper";
import getMongoCrud from "../database/mongodb/operations/base";
import StatusCode from "http-status-codes";
import { getObjectValue } from "../uitls/common.utils";
import userModel from "../database/mongodb/entities/user.model";

declare global {
  namespace Express {
    interface Request {
      user?: any;
      token?: any;
    }
  }
}

async function verifyUserCredentials(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const userId = getObjectValue(req.user, "userId");
    const mongoCrudInstance = getMongoCrud();
    const selectQuery = await mongoCrudInstance.getSelect();
    const userDocument = await selectQuery.findQuery("_id", userId, userModel);

    if (!userDocument) {
      throw new DatabaseException(
        StatusCode.BAD_REQUEST,
        `The User Does not Exists on the Database`
      );
    }

    devLogger.info(`The User Exists on the Dev Link System`);
    next();
  } catch (err: UnkownAny) {
    devLogger.error(`Error Verifying the User Credentials...`);
    next(err);
  }
}

async function verifyAuthToken(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const jwtInstance = getJSONWebTokenInstance();

  try {
    let headerToken = req.headers["authorization"] ?? req.headers.authorization;

    if (!headerToken) {
      throw new UnauthorizedException(
        StatusCodes.UNAUTHORIZED,
        `The Token is Missing on the Headers`
      );
    }

    const hasBearerToken = headerToken.startsWith("Bearer");

    if (hasBearerToken) {
      headerToken = headerToken.split("Bearer")[0] as string;
    }

    const decodedToken = await jwtInstance.verifyAccessToken(headerToken);

    if (Object.entries(decodedToken as unknown as object).length === 0) {
      throw new UnauthorizedException(
        StatusCodes.UNAUTHORIZED,
        `The Decoded Payload is Empty or The Payload Does not Exists for the Payload`
      );
    }

    const userExists = "user" in req && req["user"];
    const tokenExists = "token" in req && req["token"];

    if (!userExists) {
      req.user = decodedToken;
    }

    if (!tokenExists) {
      req.token = headerToken;
    }

    next();
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error Verifying the Authentication Token From the Headers`
    );
    next(err);
  }
}

export { verifyAuthToken, verifyUserCredentials };
