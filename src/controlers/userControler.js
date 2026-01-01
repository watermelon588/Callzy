import { User } from "../models/userModel.js";
import httpStatus from "http-status";
import bcrypt  from "bcrypt";
import jwt from "jsonwebtoken";

const login = async (req,res)=>{
    const {username, password} = req.body;

    if(!username || !password){
            return res.status(httpStatus["400_NAME"]).json({message : "Please provide the required fields !"})
        }
    try {
        const user = await User.findOne({username});
        if(!user){
            return res.status(httpStatus.NOT_FOUND).json({message: "User not found !"});
        }
        let isMatch = await bcrypt.compare(password,user.password);
        if (!isMatch){
            return res
            .status(httpStatus.UNAUTHORIZED)
            .json({ message: "Invalid credentials" });
        }
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        )

        user.token = token;
        await user.save();
        return res.status(httpStatus.OK).json({token: token})
    } catch (e) {
        res.json({message: `Something went wrong : ${e}`});
    }
}

const register = async (req,res)=>{
    const {name, username, email, password} = req.body;

    try{ 
        const existingUser = await User.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message : "User already exists !"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User(
            {
                name : name,
                username : username,
                email : email,
                password : hashedPassword,
            }
        );

        await newUser.save();

        res.status(httpStatus.CREATED).json({message: "User Registered successfully !"});
    } catch(e) {
        res.json({message: `Something went wrong : ${e}`});
    }
}

export { login, register };