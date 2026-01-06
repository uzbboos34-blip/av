import express from "express";
import { config } from "dotenv";
import {carRouter, customerRouter, orderRouter,  paymentRouter} from "./routers/index.js";
config()

const app = express()
app.use(express.json())

app.use(carRouter)                
app.use(customerRouter)               
app.use(orderRouter)               
app.use(paymentRouter)               


app.listen(process.env.PORT, () => console.log("Server is running..."))