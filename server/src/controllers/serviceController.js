import { getAllServices, createService } from "../services/serviceService.js";

export const getServices = async (req, res, next) => {
    try {
        const data = await getAllServices()
        res.json(data)

    } catch (error) {
        next(error)
    }
}

export const postService = async (req, res, next) => {
    try {
        const data = req.body;

        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            return res.status(400).json({
                message: 'Invalid request body'
            });
        } 
        const allowedFields = new Set([
            'name',
            'durationMinutes',
            'price'
        ]);

        const hasInvalidFields = Object.keys(data).some(
            field => !allowedFields.has(field)
        );

        if (hasInvalidFields) {
            return res.status(400).json({
                message: 'Request contains invalid fields'
            });
        }

        if (
            typeof data.name !== 'string' ||
            data.name.trim().length === 0 ||
            data.name.trim().length > 100
        ) {
            return res.status(400).json({
                message: 'Name must be between 1 and 100 characters'
            });
        }

        if (
            typeof data.price !== 'number' ||
            !Number.isFinite(data.price) ||
            data.price < 0
        ) {
            return res.status(400).json({
                message: 'Price must be a valid non-negative number'
            });
        }

        const createdService = await createService({
            name: data.name.trim(),
            durationMinutes: data.durationMinutes,
            price: data.price
        });

        return res.status(201).json(createdService);

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                message: 'Invalid service data'
            });
        }

        next(error);
    }
};