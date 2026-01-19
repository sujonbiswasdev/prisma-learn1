import { prisma } from "../lib/prisma";
import app from "./app";
const port=process.env.PORT || 5000
async function main() {
    try {
        await prisma.$connect()
        console.log("connected to database")
        app.listen(port,()=>{
            console.log(`server is running http://localhost:${port}`)
        })
    } catch (error) {
        console.error("An error recurred",error)
        process.exit(1)
    }
}
main()