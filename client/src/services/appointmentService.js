import { httpService } from "./httpService.js";

export const appointmentService = {
    async createAppointment(data) {
        return httpService.post('/appointments', data)
    },
    async getMyAppointments() {
        return httpService.get('/appointments/my')
    },
    async cancelAppointment(id) {
        return httpService.patch(`/appointments/${id}/cancel`)
    },
    async getAllAppointments() {
        return httpService.get('/appointments')
    }
}