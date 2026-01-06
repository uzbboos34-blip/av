import pool from "../database/config.js";

class CustomerService {
    constructor() {}

    async getAllCustomers(){
        const customers = await pool.query("select * from customers ")
        return customers.rows
    }

    async customerCreate(data){
        const {name, phone} = data

        await pool.query("insert into customers(name, phone) values($1, $2)", [name, phone])

        return {
            status: 201,
            message:"Yangi customer qo'shildi"
        }
    }

    async customerUpdate(data, body){
        const {id} = data
        

        const Id =  await pool.query("select * from customers where id=$1",[id])

        if (!Id.rows.length) {
            return{
                status: 404,
                message: "Bu ID bo‘yicha ma’lumot topilmadi"
            }
        }

        let str = ""
        let i = 1
        let arr = []

        for (const el in body) {
            arr.push(body[el])
            str += el + "=" + "$" + i + ","
            i += 1 
        }

        str = str.split("")
        str.splice(str.length-1, 1)
        str = str.join("")
        arr.push(+id)

        await pool.query(`update customers set ${str} where id=$${i}`, arr)

        
        return {
            status:201,
            message: "Ma'lumot o'zgartirildi ✅"
        }
    }


    async customerDelete(data){
        const {id} = data

        const Id =  await pool.query("select * from customers where id=$1",[id])

        if (!Id.rows.length) {
            return{
                status: 404,
                message: "Bu ID bo‘yicha ma’lumot topilmadi"
            }
        }

        await pool.query("delete from customers where id = $1", [id])
        return {
            status:201,
            message: "Ma'lumot o'chirildi"
        }
    }
}

const customerService = new CustomerService()

export default customerService