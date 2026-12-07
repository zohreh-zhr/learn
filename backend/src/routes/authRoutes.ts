
import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);

// مسیر محافظت‌شده
router.get("/profile", protect, (req, res) => {
  return res.status(200).json({
    message: "You accessed a protected route successfully",
    user: req.user
  });
});

export default router;
