const express = require("express");
const userRouter = require('./routes/user');
const { connectMongoDb }  = require('./db');
const {middleware} = require('./middlewares')


const app = express();
const PORT = 8000;

//connection
connectMongoDb("mongodb://127.0.0.1:27017/app-1").then(()=> console.log("MongoDB Connected"));


//middlewares
app.use(express.json());
app.use(middleware);

//routes
app.use("/user", userRouter);

app.listen(PORT, () => {
    console.log(`Server started at PORT: ${PORT}`);
});