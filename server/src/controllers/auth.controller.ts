import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken";
import User from "../models/user.model.js";

// This occurs because TypeScript compiles .ts files into .js files, and with ESM ("type": "module" and "module": "nodenext"), Node expects import paths to match the final JavaScript files that will run at runtime.

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
};


export const registerUser = async (req: Request, res: Response) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body;

        if (!fullName || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const isAlreadyRegistered = await User.findOne({
            email,
        });

        if (isAlreadyRegistered) {
            return res.status(409).json({
                message: "Email already exists",
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email,
            password: hashedPassword,
        });

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        res.cookie("refreshToken", refreshToken, cookieOptions);

        // httpOnly means that JavaScript cannot access cookie.
        // sameSite strict helps prevent CSRF attacks.

        return res.status(201).json({
            message: "User Created Successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
            accessToken,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while creating user",
        });
    }
};

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        res.cookie("refreshToken", refreshToken, cookieOptions);

        return res.status(200).json({
            message: "Logged in successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
            },
            accessToken,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while logging in",
        });
    }
};

export const logoutUser = (_req: Request, res: Response) => {
    res.clearCookie("refreshToken", cookieOptions);

    return res.status(200).json({
        message: "Logged out successfully",
    });
};

export const refreshAccessToken = async (req: Request, res: Response) => {
    try {
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                message: "Refresh token is required",
            });
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET as string
        ) as JwtPayload;

        if (!decoded.id) {
            return res.status(401).json({
                message: "Invalid refresh token",
            });
        }

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "Invalid refresh token",
            });
        }

        const accessToken = user.generateAccessToken();
        const newRefreshToken = user.generateRefreshToken();

        res.cookie("refreshToken", newRefreshToken, cookieOptions);

        return res.status(200).json({
            message: "Access token refreshed successfully",
            accessToken,
        });
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired refresh token",
        });
    }
};
