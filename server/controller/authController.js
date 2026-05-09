import UserModel from "../models/userModel.js";
import {
  getUserFromToken,
  loginUser,
  registerUser,
} from "../services/registerUser.js";

export const register = async (req, res) => {
  const { name, email, mobile, password } = req.body;
  const user = new UserModel({ name, email, mobile, password });
  try {
    const resp = await registerUser(user);
    if (resp.success) {
      return res.status(200).json(resp);
    } else {
      return res.status(400).json(resp);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const resp = await loginUser(email, password);
    if (resp.success) {
      return res.status(200).json(resp);
    } else {
      return res.status(400).json(resp);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const getProfile = async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "No token provided" });
  }
  try {
    const resp = await getUserFromToken(token);
    if (resp.success) {
      return res.status(200).json(resp);
    } else {
      return res.status(400).json(resp);
    }
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};
