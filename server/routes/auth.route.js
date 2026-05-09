import express from "express";
import { getProfile, login, register } from "../controller/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/get-profile", getProfile);

export default router;
