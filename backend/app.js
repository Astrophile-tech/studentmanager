const express = require('express');
const app = express();
const port=3000;
const cors=require('cors');
app.use(cors())
const userRoutes=require('./routes/userRoutes');

const connectDB=require('./db');
require('dotenv').config();

app.use(express.json());
connectDB();
app.use('/', userRoutes);

app.listen(port,()=>{
    console.log(`App listening on port ${port}`)
})