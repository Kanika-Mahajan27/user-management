import express from "express";
import userRoutes from "./routes/user.routes";
import { logger } from "./middlewares/logger.middleware";
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/users", userRoutes);

app.use(errorHandler);

export default app;
