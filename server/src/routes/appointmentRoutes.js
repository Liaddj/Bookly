import { Router } from "express"
import { requireAuth } from '../middlewares/authMiddleware.js'
import { cancelMyAppointment, getAppointments, getMyAppointments, postAppointment } from "../controllers/appointmentController.js"
import { requireRole } from "../middlewares/requireRole.js"


const router = Router()

router.post('/', requireAuth, postAppointment)
router.get('/my', requireAuth, getMyAppointments)
router.patch('/:id/cancel', requireAuth, cancelMyAppointment)
router.get('/',requireAuth,requireRole('admin'),getAppointments)


export default router