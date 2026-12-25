import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  trip: { type: String, trim: true, maxlength: 80 },
  rating: { type: Number, required: true, min: 1, max: 5 },
  text: { type: String, required: true, trim: true, maxlength: 500 },
}, { timestamps: true });

export default mongoose.model("Review", reviewSchema);
