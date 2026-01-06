import { Router } from "express";
import carController from "../controllers/cars.js";
import validation from "../middleware/validation.js";

const router = Router()

router
    .get("/cars", carController.getAllCars)
    .post("/cars",validation, carController.carCreate)
    .put("/cars/:id", validation, carController.carUpdate)
    .delete("/cars/:id", validation, carController.carDelete)

export default router