import mongoose from 'mongoose';


const RoomSchema = new mongoose.Schema({
name: { type: String, required: true },
slug: { type: String, required: true, unique: true },
description: String,
pricePerNight: { type: Number, required: true },
capacity: Number,
images: [String],
amenities: [String],
createdAt: { type: Date, default: Date.now }
});


export default mongoose.models.Room || mongoose.model('Room', RoomSchema);