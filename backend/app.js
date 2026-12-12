import express from "express";
import cors from "cors";
import taskRouter from "./tasks/taskRoute.js";

const PORT = 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use("/tasks", taskRouter);

app.get("/", (req, res) => {
    res.status(200).json({ message:"Welcome to Osumare!" });
});

app.listen(PORT, () => {
    console.log("Server started!");
});