import mongoose from "mongoose";
import Community from "../models/Community.js";
import Event from "../models/Event.js";
import User from "../models/User.js";

const checkInputErrors = ({
  name,
  description,
  communityId,
  city,
  venue,
  time,
}) => {
  const inputErrors = [];
  if (!name) inputErrors.push("name is empty");
  if (!description) inputErrors.push("description is empty");
  if (description?.length > 1000)
    inputErrors.push("description length cannot be more than 1000");
  if (!communityId) inputErrors.push("communityId is empty");
  if (!city) inputErrors.push("city is empty");
  if (!venue) inputErrors.push("venue is empty");
  
  if (!time) {
    inputErrors.push("time is empty");
  } else {
    const eventTime = new Date(time);
    if (isNaN(eventTime.getTime()) || eventTime <= new Date()) {
      inputErrors.push("time must be in the future");
    }
  }

  //not including capacity here, as it's optional

  return inputErrors;
};

const createEvent = async ({
  name,
  description,
  communityId,
  city,
  venue,
  time,
  capacity,
  hostId,
}) => {
  const inputErrors = checkInputErrors({
    name,
    description,
    communityId,
    city,
    venue,
    time,
  });

  if (inputErrors.length) throw new Error(inputErrors.join(", "));

  // checking if communityId is valid or not?
  const community = await Community.findById(communityId);

  if (!community) throw new Error("community id is invalid");

  //checking if this community as host as hostId

  if (community.host.toString() != hostId.toString())
    throw new Error(
      `current user is not a host of ${community.name} community`,
    );

  const event = new Event({ name, description, communityId, city, venue, host: hostId.toString() });
  if (capacity) event.capacity = capacity;
  event.time = new Date(time);

  await event.save();
};

const getAllEvents = async ({ keyword, city }) => {
  const query = { time: { $gt: new Date() } };

  if (keyword) {
    query.$or = [
      { name: { $regex: keyword, $options: "i" } },
      { description: { $regex: keyword, $options: "i" } },
    ];
  }

  if (city) {
    query.city = { $regex: city, $options: "i" };
  }

  const events = await Event.find(query).populate("communityId", "name");
  return events;
};

const getEventById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("invalid event id");
  }

  const event = await Event.findById(id).populate("communityId");
  if (!event) {
    throw new Error("event not found");
  }

  const rsvpCount = await User.countDocuments({ rsvpedEvents: id });

  return { ...event.toObject(), rsvpCount };
};

export default {
  createEvent,
  getAllEvents,
  getEventById,
};
