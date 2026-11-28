import { Server } from "http";
import app from "./app";
import { envConfig } from "./app/config/envConfig";
import { seedSuperAdmin } from "./app/utils/seed";

let server: Server | undefined;

const bootstrap = async () => {
  try {
    await seedSuperAdmin();
    app.listen(envConfig.PORT, () => {
      console.log(`Server is running on port ${envConfig.PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
    process.exit(1);
  }
};

process.on("SIGTERM", () => {
  console.log(`SIGTERM signal received. Shutting down server....`);

  if (server) {
    server.close(() => {
      console.log(`Server close gracefully`);
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("SIGINT", () => {
  console.log(`SIGINT signal received. Shutting down server...`);

  if (server) {
    server.close(() => {
      console.log(`Server close gracefully`);
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("uncaughtException", (err) => {
  console.log(`Uncaught Exception Detected... Shutting down server`, err);

  if (server) {
    server.close(() => {
      console.log(`Server close gracefully`);
      process.exit(1);
    });
  }

  process.exit(1);
});

process.on("unhandledRejection", (err) => {
  console.log(`Unhandled Rejection Detected... Shutting down server`, err);

  if (server) {
    server.close(() => {
      console.log(`Server close gracefully`);
      process.exit(1);
    });
  }

  process.exit(1);
});

bootstrap();
