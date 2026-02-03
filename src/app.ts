import express, { Express } from "express";

const app: Express = express();

app.get("/", (req, res) => {
    res.send("Coding Challenge 2: Event Registration Service");
});

export default app;