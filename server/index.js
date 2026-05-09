import express from "express";
import cors from "cors";
import pool, { testConnection } from "./config/db.js";
import { createAllTable } from "./utils/dbUtils.js";
import authRoute from "./routes/auth.route.js";
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoute);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, async () => {
  console.log(`Server is running on port ${port}`);
  try {
    await testConnection();
    await createAllTable();
  } catch (error) {
    console.log(error);
  }
});
