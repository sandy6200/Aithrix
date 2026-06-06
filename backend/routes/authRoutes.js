import express from "express";
import {
  register,
  login,
  logout,
  googleLogin,
} from "../controller/authController.js";

const authRoutes = express.Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.get("/logout", logout);
authRoutes.post("/googlelogin", googleLogin);

export default authRoutes;
