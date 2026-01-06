import { Router } from "express";
import paymentController from "../controllers/payments.js";
import validation from "../middleware/validation.js";

const router = Router()

router
    .get("/payments", paymentController.getAllPayments)
    .post("/payments",validation, paymentController.PaymentCreate)
    
export default router
