import { Router } from "express";
import orderController from "../controllers/orders.js";
import validation from "../middleware/validation.js";

const router = Router()

router
    .get("/orders", orderController.getAllOrders)
    .post("/orders",validation, orderController.orderCreate)
    .put("/orders/:id", validation, orderController.orderUpdate)
    .delete("/orders/:id", validation, orderController.orderDelete)

export default router
