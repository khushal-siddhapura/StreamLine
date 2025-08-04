import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import { connectDB } from "./lib/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import http from "http";
import session from "express-session";
import { initSocket } from "./lib/socket.js"; // Import socket initialization function

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Session middleware
const sessionMiddleware = session({
  secret: "skhushalh123",
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: false, // set to true if you're using HTTPS
    maxAge: 3600000, // 1 hour
  },
});

app.use(express.json()); // help to extract json data from the request body
app.use(cookieParser()); // help to parse cookies from the request headers
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true })); // help to allow cross-origin requests
app.use(sessionMiddleware);

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

// Create HTTP server after app configuration
const server = http.createServer(app);

// Initialize socket after server creation
initSocket(server, sessionMiddleware);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});

export { app, server, sessionMiddleware };
