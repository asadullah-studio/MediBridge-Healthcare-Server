import app from "./app"
import { envConfig } from "./config/envConfig"

const bootstrap = async () => {
    try {
        app.listen(envConfig.PORT, () => {
            console.log(`Server is running on port ${envConfig.PORT}`)
        })
    } catch (error) {
        console.error("Error starting the server:", error)
        process.exit(1)
    }
}

bootstrap();