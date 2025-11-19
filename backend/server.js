// server.js
// ------------------------------
// Import required modules
// ------------------------------
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Import your routes
import userRoutes from "./routes/userRoutes.js";

// Import MongoDB connection
import { connectDB } from "./config/db.js";

// ------------------------------
// Configure environment variables
// ------------------------------
dotenv.config();

// Initialize __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ------------------------------
// Initialize Express app
// ------------------------------
const app = express();

// ------------------------------
// Middleware
// ------------------------------
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies

// ------------------------------
// Connect to MongoDB
// ------------------------------
connectDB();

// ------------------------------
// API Routes
// ------------------------------
app.use("/api/users", userRoutes); // All user routes prefixed with /api/users

// ------------------------------
// Serve React frontend
// ------------------------------
// Serve static files from React build
app.use(express.static(path.join(__dirname, "public")));

// Catch-all route for React SPA (for client-side routing)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ------------------------------
// Start the server
// ------------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
