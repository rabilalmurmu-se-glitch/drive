import express from "express";
import cors from "cors";
import { config, environmentsVariables } from "./config/config.js";
import { connectDB } from "./config/connection.js";
import router from "./routes/index.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";

try {
  await environmentsVariables([
    "APP_ENV",
    "APP_PORT",
    "DATABASE_URI",
    "JWT_SECRET",
    "JWT_EXPIRES_IN",
  ]);

  await connectDB(config);
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get("/", (req, res) => {
    res.send("Welcome to the Drive API");
  });

  app.use("/api/v1", router);

  app.use(globalErrorHandler);

  app.listen(config.appPort, () => {
    console.log(
      `Server running in ${config.appEnv} mode on port ${config.appPort} 🚀`
    );
  });
} catch (error) {
  console.error("❌ Server initialization failed:", error);
  process.exit(1);
}
