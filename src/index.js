// Create an expres server
// Create a .env file
// Connect to monogodb
// Create mongoose models
// Create routes for CRUD operations

import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import "dotenv/config"
import appRouter from "./routes/appRoute.js"

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 8000
const DB_URI = process.env.DB_URI

app.use("/", appRouter) //Routing for apis

mongoose
  .connect(DB_URI, {})
  .then(() => console.log("DB successfully connected"))
  .catch((e) => console.log("Database connection error : ", e))

app.listen(PORT, () => {
  console.log("App successfully running in PORT: ", PORT)
})
