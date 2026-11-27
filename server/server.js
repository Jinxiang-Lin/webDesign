import express from "express";
import cors from "cors";
import { llm } from "./llm.js";
import { dataOrganizer } from "./dataOrganizer.js";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.post("/api/pages", (req, res) => {
  const { boards, shapes } = req.body;
  dataOrganizer(boards, shapes);
  res.status(200).json({
    success: true,
    message: "Page attributes received successfully",
    data: boards,
  });
});
// const ask = "why do we have async await and promise.";
// const answer = await llm(ask);
// console.log(answer);
app.listen(3001, () => {
  console.log("API server listening on http://localhost:3001");
});
