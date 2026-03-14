import express from "express";
import phoneRoutes from "./infrastructure/routes/phoneRoutes.js";
import { phoneController } from "./infrastructure/config/container.js";

const app = express();
app.use(express.json());

app.use("/api", phoneRoutes(phoneController));

export default app;
