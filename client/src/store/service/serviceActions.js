import { store } from '../store.js'
import { serviceService } from '../../services/serviceService.js'
import { setError, setIsLoading, setServices, setSuccess } from './serviceReducer.js'


export const loadServices = async () => {
    try {
        store.dispatch(setIsLoading(true))
        store.dispatch(setError(null))

        const services = await serviceService.getServices()

        if (!Array.isArray(services)) throw new Error('Invalid server response')

        store.dispatch(setServices(services))
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
    } finally {
        store.dispatch(setIsLoading(false))
    }
}

export const createService = async (data) => {
    try {
        store.dispatch(setIsLoading(true))
        store.dispatch(setError(null))
        store.dispatch(setSuccess(null))

        await serviceService.createService(data)
        await loadServices()

        store.dispatch(setSuccess('Service created successfully'))
        return true
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
        return false
    } finally {
        store.dispatch(setIsLoading(false))
    }
}