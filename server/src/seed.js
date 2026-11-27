import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Service from './Models/Service.js';
import 'dotenv/config';

const seedService = async () => {
    try {
        await connectDB()

        await Service.create({
            name: 'Haircut',
            durationMinutes: 30,
            price: 50,
        })

        console.log('Service created successfully')
    } catch (error) {
        console.error(error)
        process.exitCode = 1
    } finally {
        await mongoose.disconnect()
    }
}

seedService()