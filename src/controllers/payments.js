import PaymentService from "../services/payments.js";
class PaymentController {
    constructor() {}
        
    async getAllPayments(req, res){
        const payments = await PaymentService.getAllPayments()
            return res.status(200).json({
                status: 200,
                data:payments
            })
    }

    async PaymentCreate(req, res){
        const data = await PaymentService.PaymentCreate(req.body)
        return res.status(201).send(data)
    }

}    

const paymentController = new PaymentController()

export default paymentController
