import express from "express"
import { userLoginMiddleware, userRegisterMiddleware, userVerifyMiddleware } from "../middlewares/userMiddleware.js"
import { GetUserMoney, userLoginController, userRegisterController, userVerifyAccessController, userVerifyByEmail, userVerifyController } from "../controllers/userController.js"

const userRouter = express.Router()
userRouter.post("/register", userRegisterMiddleware, userRegisterController)
userRouter.post("/login", userLoginMiddleware, userLoginController)
userRouter.get("/veriyByEmail", userVerifyByEmail)
userRouter.post("/verify", userVerifyMiddleware, userVerifyController)
userRouter.post("/getMoney", GetUserMoney)
userRouter.post("/verifyAccess", userVerifyAccessController)

export default userRouter