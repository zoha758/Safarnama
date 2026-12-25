import express from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";
import Review from "../models/review.model.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = express.Router();
const postLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, message: { success: false, message: "Too many reviews. Try again later." } });

router.get("/", async (req, res, next) => {
  try {
    res.json({ success: true, reviews: await Review.find().sort({ createdAt: -1 }).limit(12) });
  } catch (err) { next(err); }
});

router.post("/", postLimit, [
  body("name").isString().trim().isLength({ min: 1, max: 60 }).withMessage("Enter your name"),
  body("trip").optional().isString().trim().isLength({ max: 80 }),
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Choose a rating from 1 to 5"),
  body("text").isString().trim().isLength({ min: 10, max: 500 }).withMessage("Write 10 to 500 characters"),
], validate, async (req, res, next) => {
  try {
    const { name, trip, rating, text } = req.body;
    res.status(201).json({ success: true, review: await Review.create({ name, trip, rating, text }) });
  } catch (err) { next(err); }
});

export default router;
