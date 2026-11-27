import axios from 'axios'

const BASE_URL = 'http://localhost:3001/api'

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
})

export const httpService = {
    async get(endpoint) {
        const res = await axiosInstance.get(endpoint)
        return res.data
    },

    async post(endpoint, data) {
         const res = await axiosInstance.post(endpoint,data)
        return res.data
    },

    async put(endpoint, data) {
         const res = await axiosInstance.put(endpoint,data)
        return res.data
    },

    async patch(endpoint, data) {
         const res = await axiosInstance.patch(endpoint,data)
        return res.data
    },

    async delete(endpoint) {
         const res = await axiosInstance.delete(endpoint)
        return res.data
    }
}