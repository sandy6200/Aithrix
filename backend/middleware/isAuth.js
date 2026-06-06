import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const isAuth = async (req, res, next) => {
  console.log("isAuth called");

  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies.token;

    if (!token) {
      console.log("Token not found");

      return res.status(401).json({
        success: false,
        message: "No token found",
      });
    }

    console.log("Token:", token);

    const verify = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded Token:", verify);

    req.user = await User.findById(verify.userId).select("-password");

    console.log("User:", req.user);

    if (!req.user) {
      console.log("User not found in database");

      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("Authentication successful");

    next();
  } catch (error) {
    console.log("========== AUTH ERROR ==========");
    console.log(error);
    console.log("Error Message:", error.message);
    console.log("================================");

    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};