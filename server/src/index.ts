import dotenv from "dotenv"
dotenv.config();

//to use this kind of dot env we added experimental approach in package.json

import app from "./app.js"
import connectDB from "./db/index.js";

const PORT = process.env.PORT || 8000 
// write if condition if no port and remove hardcoded value 

connectDB();
app.listen(PORT , () => {
    console.log(`Server is running on ${PORT}`)
})

