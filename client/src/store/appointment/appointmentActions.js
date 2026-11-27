import { appointmentService } from "../../services/appointmentService.js";
import { store } from "../store.js";
import { setAppointments, setError, setIsLoading, setSuccess } from "./appointmentReducer";


export const createAppointment = async (data) => {
    try {
        store.dispatch(setError(null))
        store.dispatch(setIsLoading(true))
        store.dispatch(setSuccess(null))

        await appointmentService.createAppointment(data)

        store.dispatch(setSuccess('Appointment booked successfully'))
        return true
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
        return false
    } finally {
        store.dispatch(setIsLoading(false))
    }
}

export const loadMyAppointments = async () => {
    try {
        store.dispatch(setError(null))
        store.dispatch(setIsLoading(true))

        const { customerAppointments } = await appointmentService.getMyAppointments()
        if (!Array.isArray(customerAppointments)) throw new Error('Invalid server response')
        const apps = customerAppointments.filter(app => app.status === 'scheduled')

        store.dispatch(setAppointments(apps))

    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
    } finally {
        store.dispatch(setIsLoading(false))
    }
}

export const cancelAppointment = async (id) => {
    try {
        store.dispatch(setError(null))
        store.dispatch(setIsLoading(true))
        store.dispatch(setSuccess(null))

        await appointmentService.cancelAppointment(id)

        await loadMyAppointments()

        store.dispatch(setSuccess('Appointment cancelled successfully'))
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
    } finally {
        store.dispatch(setIsLoading(false))
    }
}

export const loadAllAppointments = async () => {
    try {
        store.dispatch(setError(null))
        store.dispatch(setIsLoading(true))

        const { appointments } = await appointmentService.getAllAppointments()
        if (!Array.isArray(appointments)) throw new Error('Invalid server response')

        store.dispatch(setAppointments(appointments))

    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
    } finally {
        store.dispatch(setIsLoading(false))
    }
}