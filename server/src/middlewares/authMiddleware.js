import jwt from 'jsonwebtoken'
import 'dotenv/config'
import User from '../models/User.js';


export const requireAuth = async (req, res, next) => {
    try {
        const token = req.cookies?.accessToken;
        if (!token) return res.status(401).json({ message: 'Authentication token missing' })

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.sub).select('role')
        if (!user) return res.status(401).json({ message: 'Authentication failed' })
        req.user = {
            id: user._id.toString(),
            role: user.role
        }
        next()
    } catch (error) {
        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'TokenExpiredError' ||
            error.name === 'CastError'
        ) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        next(error);
    }
} 