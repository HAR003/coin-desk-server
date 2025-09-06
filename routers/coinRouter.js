import express from "express"
import { addCartCoin, addWalletCoin, deleteCartCoin, sellWalletCoin } from "../controllers/coinController.js"

const coinRouter = express.Router()

coinRouter.post("/addCartCoin", addCartCoin)
coinRouter.post("/deleteCartCoin", deleteCartCoin)
coinRouter.post("/addWalletCoin", addWalletCoin)
coinRouter.post("/sellWalletCoin", sellWalletCoin)

export default coinRouter 