const { Router } = require("express")
const { checkAdmin } = require("../middleware/check-admin")
const { getAllProducts, getOneProducts, addProducts, deleteProducts, updateProducts } = require("../controller/products")

const productRouter = Router()

productRouter.get("/get_all_products", getAllProducts)
productRouter.get("/get_one_products", getOneProducts)
productRouter.post("/add_products", addProducts)
productRouter.put("/update_products/:id", updateProducts)
productRouter.delete("/delete_products/:id", deleteProducts)

module.exports = productRouter

