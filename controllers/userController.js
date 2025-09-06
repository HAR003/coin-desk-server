import sendMail from "../mail/sendmailer.js"
import User from "../models/User.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
const userRegisterController = async (req, res) => {
    try {
        const { username, email, password } = req.body
        const OneTimePass = Math.round(Math.random() * 100) + Date.now() + Math.round(Math.random() * 100)
        const hashedPass = bcrypt.hashSync(password, Number(process.env.BCRYPT_HASH))
        const user = await User.create({
            username,
            email,
            status: 0,
            password: hashedPass,
            OneTimePass,
        })
        sendMail(email, `Click Here http://${req.headers.host}/user/veriyByEmail?OneTimePass=${OneTimePass}`)
        res.status(200).json({ message: "You have 15 minutes to verify your Gmail" })
        setTimeout(async () => {
            const user = await User.findOne({ username })
            if (user.status === 0) {
                await User.findOneAndDelete({ username })
            }
        }, 900000);
    } catch (error) {
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(e => e.message)
            return res.status(400).json({ message: messages[0] })
        }
        res.status(400).json({ message: error.message })
    }
}

const userVerifyByEmail = async (req, res) => {
    try {
        const { OneTimePass } = req.query
        await User.findOneAndUpdate({ OneTimePass }, { status: 1 }, { new: true, runValidators: true })
        return res.redirect("http://localhost:3000/login?verified=success")
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const userLoginController = async (req, res) => {
    try {
        const { username, id } = req.body
        const RefreshToken = jwt.sign({ username, id }, process.env.REFRESH_SECRET_KEY, { expiresIn: "30d" })
        const AccessToken = jwt.sign({ username, id }, process.env.ACCESS_SECRET_KEY, { expiresIn: "15m" })
        res.cookie("RefreshToken", RefreshToken, {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24 * 30,
        })
        res.status(200).json({ message: "you are login", AccessToken })
    } catch (error) {
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map(e => e.message)
            return res.status(400).json({ message: messages[0] })
        }
        res.status(400).json({ message: error.message })
    }
}

const userVerifyController = async (req, res) => {
    try {
        const { user } = req.body
        const RefreshToken = jwt.sign({ username: user.username, id: user.id }, process.env.REFRESH_SECRET_KEY, { expiresIn: "30d" })
        console.log(RefreshToken);
        const AccessToken = jwt.sign({ username: user.username, id: user.id }, process.env.ACCESS_SECRET_KEY, { expiresIn: "15m" })
        console.log("controller");
        console.log("accestoken", AccessToken);
        res.cookie("RefreshToken", RefreshToken, {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24 * 30,
        })
        res.status(200).json({ message: "user is verified", AccessToken: AccessToken, user })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

const userVerifyAccessController = async (req, res) => {
    try {
        const authHeader = req.headers.authorization 
        const AccessToken = authHeader && authHeader.split(" ")[1];
        const user = jwt.verify(AccessToken, process.env.ACCESS_SECRET_KEY)
        res.status(200).json({ message: "Access token is verified", user })
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

const GetUserMoney = async (req, res) => {
    try {
        const { id } = req.body
        const user = await User.findById(id)
        const money = user.money
        console.log(money);
        res.status(200).json({ message: "your money", money })
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}



export { userRegisterController, userVerifyByEmail, userLoginController, userVerifyController, GetUserMoney, userVerifyAccessController }