import express from "express"
import "dotenv/config"
import cors from "cors"
import "./connectedDB.js"
import cookieParser from "cookie-parser"
import userRouter from "./routers/userRouter.js"
import coinRouter from "./routers/coinRouter.js"
const server = express()
server.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}))
server.use(express.json())
server.use(cookieParser())

server.use("/user", userRouter)
server.use("/coin", coinRouter)
server.listen(process.env.PORT)