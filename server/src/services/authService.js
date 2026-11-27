import User from '../models/User.js'
import { hashPassword, comparePassword } from './passwordService.js'

export const registerUser = async (email, password) => {
    const hashedPass = await hashPassword(password)
    const createdUser = await User.create({
        email: email,
        passwordHash: hashedPass
    })

    return {
        id: createdUser._id,
        email: createdUser.email,
        role: createdUser.role,
        createdAt: createdUser.createdAt,
    }
}

export const loginUser = async (email, password) => {
    const user = await User.findOne({
        email: email
    }).select('+passwordHash')

    if (!user) return null

    const isCompare = await comparePassword(password, user.passwordHash)

    if (!isCompare) return null

    return {
        id: user._id,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
    }
}

export const getUserById = async (userId) => {

    const user = await User.findById(userId).select('email role')
    if (!user) return null
    return {
        id: user._id,
        email: user.email,
        role: user.role
    }

}