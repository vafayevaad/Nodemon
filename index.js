const express = require("express")
const cors = require("cors")
const productRouter = require("./router/product.routes")
const authRouter = require("./router/auth.routes")

require("dotenv").config()
const app = express()
const PORT = process.env.PORT || 3000
app.use(cors()) // barcha frontendga API dan foydalanishga ruxsat
app.use(express.json()) //malumot jsondan almashish

// router
app.use(productRouter)
app.use(authRouter)

app.listen(PORT, () => {
  console.log(PORT)
})