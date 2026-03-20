import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxLength: 1000,
  },
  host:{
    type: String,
    required: true,
    trim: true,
  },
  communityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "community",
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  venue: {
    type: String,
    required: true,
    trim: true,
  },
  capacity:{
    type: Number,
  },
  time: {
    type: Date,
    required: true,
  },
});

const Event = mongoose.model("event", eventSchema);
export default Event;
