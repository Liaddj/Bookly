import { httpService } from "./httpService.js"

export const authService = {
    async login(credentials) {
       return httpService.post('/auth/login',credentials)
    },
    async register(credentials) {
        return httpService.post('/auth/register', credentials)
    },
    async logout() {
        return httpService.post('/auth/logout')
    },
    async getMe() {
        return httpService.get('/auth/me')
    }
}

