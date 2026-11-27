import { Router } from "express";
import  {getServices, postService}  from "../controllers/serviceController.js";
import { requireRole } from "../middlewares/requireRole.js";
import { requireAuth } from '../middlewares/authMiddleware.js';


const router = Router()

router.get('/', getServices)


router.post('/',requireAuth,requireRole('admin'),postService)

export default router