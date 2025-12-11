import cors from "cors";
import helmet from "helmet";

export const securityMiddlewares = [
  helmet(),
  cors({
    origin: [
      "http://localhost:5173",     // old dev origin
      "http://127.0.0.1:5174",     // your current Vite origin
      "http://localhost:5174",     // ADDED: localhost origin
      "http://localhost:5175",     // alternate port
      "http://127.0.0.1:5175",     // current frontend port
    ],
    credentials: true,
  }),
];
