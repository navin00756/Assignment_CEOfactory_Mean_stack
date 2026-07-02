import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";


// Register

export const register = async (req, res, next) => {

    try {

        const {

            name,

            email,

            password

        } = req.body;

        const existingUser = await User.findOne({

            email

        });

        if (existingUser) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }

        const hashedPassword = await bcrypt.hash(

            password,

            10

        );

        const user = await User.create({

            name,

            email,

            password: hashedPassword

        });

        res.status(201).json({

            success: true,

            message: "Registration Successful",

            token: generateToken(user._id),

            user: {

                id: user._id,

                name: user.name,

                email: user.email

            }

        });

    }

    catch (error) {

        next(error);

    }

};


// Login

export const login = async (req, res, next) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await User.findOne({

            email

        });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid Credentials"

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Credentials"

            });

        }

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token: generateToken(user._id),

            user: {

                id: user._id,

                name: user.name,

                email: user.email

            }

        });

    }

    catch (error) {

        next(error);

    }

};


// Logged-in User

export const getMe = async (

    req,

    res,

    next

) => {

    try {

        const user = await User.findById(

            req.user.id

        ).select("-password");

        res.status(200).json({

            success: true,

            user

        });

    }

    catch (error) {

        next(error);

    }

};