import { Router } from "express";
import customerController from "../controllers/customers.js";
import validation from "../middleware/validation.js";

const router = Router()

router
    .get("/customers", customerController.getAllCustomers)
    .post("/customers",validation, customerController.customerCreate)
    .put("/customers/:id", validation, customerController.customerUpdate)
    .delete("/customers/:id", validation, customerController.customerDelete)

export default router
