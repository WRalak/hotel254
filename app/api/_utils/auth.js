import jwt from 'jsonwebtoken';
import dbConnect from '../../../lib/mongodb';
import User from '../../../models/User';


export async function getUserFromToken(req) {
const auth = req.headers.authorization;
if (!auth) return null;
const token = auth.split(' ')[1];
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
await dbConnect();
const user = await User.findById(decoded.id).select('-passwordHash');
return user;
} catch (err) { return null; }
}


export function requireRole(user, role) {
return user && user.role === role;
}