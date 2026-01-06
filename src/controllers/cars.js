import carService from "../services/cars.js";
class CarController {
    constructor() {}
        
    async getAllCars(req, res){
        const cars = await carService.getAllCars()
            return res.status(200).json({
                status: 200,
                data:cars
            })
    }

    async carCreate(req, res){
        const data = await carService.carCreate(req.body)
        return res.status(201).send(data)
    }

    async carUpdate(req, res){

        const data =  await carService.carUpdate(req.params, req.body)
        
        
        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }

    async carDelete (req, res){

        const data = await carService.carDelete(req.params)

        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }
}

const carController = new CarController()

export default carController
