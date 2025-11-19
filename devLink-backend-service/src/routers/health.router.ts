import { Router } from "express";
import { healthRouteConfig } from "../config/route.config";
import { getHealthStatus } from "../controller/health.controller";

const healthRouter = Router();

healthRouter.get(healthRouteConfig["getHealth"], getHealthStatus);

export default healthRouter;
