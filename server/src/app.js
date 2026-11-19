import express from 'express';
import requestLogger from './middlewares/requestLogger.js';
import router from './routes/serviceRoutes.js'
const app = express()

app.use(requestLogger)
app.use('/api/services', router)

app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok'
    })
})



export default app