
import { Request, Response } from "express";
import mongoose from "mongoose";
import Room from "../models/Room.js";

// اضافه کردن اتاق جدید
export const createRoom = async (req: Request, res: Response) => {
  try {
    const { name, capacity, location, equipment } = req.body;

    if (!name || !capacity || !location) {
      return res.status(400).json({
        message: "Please provide name, capacity and location"
      });
    }

    const room = await Room.create({
      name,
      capacity,
      location,
      equipment
    });

    return res.status(201).json({
      message: "Room created successfully",
      room
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create room"
    });
  }
};

// نمایش همه اتاق‌ها
export const getRooms = async (req: Request, res: Response) => {
  try {
    const rooms = await Room.find();

    return res.status(200).json({
      count: rooms.length,
      rooms
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get rooms"
    });
  }
};

// نمایش اطلاعات یک اتاق
export const getRoomById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid room ID"
      });
    }

    const room = await Room.findById(id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    return res.status(200).json({ room });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to get room"
    });
  }
};

// ویرایش اطلاعات اتاق
export const updateRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid room ID"
      });
    }

    const { name, capacity, location, equipment, isAvailable } = req.body;

    const room = await Room.findByIdAndUpdate(
      id,
      { name, capacity, location, equipment, isAvailable },
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    return res.status(200).json({
      message: "Room updated successfully",
      room
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update room"
    });
  }
};

// حذف اتاق
export const deleteRoom = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid room ID"
      });
    }

    const room = await Room.findByIdAndDelete(id);

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    return res.status(200).json({
      message: "Room deleted successfully"
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete room"
    });
  }
};
