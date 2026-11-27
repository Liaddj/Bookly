import { httpService } from './httpService.js'

export const serviceService = {
    async getServices() {
        return httpService.get('/services')
    },
    async createService(data) {
        return httpService.post('/services',data)
    }
}