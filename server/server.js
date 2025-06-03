import express from 'express';
import cors from 'cors';
import destRoutes from './routes/destination.js';
import connectDB from './db.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/destination',destRoutes);

app.listen(5000,()=>{
  console.log(`Server is running on http://localhost:5000`);
});

connectDB();