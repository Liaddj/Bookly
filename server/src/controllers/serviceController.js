import { getAllServices } from "../services/serviceService.js";

export const getServices = (req,res) => {
    const data = getAllServices()
    res.json(data)
}