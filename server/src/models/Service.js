import mongoose from 'mongoose';



const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    durationMinutes: {
        type: Number,
        required: true,
        enum: [30],
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    }

})

const Service = mongoose.model('Service', serviceSchema)

export default Service