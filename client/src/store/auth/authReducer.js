import { createSlice } from '@reduxjs/toolkit'



const initialState = {
    user: null,
    isLoading: false,
    error: null,
    success: null,
    isAuthReady: false
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action) {
            state.user = action.payload
        },
        clearUser(state) {
            state.user = null
        },
        setLoading(state, action) {
            state.isLoading = action.payload
        },
        setError(state, action) {
            state.error = action.payload
        },
        setSuccess(state, action) {
            state.success = action.payload
        },
        setIsAuthReady(state, action) {
            state.isAuthReady = action.payload
        }
    }
})

export const { setUser, clearUser, setLoading, setError, setSuccess, setIsAuthReady }
    = authSlice.actions

export default authSlice.reducer




