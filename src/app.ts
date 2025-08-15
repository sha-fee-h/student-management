import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import studentRoutes from "./routes/student.routes";
import path from 'path';


dotenv.config();
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use("/students", studentRoutes);

connectDB();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
