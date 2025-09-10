import mongoose from 'mongoose';


const BookingSchema = new mongoose.Schema({
room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
checkIn: { type: Date, required: true },
checkOut: { type: Date, required: true },
totalPrice: Number,
status: { type: String, enum: ['pending','confirmed','cancelled'], default: 'pending' },
createdAt: { type: Date, default: Date.now }
});


export default mongoose.models.Booking || mongoose.model('Booking', BookingSchema);