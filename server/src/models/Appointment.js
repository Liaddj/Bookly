import mongoose from "mongoose"

export const appointmentSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    startAt: {
        type: Date,
        required: true,
    },
    status: {
        type: String,
        enum: ['cancelled', 'scheduled'],
        default: 'scheduled'
    }
}, {
    timestamps: true
})
appointmentSchema.index(
    { startAt: 1 },
    {
        unique: true,
        partialFilterExpression: {
            status: 'scheduled'
        }
    }
);

const Appointment = mongoose.model('Appointment', appointmentSchema)

export default Appointment