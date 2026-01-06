import OrderService from "../services/orders.js";
class OrderController {
    constructor() {}
        
    async getAllOrders(req, res){
        const orders = await OrderService.getAllOrders()
            return res.status(200).json({
                status: 200,
                data:orders
            })
    }

    async orderCreate(req, res){
        const data = await OrderService.orderCreate(req.body)
        return res.status(201).send(data)
    }
    async orderUpdate(req, res){

        const data =  await OrderService.orderUpdate(req.params, req.body)
        
        
        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }

    async orderDelete (req, res){

        const data = await OrderService.orderDelete(req.params)

        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }
}

const orderController = new OrderController()

export default orderController
