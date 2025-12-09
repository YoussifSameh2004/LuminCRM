import express from "express";
import cookieParser from "cookie-parser";
import { requestLogger } from "./config/logger.js";
import { securityMiddlewares } from "./config/security.js";
import routes from "./routes/index.js";
import { errorHandler } from "./common/middlewares/errorHandler.js";

const app = express();

// core middlewares
app.use(express.json());
app.use(cookieParser());
app.use(requestLogger);
securityMiddlewares.forEach((mw) => app.use(mw));

// routes
app.use("/api", routes);

// error handler
app.use(errorHandler);

export default app;
