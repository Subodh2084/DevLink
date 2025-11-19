import { Router } from "express";
import { baseAuthConfig } from "../config/base.config";
import { authRouteConfig } from "../config/route.config";
import {
  signInAuth,
  signupAuth,
  logoutAuth,
} from "../controller/auth.controller";
import {verifyAuthToken} from "../middleware/auth.middleware";

const authRouter = Router();

authRouter.post(
  baseAuthConfig["baseApi"].concat(authRouteConfig["signup"]),
  signupAuth
);

authRouter.post(
  baseAuthConfig["baseApi"].concat(authRouteConfig["login"]),
  signInAuth
);

authRouter.post(
  baseAuthConfig["baseApi"].concat(authRouteConfig["logout"]),
  verifyAuthToken as any,
  logoutAuth
);

export default authRouter;