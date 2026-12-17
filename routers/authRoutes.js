import express from "express";
import {
    login,
    logout,
    getProfile,
    register
} from "../controllers/authControllers.js";

import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();
// Register
router.post("/register", register);
// Login
router.post("/login", login);
// Logout
router.post("/logout", logout);
// Get Profile
router.get("/me", authMiddleware, getProfile);
export default router;