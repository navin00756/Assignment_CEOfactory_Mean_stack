import express from "express";

import {

    register,

    login,

    getMe

} from "../controllers/authController.js";

import authMiddleware
from "../middleware/authMiddleware.js";

import validationMiddleware
from "../middleware/validationMiddleware.js";

import {

    registerValidator,

    loginValidator

} from "../validators/authValidator.js";

const router = express.Router();


router.post(

    "/register",

    registerValidator,

    validationMiddleware,

    register

);


router.post(

    "/login",

    loginValidator,

    validationMiddleware,

    login

);


router.get(

    "/me",

    authMiddleware,

    getMe

);

export default router;