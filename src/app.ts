import express from "express";
import type { Request, Response } from "express";
import authRoute from "./route/authRoute";

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.json({ message: "Restaurant backend is running 🚀"});
});
app.use('/auth', authRoute);


export default app;