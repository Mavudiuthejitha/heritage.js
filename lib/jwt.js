import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || 'devsecret';
export function signToken(payload, opts = { expiresIn: '7d' }) {
    return jwt.sign(payload, SECRET, opts);
}
export function verifyToken(token) {
    try { return jwt.verify(token, SECRET); } catch (e) { return null; }
}
