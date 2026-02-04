import express, { Express } from "express";
import eventRoutes from "./api/v1/routes/eventRoutes";

const app: Express = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Coding Challenge 2: Event Registration Service");
});

app.use("/api/v1/", eventRoutes);

export default app;