import dbConnect from '../../lib/mongodb';
import Room from '../../models/Room';


export default async function handler(req, res) {
await dbConnect();
if (req.method === 'GET') {
const rooms = await Room.find({}).lean();
return res.json(rooms);
}
if (req.method === 'POST') {
// admin-only: expect admin token
// For brevity, role check omitted here; implement with getUserFromToken()
const room = await Room.create(req.body);
return res.status(201).json(room);
}
res.status(405).end();
}