import Trip from "../models/trip.model.js";

export const requireTripMember = async (req, res, next) => {
  try {
    const tripId = req.params.tripId || req.body.tripId;
    const trip = await Trip.findById(tripId).select("members.user");
    if (!trip) return res.status(404).json({ success: false, message: "Trip not found" });
    const has = (id) => trip.members.some((m) => m.user.toString() === String(id));
    if (!has(req.user.id) || (req.body?.to && !has(req.body.to))) {
      return res.status(403).json({ success: false, message: "Not a trip member" });
    }
    next();
  } catch (err) {
    next(err);
  }
};
