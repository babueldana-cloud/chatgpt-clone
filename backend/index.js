import 'dotenv/config';

import express from 'express';
import db from './db/db.config.js';
import mainRouter from './src/api/main.routes.js';
import cors from 'cors';
import { errorHandler } from './src/middleware/error-handler.js';

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

app.use(express.json());
app.use('/api', mainRouter);

// Final middleware for error handling
app.use(errorHandler);

async function startServer() {
    try {
        const connection = await db.getConnection();
        connection.release();

       const PORT = process.env.PORT || 3777;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
    } catch (error) {
        console.error('Error starting server:', error);
    }
}

startServer();
