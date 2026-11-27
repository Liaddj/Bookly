import Appointment from "../models/Appointment.js";


export const createAppointment = async (customerId, serviceId, startAt) => {
    const start = new Date(startAt);
    const durationMs = 30 * 60 * 1000;

    const end = new Date(start.getTime() + durationMs);
    const app = await Appointment.findOne({
        status: 'scheduled',
        startAt: {
            $gt: new Date(start.getTime() - durationMs),
            $lt: end
        }
    })

    if (app) return null

    return await Appointment.create({
        customer: customerId,
        service: serviceId,
        startAt: startAt
    })
}

export const getAppointmentsByCustomer = async (customerId) => {
    return Appointment.find({
        customer: customerId
    }).populate('service', 'name price durationMinutes')
}

export const cancelAppointment = async (appointmentId, customerId) => {

    const canceledApp = await Appointment.findOneAndUpdate({
        customer: customerId,
        _id: appointmentId,
        status: 'scheduled'
    }, {
        status: 'cancelled'
    },
        { new: true }
    )
    return canceledApp
}

export const getAllAppointments = async () => {
    return Appointment.find()
        .populate('service', 'name price durationMinutes')
        .populate('customer', 'email')
}