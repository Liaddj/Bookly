import app from "../app.js"
import { cancelAppointment, createAppointment, getAllAppointments, getAppointmentsByCustomer } from "../services/appointmentService.js"



export const postAppointment = async (req, res, next) => {
    try {
        const { serviceId, startAt } = req.body
        const customerId = req.user.id

        if (!serviceId || !startAt || !customerId) {
            return res.status(400).json({ message: 'Missing details' })
        }

        const date = new Date(startAt);

        if (Number.isNaN(date.getTime())) {
            return res.status(400).json({
                message: 'Invalid date'
            });
        }

        if (date.getTime() <= Date.now()) {
            return res.status(400).json({
                message: 'Cannot book an appointment in the past'
            });
        }

        const minutes = date.getUTCMinutes();
        const seconds = date.getUTCSeconds();
        const milliseconds = date.getUTCMilliseconds();

        if (
            (minutes !== 0 && minutes !== 30) ||
            seconds !== 0 ||
            milliseconds !== 0
        ) {
            return res.status(400).json({
                message: 'Invalid appointment time slot'
            });
        }
        const createdAppointment = await createAppointment(customerId, serviceId, startAt)
        if (!createdAppointment) {
            return res.status(409).json({
                message: 'Appointment time is already booked'
            })
        }

        res.status(201).json({
            message: 'Appointment created successfully',
            createdAppointment
        })

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Appointment time is already booked'
            })
        }
        next(error)
    }
}

export const getMyAppointments = async (req, res, next) => {
    try {

        const customerId = req.user.id

        const customerAppointments = await getAppointmentsByCustomer(customerId)

        if (customerAppointments.length === 0) return res.status(200).json({
            message: 'There are no appointments',
            customerAppointments: []
        })

        res.status(200).json({
            message: 'Got appointments successfully',
            customerAppointments
        })

    } catch (error) {
        next(error)
    }
}

export const cancelMyAppointment = async (req, res, next) => {

    try {
        if (!req.params) return res.status(400).json({ message: 'Missing details' })

        const customerId = req.user.id

        const appointmentId = req.params.id

        const cancelledAppointment = await cancelAppointment(appointmentId, customerId)

        if (!cancelledAppointment) return res.status(404).json({ message: 'Cant find appointment' })

        res.status(200).json({
            message: 'Appointment cancelled successfully',
            cancelledAppointment
        })
    } catch (error) {
        next(error)
    }

}

export const getAppointments = async (req, res, next) => {
    try {
        const appointments = await getAllAppointments()

        if (appointments.length === 0) {
            return res.status(200).json({
                message: 'Get all appointment successfully',
                appointments
            })
        }

        res.status(200).json({
            message: 'Get all appointment successfully',
            appointments
        })
    } catch (error) {
        next(error)
    }
}