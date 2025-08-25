import express from 'express';
import dotenv from "dotenv";
import cors from 'cors';
import authRoutes from './routes/auth.routes';
import taskRoutes from './routes/task.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());


app.use('/auth' , authRoutes);
console.log("Auth routes mounted");

app.use('/tasks', taskRoutes );

app.listen(PORT ,() => {
    console.log(`Server is running at http://localhost:${PORT}`)
});