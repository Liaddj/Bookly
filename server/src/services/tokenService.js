import jwt from 'jsonwebtoken'
import 'dotenv/config'

export const generateToken = (user) => {
    const payload = {
        sub: user.id,
        role: user.role,
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        })

    return token
}