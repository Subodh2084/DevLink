import devLogger from "../libs/logger.libs";
import { UnkownAny } from "../types/types";
import { Request, Response, NextFunction } from "express";
import {
  loginService,
  logoutService,
  signUpService,
} from "../service/auth.service";
import { ILogin, ISignUP } from "../interface/auth.interface";
import { loginSchema, signupSchema } from "../validation/auth.validation";
import { ZodError } from "zod";
import { mapZodMessages } from "../mapper/zod.mapper";
import { apiInstance } from "./base.controller";
import { IJWTPayload } from "../interface/jwt.interface";

async function signupAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const content = req.body as Partial<ISignUP>;
    const parseContent = await signupSchema.parseAsync(content);
    const apiResponse = await signUpService(parseContent as Partial<ISignUP>);
    const { data, message } = apiResponse;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    if (err instanceof ZodError) {
      devLogger.error(`ZOD Error, Mapping the Error with the ZOD Mapper`);
      const zodPayload = mapZodMessages(err.issues);
      apiInstance.sendErrorGenericResponse(res, zodPayload);
    }
    devLogger.error(`Error Getting the Resposne From the Auth Controller`);
    next(err);
  }
}

async function signInAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const content = req.body as Partial<ILogin>;
    const parseContent = await loginSchema.parseAsync(content);
    const apiResponse = await loginService(parseContent as Partial<ILogin>);
    const { data, message } = apiResponse;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    if (err instanceof ZodError) {
      devLogger.error(`ZOD Error, Mapping the Error with the ZOD Mapper`);
      const zodPayload = mapZodMessages(err.issues);
      apiInstance.sendErrorGenericResponse(res, zodPayload);
    }
    devLogger.error(`Error Getting the Response From the Auth Controller`);
    next(err);
  }
}

async function logoutAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.token as string;
    const userContent = req.user as object;
    const apiPayload = await logoutService(
      token as string,
      userContent as Partial<IJWTPayload>
    );
    const { data, message } = apiPayload;
    apiInstance.sendGenericResponse(res, data, message);
  } catch (err: UnkownAny) {
    devLogger.error(
      `Error Getting the Response From the  Logout Auth Controller`
    );
    next(err);
  }
}

export { signupAuth, signInAuth, logoutAuth };
