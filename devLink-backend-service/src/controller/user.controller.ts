import devLogger from "../libs/logger.libs";
import { Response, NextFunction, Request } from "express";
import { UnkownAny } from "../types/types";
import { getUserService } from "../service/user.service";
import { IJWTPayload } from "../interface/jwt.interface";
import { apiInstance } from "./base.controller";

async function getUser(req: Request, res: Response, next: NextFunction) {
  try {
    const user = req.user as object;
    const apiPayload = await getUserService(user as Partial<IJWTPayload>);
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(`Error Getting the User Response From the User Controller`);
    next(err);
  }
}

export { getUser };
