import express, { Application } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import { corsConfig } from "../config/cors.config";

async function initalizeMiddleware(app: Application) {
  app.use(helmet());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan("dev"));
  app.use(cors(corsConfig));
}

export default initalizeMiddleware;
