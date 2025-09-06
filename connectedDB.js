import mongoose from "mongoose"

const connect = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/coinDesk")
        console.log("connectedDB");     
    } catch (error) {
        res.json({message: error.message})
    }
}

connect()