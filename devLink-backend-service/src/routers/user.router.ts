import { verifyAuthToken } from "../middleware/auth.middleware";
import { Router } from "express";
import { baseUserConfig } from "../config/base.config";
import { userRouteConfig } from "../config/route.config";
import { getUser } from "../controller/user.controller";

const userRouter = Router();

userRouter.get(
  baseUserConfig["baseApi"],
  verifyAuthToken as any,
  getUser as any
);
userRouter.post(
  baseUserConfig["baseApi"],
  verifyAuthToken as any,[]


)
export default userRouter;
