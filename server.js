
import mongoose from "mongoose"
import dotenv from "dotenv"
import router from "./authRouter.js"
const app  = express()
app.use(express.json())
app.use("/api",)
dotenv.config(router)

async function start(){
    try{
        const PORT = process.env.PORT || 5000
        const DB_URL = process.env.DB_URL
        console.log(process.env.PORT);
        await mongoose.connect(DB_URL)
        app.listen(PORT,() => {
            console.log(`server work on http://localhost${PORT}`);
        })
    }catch(e){
        throw new Error(e)
    }
}
start()