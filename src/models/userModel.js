import mongoose from "mongoose";
import { Schema } from "mongoose";

const userSchema = new Schema(
    {
        name: {type: String, required: true},
        username: {type: String, required: true, unique: true},
        email: {type: String, required: true, unique: true, match: [
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    "Please enter a valid email address"
                ]},
        password: {type: String, required: true},
        token: {type: String},
    }
)

const User = mongoose.model("User", userSchema);

export {User};