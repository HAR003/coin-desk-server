import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        minlength: [3, "Username must be at least 3 characters long"],
        validate: {
            validator: function (value) {
                return value.trim().length > 3
            },
            message: "The username cannot be empty."
        }
    },
    email: { type: String, required: true, match: /.+\@.+\..+/ },
    password: {
        type: String,
        required: [true, "Password is required"],
        trim: true,
    },
    status: { type: Number },
    OneTimePass: { type: Number },
    cart: {
        type: Map,
        of: new mongoose.Schema({
            CoinName: String,
            CoinCount: Number
        },{_id: false}),
        default: () => new Map()
    },
    wallet: { 
        type: Map,
        of: new mongoose.Schema({
            CoinName: String,
            CoinCount: Number
        },{_id: false}),
        default: () => new Map()
     },
     money: {
        type: Number,
        default: 150000
     }
})

export default mongoose.model("User", userSchema)