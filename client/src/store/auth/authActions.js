import { store } from '../store.js'
import { authService } from '../../services/authService.js'
import { resetAppointments } from '../appointment/appointmentReducer.js'
import {
    setUser,
    clearUser,
    setLoading,
    setError,
    setSuccess,
    setIsAuthReady
} from './authReducer.js'


export const login = async (credentials) => {
    try {
        store.dispatch(setLoading(true))
        store.dispatch(setError(null))
        store.dispatch(setSuccess(null))

        const { user } = await authService.login(credentials)
        if (!user) throw new Error('Invalid server response')

        store.dispatch(setUser(user))
        store.dispatch(setSuccess('Login successful'))
        return user
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
        return null
    } finally {
        store.dispatch(setLoading(false))
    }
}

export const logout = async () => {

    try {
        store.dispatch(setLoading(true))
        store.dispatch(setError(null))
        store.dispatch(setSuccess(null))

        await authService.logout()

        store.dispatch(clearUser())
        store.dispatch(setSuccess('Logout successful'))

        store.dispatch(resetAppointments())
        return true
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
        return false
    } finally {
        store.dispatch(setLoading(false))
    }
}

export const register = async (credentials) => {
    try {
        store.dispatch(setLoading(true))
        store.dispatch(setError(null))
        store.dispatch(setSuccess(null))


        const { user } = await authService.register(credentials)
        if (!user) throw new Error('Invalid server response')

        store.dispatch(setUser(user))
        store.dispatch(setSuccess('Register successful'))
        return user
    } catch (error) {
        const message = error.response?.data?.message || error.message
        store.dispatch(setError(message))
        return null
    } finally {
        store.dispatch(setLoading(false))
    }
}

export const loadUser = async () => {
    try {
        const { user } = await authService.getMe()


        if (!user) throw new Error('Invalid server response')

        store.dispatch(setUser(user))
    } catch (error) {
        store.dispatch(clearUser())
        if (error.response?.status !== 401) {
        console.error(error)
    }
    } finally {
        store.dispatch(setIsAuthReady(true))
    }
}

export const clearAuthMessages = () => {
    store.dispatch(setError(null))
    store.dispatch(setSuccess(null))
}