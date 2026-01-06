import validation from "../utils/validations.js";

export default async (req, res, next) => {

    if (req.method == "POST" && req.url == "/cars") {
        const {error} = await validation.carSchemaPost.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        }
    }else if (req.method == "PUT" && req.url.startsWith("/cars/")) {

        const p = await validation.paramsSchema.validate(req.params)
        if (p.error) {
            return res.status(400).json({
                status: 400,
                message: p.error.details[0].message
            })
        };

        const b = await validation.carSchemaPut.validate(req.body)
        if (b.error) {
            return res.status(400).json({
                status: 400,
                message: b.error.details[0].message
            })
        };

    }else if (req.method == "DELETE" && req.url.startsWith("/cars/")) {
        const {error} = await validation.paramsSchema.validate(req.params)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        };
    } else if (req.method == "POST" && req.url == "/customers") {
        const {error} = await validation.customerSchemaPost.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        }
    }else if (req.method == "PUT" && req.url.startsWith("/customers/")) {

        const p = await validation.paramsSchema.validate(req.params)
        if (p.error) {
            return res.status(400).json({
                status: 400,
                message: p.error.details[0].message
            })
        };

        const b = await validation.customerSchemaPut.validate(req.body)
        if (b.error) {
            return res.status(400).json({
                status: 400,
                message: b.error.details[0].message
            })
        };

    }else if (req.method == "DELETE" && req.url.startsWith("/customers/")) {
        const {error} = await validation.paramsSchema.validate(req.params)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        };
    } else if (req.method == "POST" && req.url == "/orders") {
        const {error} = await validation.orderSchemaPost.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        }
    }else if (req.method == "PUT" && req.url.startsWith("/orders/")) {

        const p = await validation.paramsSchema.validate(req.params)
        if (p.error) {
            return res.status(400).json({
                status: 400,
                message: p.error.details[0].message
            })
        };

        const b = await validation.orderSchemaPut.validate(req.body)
        if (b.error) {
            return res.status(400).json({
                status: 400,
                message: b.error.details[0].message
            })
        };

    }else if (req.method == "DELETE" && req.url.startsWith("/orders/")) {
        const {error} = await validation.paramsSchema.validate(req.params)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        };
    }else if (req.method == "POST" && req.url == "/payments") {
        const {error} = await validation.paymentSchemaPost.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.details[0].message
            })
        }
    }       
    next();
}