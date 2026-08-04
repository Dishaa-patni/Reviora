import type{ Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import strict from "node:assert/strict";

// This occurs because TypeScript compiles .ts files into .js files, and with ESM ("type": "module" and "module": "nodenext"), Node expects import paths to match the final JavaScript files that will run at runtime.


export const registerUser = async (req: Request, res: Response) => {
  
    const {fullName, email, password , confirmPassword} = req.body;

    // write the condition in better way

    if (!fullName || !email || !password || !confirmPassword) {
        return res.status(400).json({
          message: "All fields are required",
        });
      }


    const isAlreadyRegistered = await User.findOne({
        email
    });

    if(isAlreadyRegistered){
        return res.status(409).json({
            message: "Email already exists"
        })
    }
 
    if(password !== confirmPassword){
        return res.status(400).json({
            message: "Passwords do not match"
        })
    }

  
    const hashedPassword = await bcrypt.hash(password , 10)

    //this is database logic , try to write data base logic alag 

    const user = await User.create({
        fullName,
        email,
        password: hashedPassword
    })

    //if condition if user not created

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    res.cookie("refreshToken" , refreshToken, {
        httpOnly: true, 
        secure: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    //http only means that JavaScript cannot access cookie.
    // same site strict Helps prevent CSRF attacks.

    return res.status(201).json({
        message: "User Created Successfully",
        user:{
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        },
        accessToken,
    })


}