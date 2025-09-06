import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import User from "../models/User.js"


const userRegisterMiddleware = async (req, res, next) => {
    try {
        const { username, email, password } = req.body
        const isUser = await User.findOne({ username })
        if (isUser) {
            return res.status(400).json({ message: "namn user goyucyun uni" })
        }
        if (password.trim().length < 3) {
            return res.status(400).json({ message: "password petq e parunaki 3-ic avel nish" })
        }
        next()
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const userLoginMiddleware = async (req, res, next) => {
    const { username, password } = req.body
    const isUser = await User.findOne({ username })
    if (!isUser) {
        return res.status(400).json({ message: "There is no such user" })
    }
    if (isUser.status === 0) {
        return res.status(400).json({ message: "You have not verified your Gmail." })
    }
    if (!bcrypt.compareSync(password, isUser.password)) {
        return res.status(400).json({ message: "You have entered an incorrect password" })
    }
    req.body.id = isUser._id
    next()
}



const userVerifyMiddleware = async (req, res, next) => {
    try {
        const RefreshToken = jwt.verify(req.cookies.RefreshToken, process.env.REFRESH_SECRET_KEY)
        console.log("RefreshToken", RefreshToken);
        req.body.user = RefreshToken
        next()
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}



export { userRegisterMiddleware, userLoginMiddleware, userVerifyMiddleware }