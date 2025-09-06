import User from "../models/User.js"

const addCartCoin = async (req, res) => {
    try {
        const { id, CoinName } = req.body
        const user = await User.findById(id)
        const CurrentCart = user.cart
        const money = user.money
        if (CoinName) {
            const CoinKey = String(CoinName).trim().toUpperCase()
            if (CurrentCart.has(CoinKey)) {
                const ChangingCoin = CurrentCart.get(CoinKey)
                ChangingCoin.CoinCount += 1
                CurrentCart.set(CoinKey, ChangingCoin)
            } else {
                CurrentCart.set(CoinKey, {
                    CoinName: CoinKey,
                    CoinCount: 1
                })
            }
            await user.save()
            res.status(200).json({ message: "coin is added to the cart", CurrentCart, money })
        }
        res.status(200).json({ message: "You got your coins", CurrentCart, money })
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

const deleteCartCoin = async (req, res) => {
    try {
        const { id, CoinName } = req.body
        const user = await User.findById(id)
        const CoinKey = String(CoinName).trim().toUpperCase()
        const CurrentCart = user.cart
        const ChangingCoin = CurrentCart.get(CoinKey)
        if (ChangingCoin.CoinCount > 1) {
            ChangingCoin.CoinCount -= 1
            CurrentCart.set(CoinKey, ChangingCoin)
        } else {
            CurrentCart.delete(CoinKey)
        }
        await user.save()
        res.status(200).json({ message: "coin is deleted", CurrentCart })
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

const addWalletCoin = async (req, res) => {
    try {
        const { id, CoinName, CoinPrice } = req.body
        const user = await User.findById(id)
        const money = user.money
        const CurrentWallet = user.wallet
        if (CoinName) {
            const CoinUpdatedMoney = Number(money) - Number(CoinPrice)
            await User.findOneAndUpdate({ _id: id }, { money: CoinUpdatedMoney })
            const CoinKey = String(CoinName).trim().toUpperCase()
            console.log("wallet", CurrentWallet);
            if (CurrentWallet.has(CoinKey)) {
                const ChangingCoin = CurrentWallet.get(CoinKey)
                ChangingCoin.CoinCount += 1
                CurrentWallet.set(CoinKey, ChangingCoin)
            } else {
                CurrentWallet.set(CoinKey, {
                    CoinName: CoinKey,
                    CoinCount: 1
                })
            }
            await user.save()
            res.status(200).json({ message: "Coin is added in wallet", CurrentWallet, money: CoinUpdatedMoney })
        }
        res.status(200).json({ message: "you got wallet coins", CurrentWallet, money })

    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

const sellWalletCoin = async (req, res) => {
    try {
        const { id, CoinPrice, CoinName } = req.body
        const user = await User.findById(id)
        const userMoney = user.money
        const CoinKey = String(CoinName).trim().toUpperCase()
        const CurrentWallet = user.wallet
        const ChangingCoin = CurrentWallet.get(CoinKey)
        const CoinUpdatedMoney = Number(userMoney) + Number(CoinPrice)
        await User.findOneAndUpdate({ _id: id }, { money: CoinUpdatedMoney })
        if (ChangingCoin.CoinCount > 1) {
            ChangingCoin.CoinCount -= 1
            CurrentWallet.set(CoinKey, ChangingCoin)
        } else {
            CurrentWallet.delete(CoinKey)
        }
        await user.save()
        res.status(200).json({ message: "Coin is Sell", CurrentWallet, money: CoinUpdatedMoney })
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

export { addCartCoin, deleteCartCoin, addWalletCoin, sellWalletCoin }