import cors, { CorsOptions } from "cors";

const corsConfig = {
  origin: "*",
  methods: ["GET", "POST", "PATCH", "DELETE", "PUT"],
  credentials: true,
} as CorsOptions;

export { corsConfig };
