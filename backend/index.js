import 'dotenv/config';

import express from 'express';
import db from './db/db.config.js';
import mainRouter from './src/api/main.routes.js';
import cors from 'cors';
import { errorHandler } from './src/middleware/error-handler.js';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use('/api', mainRouter);

// Final middleware for error handling
app.use(errorHandler);

async function startServer() {
    try {
        const connection = await db.getConnection();
        connection.release();

        app.listen(3777, () => {
            console.log('Server is running on http://localhost:3777');
        });
    } catch (error) {
        console.error('Error starting server:', error);
    }
}

startServer();