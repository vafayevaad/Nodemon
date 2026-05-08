const uuid = require("uuid")
const { read_file, write_file } = require("../fs/file-manager")


const getAllProducts = async (req, res) => {
  try {
    const products = read_file("products.json")

    res.status(200).json(products)
  }catch(error) {
    return res.status(500).json ({
      message: error
    })
  }
}

const getOneProducts = async (req, res) => {
  try {
    const { id } = req.params
    const products = read_file("products.json")
    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
      return res.status(404).json({
        message: "products not found"
      })
    }
    res.status(200).json(foundedProduct)
  }catch(error) {
    return res.status(500).json ({
      message: error
    })
  }
}

const addProducts = async (req, res) => {
  try {
    const { title, price, quantity } = req.body
    const products = read_file("products.json")
    products.push({
      id: uuid.v4(),
      title, 
      price,
      quantity
    })
    write_file("products.json", products)
    res.status(201).json({
      message: "Added new product"
    })
  }catch(error) {
    return res.status(500).json ({
      message: error
    })
  }
}

const updateProducts = async (req, res) => {
  try {
    const { id } = req.params
    const products = read_file("products.json")
    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
      return res.status(404).json({
        message: "products not found"
      })
    }

    products.forEach((products) => {
      if (products.id === id) {
        products.title = title ? title : products.title
        products.price = price ? price : products.price
        products.quantity = quantity ? quantity : products.quantity
      }
    })
    write_file("products.json", products)
    res.status(200).json({
      message: "Update products"
    })
  }catch(error) {
    return res.status(500).json ({
      message: error
    })
  }
}

const deleteProducts = async (req, res) => {
  try {
    const { id } = req.params
    const products = read_file("products.json")
    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
      return res.status(404).json({
        message: "products not found"
      })
    }
    
    products.forEach((products, idx) => {
      if (products.id === id) {
        products.splice(idx, 1)
      }
    })
    write_file("products.json", products)
    res.status(200).json({
      message: "Deleted products"
    })

  }catch(error) {
    return res.status(500).json ({
      message: error
    })
  }
}

module.exports = {
  getAllProducts,
  getOneProducts,
  addProducts,
  updateProducts,
  deleteProducts
}