import app from "./app"

const bootstrap = async () => {
    try {
        app.listen(5000, () => {
            console.log("Server is running on port 5000")
        })
    } catch (error) {
        console.error("Error starting the server:", error)
        process.exit(1)
    }
}

bootstrap();