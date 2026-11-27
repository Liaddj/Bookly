import { getUserById, loginUser, registerUser } from '../services/authService.js'
import { generateToken } from '../services/tokenService.js'


const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 3600000,
    path: '/'
}


export const register = async (req, res, next) => {
    try {
        if (!req.body) {
            return res.status(400).json({
                message: 'Invalid request body'
            })
        }

        const { email, password } = req.body

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }

        const user = await registerUser(email, password)

        const token = generateToken(user)
        res.cookie('accessToken', token, cookieOptions)
        res.status(201).json({
            message: 'User add successfully',
            user
        })
    } catch (error) {
        next(error)
    }
}

export const login = async (req, res, next) => {

    try {
        if (!req.body) {
            return res.status(400).json({
                message: 'Invalid request body'
            })
        }

        const { email, password } = req.body

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                message: "Invalid credentials"
            })
        }

        const user = await loginUser(email, password)

        if (!user) return res.status(401).json({ message: 'Email or password are not correct' })

        const token = generateToken(user)
        res.cookie('accessToken', token, cookieOptions)

        return res.status(200).json({
            message: ' User login successfully',
            user,
        })
    } catch (error) {
        next(error)
    }
}

export const logout = (req, res, next) => {
    try {
        res.clearCookie('accessToken', {
            path: '/',
            sameSite: 'lax',
            secure: process.env.NODE_ENV === 'production'
        })

        return res.status(200).json({
            message: 'Logged out successfully'
        })

    } catch (error) {
        next(error)
    }
}

export const getMe = async (req,res,next) => {
    try {
        const userId = req.user.id 

        const user = await getUserById(userId)

        if(!user) return res.status(401).json({
            message: 'User not found'
        })

        res.status(200).json({
            message: 'User found',
            user
        })
        
    } catch (error) {
        next(error)
    }
}