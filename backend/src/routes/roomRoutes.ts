
import { Router } from "express";

import {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom
} from "../controllers/roomController.js";

const router = Router();

// اضافه کردن اتاق
router.post("/", createRoom);

// نمایش همه اتاق‌ها
router.get("/", getRooms);

// نمایش یک اتاق
router.get("/:id", getRoomById);

// ویرایش اتاق
router.put("/:id", updateRoom);

// حذف اتاق
router.delete("/:id", deleteRoom);

export default router;
