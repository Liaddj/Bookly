import express from 'express';
import requestLogger from './middlewares/requestLogger.js';
import router from './routes/serviceRoutes.js'
import authRoutes from './routes/authRoutes.js'
import appointmentRoutes from './routes/appointmentRoutes.js'
import errorHandler from './middlewares/errorHandler.js';
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express()


app.use(requestLogger);

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true
}))

app.use(requestLogger)


app.use(express.json({ limit: '10kb' }))


app.use(cookieParser())

app.use('/api/services', router)
app.use('/api/auth', authRoutes)
app.use('/api/appointments', appointmentRoutes)


app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok'
    })
})


app.use((req, res) => {
    res.status(404).json({
        message: '404 Not Found'
    })
})
app.use(errorHandler)

export default app