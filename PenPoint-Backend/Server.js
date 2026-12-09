import app from "./src/app.js";
import dotenv from "dotenv";
import connectdb from "./src/db/connectdb.js"
dotenv.config();

const port= process.PORT || 3000;
connectdb();

app.listen(port, ()=>{
    console.log(`https://localhost:${port}`);
})