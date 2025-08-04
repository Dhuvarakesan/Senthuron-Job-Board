import cors from "cors";
import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import helmet from "helmet";
import morgan from "morgan";
import connectDB from './config/db';
import jobRoutes from './routes/jobRoutes';
// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(helmet()); // Security middleware
app.use(cors()); // Enable CORS
app.use(morgan('tiny')); // Logging middleware
app.use(express.json()); // Middleware to parse JSON bodies

// Connect to MongoDB
connectDB();

// Use routes
app.use('/', jobRoutes);

// Root path
app.get('/', (req: Request, res: Response) => {
  const port = process.env.PORT || 5000;
  res.send(`
    <div style="display: flex; justify-content: center; align-items: center; height:100%; text-align: center; font-family: Arial, sans-serif; background-color: #f8f9fa;">
      <pre style="font-size: 18px; font-weight: bold; color: #333; padding: 20px; border: 1px solid #ddd; border-radius: 10px; background-color: #ffffff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
🎉 Welcome to the Node.js Express MongoDB API! 🎉
--------------------------------------------
🚀 The server is up and running smoothly!
🌐 Current Status: ONLINE
🟢 Port: ${port}
--------------------------------------------
Thank you for using our service! 😊
Happy coding! ✨
      </pre>
    </div>
  `);
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
