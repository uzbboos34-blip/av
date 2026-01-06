import CustomerService from "../services/customers.js";
class CustomerController {
    constructor() {}
        
    async getAllCustomers(req, res){
        const customers = await CustomerService.getAllCustomers()
            return res.status(200).json({
                status: 200,
                data:customers
            })
    }

    async customerCreate(req, res){
        const data = await CustomerService.customerCreate(req.body)
        return res.status(201).send(data)
    }
    async customerUpdate(req, res){

        const data =  await CustomerService.customerUpdate(req.params, req.body)
        
        
        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }

    async customerDelete (req, res){

        const data = await CustomerService.customerDelete(req.params)

        return res.status(data.status).json({
            status:data.status,
            message: data.message
        })
    }
}

const customerController = new CustomerController()

export default customerController
