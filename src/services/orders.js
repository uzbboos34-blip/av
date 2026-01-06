import pool from "../database/config.js";

class OrderService {
    constructor() {}

    async getAllOrders() {
    try {
        const orders = await pool.query(`
            SELECT
                orders.id,
                orders.start_date,
                orders.end_date,
                orders.month,
                orders.created_ad AS created_at,
                json_build_object(
                    'id', cars.id,
                    'name', cars.name,
                    'price', cars.price,
                    'year', cars.year
                ) AS car_info,
                json_build_object(
                    'id', customers.id,
                    'name', customers.name,
                    'phone', customers.phone
                ) AS customer_info
            FROM orders
            JOIN cars ON orders.car_id = cars.id
            JOIN customers ON orders.customer_id = customers.id;
        `);

        return orders.rows;
    } catch (err) {
        console.error("Error fetching orders:", err);
        throw err;
    }
}


    async orderCreate(data){
        const {car_id, customer_id,start_date, end_date, month, created_ad, amount} = data

        let carPrice = await pool.query("select * from cars where id=$1", [car_id])
        carPrice = (carPrice.rows)[0].price * 0.2

        if (carPrice > amount) {
            return{
                status: 404,
                message: "Mablag' eng kamida 20% bolishi kerak"
            }
        }

       const newOrder =  await pool.query("insert into orders(car_id, customer_id,start_date, end_date, month, created_ad) values($1, $2, $3, $4, $5, $6) RETURNING *", [car_id, customer_id,start_date, end_date, month, created_ad])
        
        const order_id = newOrder.rows[0].id
        await pool.query("insert into payments(order_id, amount) values($1, $2)", [order_id, amount])

        return {
            status: 201,
            message:"Yangi Order va Payment qo'shildi"
        }
    }

    async orderUpdate(data, body){
        const {id} = data
        

        const Id =  await pool.query("select * from orders where id=$1",[id])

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

        await pool.query(`update orders set ${str} where id=$${i}`, arr)

        
        return {
            status:201,
            message: "Ma'lumot o'zgartirildi ✅"
        }
    }


    async orderDelete(data){
        const {id} = data

        const Id =  await pool.query("select * from orders where id=$1",[id])

        if (!Id.rows.length) {
            return{
                status: 404,
                message: "Bu ID bo‘yicha ma’lumot topilmadi"
            }
        }

        await pool.query("DELETE FROM payments WHERE order_id = $1", [id]);
        await pool.query("DELETE FROM orders WHERE id = $1", [id]);

        return {
            status:201,
            message: "Ma'lumot o'chirildi"
        }
    }
}

const orderService = new OrderService()

export default orderService