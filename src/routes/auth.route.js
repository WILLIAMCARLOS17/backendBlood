import *as AuthController from "../controllers/auth.controller.js";
import express from "express";

const router=express.Router();
router.route("/login").post(AuthController.login);
router.route("/register").post(AuthController.register);

export default router ;
