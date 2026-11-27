import bcrypt from 'bcrypt'

export const hashPassword = async (password) => {
    const hashedPass = await bcrypt.hash(password,12)
    return hashedPass
}

export const comparePassword = async (password,hashedPassword) => {
    return await bcrypt.compare(password,hashedPassword)   
}