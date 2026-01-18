import "dotenv/config.js";

export const config = {
  appEnv: process.env.APP_ENV || "production",
  appPort: process.env.APP_PORT || 3000,
  databaseUri: process.env.DATABASE_URI || "mongodb://localhost:27017/myapp",
  jwtSecret: process.env.JWT_SECRET || "default_jwt_secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1h",
};

export const environmentsVariables = async (requiredVars) => {
  const missingVars = requiredVars.filter((varName) => !process.env[varName]);
  if (missingVars.length) {
    throw new Error(
      `Missing required environment variables: ${missingVars.join(", ")}`
    );
  }
  console.log(`All required env variables are set ✅😊`);
  return true;
};
