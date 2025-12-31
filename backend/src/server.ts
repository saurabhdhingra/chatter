import dotenv from 'dotenv';
dotenv.config();
console.log('DATBASE_URL LOADED:', process.env.DATABASE_URL?.substring(0, 20) + '...');

import express from 'express';
import cors from 'cors';
import chatRoutes from './routes/chat';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// this is for checking if server is alive or not
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/chat', chatRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
