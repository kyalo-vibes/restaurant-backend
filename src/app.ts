import express from "express";
import type { Request, Response } from "express";
import authRoute from "./route/authRoute";
import menuRoute from "./route/menuRoute";

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.json({ message: "Restaurant backend is running 🚀"});
});
app.use('/auth', authRoute);
app.use('/api/menu', menuRoute);


export default app;