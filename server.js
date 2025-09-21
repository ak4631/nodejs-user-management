const express = require("express");
const app = express();
const userRouter = require("./routes/user");
const PORT = 3000;
const {connectMongoDb} = require("./connection");
const {logReqRes} = require("./middlewares");

require('dotenv').config();
connectMongoDb(process.env.MONGODB_URI).then((res)=>console.log("Connected")).catch((err)=>console.log("Error",err));

app.use(express.json());
app.use(logReqRes("log.txt")); 


app.use("/user",userRouter);


app.listen(PORT,()=>{
    console.log(`Server Started at ${PORT}`);
})
