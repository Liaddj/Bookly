import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    services: [],
    isLoading: false,
    error: null,
    success: null
}

const serviceSlice = createSlice({
    name: 'service',
    initialState,
    reducers: {
        setServices(state, action) {
            state.services = action.payload
        },
        setIsLoading(state, action) {
            state.isLoading = action.payload
        },
        setError(state, action) {
            state.error = action.payload
        },
        setSuccess(state,action) {
            state.success = action.payload
        }
    }
})

export const {setServices,setIsLoading,setError,setSuccess}
 = serviceSlice.actions

 export default serviceSlice.reducer