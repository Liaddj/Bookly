


const errorHandler = (err, req, res, next) => {
    console.error('err ', err);

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON format'
        });
    }

    if (err.type === 'entity.too.large') {
        return res.status(413).json({
            message: 'Request body too large'
        })
    }

    return res.status(500).json({ message: 'Internal Server Error' })
}

export default errorHandler