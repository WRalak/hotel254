import dbConnect from '../../lib/mongodb';
import Booking from '../../models/Booking';
import { getUserFromToken } from './_utils/auth';


export default async function handler(req,res){
await dbConnect();
if (req.method === 'POST'){
const user = await getUserFromToken(req);
if (!user) return res.status(401).json({ message: 'Unauthorized' });
const { roomId, checkIn, checkOut } = req.body;
// compute nights
const nights = (new Date(checkOut) - new Date(checkIn)) / (1000*60*60*24);
// in real app fetch room price
const booking = await Booking.create({ room: roomId, user: user._id, checkIn, checkOut, totalPrice: 0 });
return res.status(201).json(booking);
}
if (req.method === 'GET'){
const user = await getUserFromToken(req);
if (!user) return res.status(401).json({ message: 'Unauthorized' });
if (user.role === 'admin'){
const all = await Booking.find({}).populate('room user');
return res.json(all);
}
const mine = await Booking.find({ user: user._id }).populate('room');
return res.json(mine);
}
}