import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    appointments: [],
    isLoading: false,
    error: null,
    success: null
}

const appoinmetnsSlice = createSlice({
    name: 'appointment',
    initialState,
    reducers: {
        setAppointments(state, action) {
            state.appointments = action.payload
        },
        setIsLoading(state, action) {
            state.isLoading = action.payload
        },
        setError(state, action) {
            state.error = action.payload
        },
        setSuccess(state, action) {
            state.success = action.payload
        },
        resetAppointments(){
            return initialState
        }
    }
})

export const { setAppointments, setIsLoading, setError, setSuccess,resetAppointments }
    = appoinmetnsSlice.actions

export default appoinmetnsSlice.reducer