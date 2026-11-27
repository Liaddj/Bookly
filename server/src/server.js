import app from './app.js'
import {connectDB} from './config/db.js'
import 'dotenv/config';

const startServer = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await connectDB()
        console.log('MongoDB connected successfully');
        app.listen(process.env.PORT, () => console.log('port:', process.env.PORT))
    } catch (error) {
       console.error(error)
       process.exit(1)
    }
}

startServer()