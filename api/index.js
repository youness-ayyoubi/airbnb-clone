import dotenv from "dotenv"
dotenv.config()


import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "@prisma/client"
import pkg from "pg"
import cookieParser from "cookie-parser"
import express from "express"
import authRoute from "./routes/auth.js"
import listingRoute from "./routes/listing.js"
import cors from "cors"




const { Pool } = pkg
if (!process.env.DATABASE_URL) {
  throw new Error(".env not loaded or DATABASE_URL missing")
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})
const adapter = new PrismaPg(pool)
export const prisma = new PrismaClient({
  adapter
})


const allowedOrigins = [
  'http://localhost:4200',
  'https://example.com'
]
const app = express()
app.use(cookieParser())

app.use(cors({
  origin: (requestOrigin, callback) => {
    if (allowedOrigins.includes(requestOrigin)) {
      callback(null, requestOrigin);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}))

app.use(express.json());


app.use(express.json())


app.use("/api/auth", authRoute)
app.use("/api/listings", listingRoute)



app.listen(3000, () => {
  console.log("Server is running ?")
}) 
