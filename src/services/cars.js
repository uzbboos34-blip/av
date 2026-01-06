import pool from "../database/config.js";

class CarService {
    constructor() {}

    async getAllCars(){
        const cars = await pool.query("select * from cars")
        return cars.rows
    }

    async carCreate(data){
        const {name, price, year} = data

        await pool.query("insert into cars(name, price, year) values($1, $2, $3)", [name, price, year])

        return {
            status: 201,
            message:"Yangi car qo'shildi"
        }
    }

    async carUpdate(data, body){
        const {id} = data
        

        const Id =  await pool.query("select * from cars where id=$1",[id])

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

        await pool.query(`update cars set ${str} where id=$${i}`, arr)

        
        return {
            status:201,
            message: "Ma'lumot o'zgartirildi ✅"
        }
    }


    async carDelete(data){
        const {id} = data

        const Id =  await pool.query("select * from cars where id=$1",[id])

        if (!Id.rows.length) {
            return{
                status: 404,
                message: "Bu ID bo‘yicha ma’lumot topilmadi"
            }
        }

        await pool.query("delete from cars where id = $1", [id])
        return {
            status:201,
            message: "Ma'lumot o'chirildi"
        }
    }
}

const carService = new CarService()

export default carService