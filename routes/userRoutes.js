import express from "express";
import {
  getAllUsers,
  getbyName,
  getUserById,
  getbyEmail,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.get("/users/:name", getbyName);
router.get("/users/:email", getbyEmail);

export default router;