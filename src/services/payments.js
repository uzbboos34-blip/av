import pool from "../database/config.js";

class PaymentService {
    constructor() {}

    async getAllPayments(){
        const payments = await pool.query("select * from payments")
        return payments.rows
    }

    async PaymentCreate(data){
        const {order_id, amount} = data

        await pool.query("insert into payments(order_id, amount) values($1, $2)", [order_id, amount])

        return {
            status: 201,
            message:"Yangi payment qo'shildi"
        }
    }
}    
const paymentService = new PaymentService()

export default paymentService
