"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const generation_1 = __importDefault(require("./routes/generation"));
const errorHandler_1 = require("./utils/errorHandler");
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
// Middleware
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Connect to MongoDB
mongoose_1.default.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dockgen')
    .then(() => {
    console.log('✅ Connected to MongoDB');
})
    .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
});
// Routes
app.use('/api/generation', generation_1.default);
// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'DockGen AI Backend'
    });
});
// Error handling middleware
app.use(errorHandler_1.errorHandler);
// Start server
app.listen(PORT, () => {
    console.log(`🚀 DockGen AI Backend running on port ${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
exports.default = app;
// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import mongoose from 'mongoose';
// import generationRoutes from './routes/generation';
// // Assuming errorHandler is in './utils/errorHandler.js' or similar
// // If it's a default export, it's fine. If not, you might need { errorHandler }
// import { errorHandler } from './utils/errorHandler';
// // Load environment variables
// dotenv.config();
// const app = express();
// const PORT = process.env.PORT || 10000;
// // --- SIMPLIFIED CORS CONFIGURATION ---
// // Simple CORS configuration that should work reliably
// app.use(cors({
//   origin: [
//     'https://dock-generator-frontend.vercel.app',
//     'http://localhost:3000'
//   ],
//   credentials: true,
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
// }));
// // --- END OF CORS CONFIGURATION ---
// // Middleware
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// // Connect to MongoDB
// mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dockgen')
//   .then(() => {
//     console.log('✅ Connected to MongoDB');
//   })
//   .catch((error) => {
//     console.error('❌ MongoDB connection error:', error);
//     process.exit(1);
//   });
// // Routes
// app.use('/api/generation', generationRoutes);
// // Health check endpoint
// app.get('/health', (req, res) => {
//   res.json({ 
//     status: 'OK', 
//     timestamp: new Date().toISOString(),
//     service: 'DockGen AI Backend'
//   });
// });
// // Error handling middleware
// app.use(errorHandler);
// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 DockGen AI Backend running on port ${PORT}`);
//   console.log(`📊 Health check: http://localhost:${PORT}/health`);
//   console.log(`🔑 CORS enabled for: https://dock-generator-frontend.vercel.app, http://localhost:3000`);
//   console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
//   console.log(`📦 Process working directory: ${process.cwd()}`);
//   console.log(`📁 Files in current directory: ${require('fs').readdirSync('.').join(', ')}`);
// });
// export default app;
//# sourceMappingURL=index.js.map