import joi from "joi";

class Validation {
    constructor() {}

    carSchemaPost = joi.object({    
        name: joi.string().alphanum().required(),
        price: joi.number().required(),
        year: joi.number().min(2020).max(2025)
    });

    carSchemaPut = joi.object({    
        name: joi.string().alphanum().required(),
        price: joi.number().required(),
        year: joi.number().min(2020).max(2025)
    });

    paramsSchema = joi.object({
        id:joi.number().required()  
    })

    customerSchemaPost = joi.object({    
        name: joi.string().alphanum().required(),
        phone: joi.string().pattern(/^(\+998|998)?\d{9}$/).required()

    });

    customerSchemaPut = joi.object({    
        name: joi.string().alphanum().required(),
        phone: joi.string().pattern(/^(\+998|998)?\d{9}$/)
    });
    
    orderSchemaPost = joi.object({
        car_id: joi.number().required(),
        customer_id: joi.number().required(),
        start_date: joi.string().required(),
        end_date: joi.string().required(),
        month: joi.number().valid(1,3,6).required(),
        amount:joi.number().required()
    });


    orderSchemaPut = joi.object({    
        car_id: joi.number().required(),
        customer_id: joi.number().required(),
        start_date: joi.string().required(),
        end_date: joi.string().required(),
        month: joi.number().valid(1,3,6).required()
    });

    paymentSchemaPost = joi.object({    
        order_id: joi.number().required(),
        amount:joi.number().required()
    });

}

const validation = new Validation()
export default validation