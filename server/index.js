const dotenv = require('dotenv').config();
const express = require("express");
const connectToMongoDB = require('./DB/db');
const cors = require('cors');
const authRouter = require('./routes/route');
const noteRouter = require('./routes/noteRoute');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/note', noteRouter);

//connections
connectToMongoDB()
.then(()=>{
    app.listen(process.env.PORT, ()=>{console.log(`server is listning on port no http://localhost:${process.env.PORT}`)});
})
