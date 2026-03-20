import express from "express";
import createEvent from "../controllers/eventController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import { isHostMiddleware } from "../middlewares/isHostMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, isHostMiddleware, createEvent);
router.get("/:id", (req, res) => {});
router.post("/rsvp", (req, res) => {});
router.post("/cancel-rsvp", (req, res) => {});

export default router;
