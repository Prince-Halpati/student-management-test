const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

connectDB();
app.use("/api/student", studentRoutes);

app.listen(process.env.PORT, () => {
    console.log("Running Port on 8000")
});