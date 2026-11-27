import { configureStore } from "@reduxjs/toolkit";
import authReducer from './auth/authReducer.js'
import serviceReducer from './service/serviceReducer.js'
import appointmentReducer from "./appointment/appointmentReducer.js";

export const store = configureStore({
    reducer: {
        authModule: authReducer,
        serviceModule: serviceReducer,
        appointmentModule: appointmentReducer
    }
})
