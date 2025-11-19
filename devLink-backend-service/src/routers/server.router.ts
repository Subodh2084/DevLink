import { Application } from "express";
import { baseRouteConfig } from "../config/base.config";
import { errorHandler } from "../middleware/error.middleware";
import healthRouter from "./health.router";
import authRouter from "./auth.router";
import userRouter from "./user.router";
import postRouter from "./post.router";

async function initalizeRouter(app: Application) {
  app.use(baseRouteConfig["baseApi"], [
    healthRouter,
    authRouter,
    userRouter,
    postRouter,
  ]);
  app.use(errorHandler);
}

export default initalizeRouter;
