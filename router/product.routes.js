const { Router } = require("express")
const { getAllProducts, getOneProducts, addProducts, deleteProducts } = require("../controller/products")

const productRouter = Router()

productRouter.get("/get_all_products", getAllProducts)
productRouter.get("/get_one_products", getOneProducts)
productRouter.post("/add_products", checkAdmin, addProducts)
productRouter.put("/update_products", checkAdmin, getAllProducts)
productRouter.delete("/delete_products", checkAdmin, deleteProducts)

module.exports = productRouter