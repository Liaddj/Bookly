import mongoose from "mongoose"
import Service from "../Models/Service.js"

export const getAllServices = async () => {
        const data = await Service.find()
        return data
}

export const createService = async (serviceData) => {
    const createdService = await Service.create({
        name: serviceData.name,
        durationMinutes: serviceData.durationMinutes,
        price: serviceData.price,
    })

    return createdService
}