// server.js
import express from "express";
import dotenv from "dotenv";
import StreamVideo from "@stream-io/video-server-sdk";

dotenv.config();
const app = express();
const port = 4000;

const serverClient = new StreamVideo.ServerClient({
  apiKey: process.env.STREAM_API_KEY!,
  apiSecret: process.env.STREAM_API_SECRET!,
});

app.get("/api/token", (req, res) => {
  const userId = req.query.userId as string;
  if (!userId) return res.status(400).send("Missing userId");

  const token = serverClient.createToken(userId);
  res.json({ token });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
