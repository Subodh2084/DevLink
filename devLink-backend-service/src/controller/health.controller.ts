import devLogger from "../libs/logger.libs";
import { getHealthService } from "../service/health.service";
import { Request, Response, NextFunction } from "express";
import { UnkownAny } from "../types/types";
import { apiInstance } from "./base.controller";

async function getHealthStatus(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const apiPayload = await getHealthService();
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error Getting the Response From the Health Status Controller`
    );
    next(err);
  }
}

export { getHealthStatus };
