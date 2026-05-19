import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv/config'
import router from './routes/userRoute.js';
import connectDB from './config/connect.js';
const PORT = process.env.PORT || 5000;

const app = express()
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
connectDB()
app.use('/', router)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
