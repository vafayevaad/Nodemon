import { useState, useEffect } from "react"

function App() {

  const [info, setInfo] = useState([])
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [price, setPrice] = useState("")
  const [editId, setEditId] = useState(null)

  const getData = () => {
    fetch("http://localhost:4001/get_all_products")
    .then((res) => res.json())
    .then((data) => setInfo(data))
  }
  
  useEffect(() => {
    getData() 
  }, [])

  const addProduct = (e) => {
    e.preventDefault()
    if(editId) {
      fetch("http://localhost:4001/update_products/" + editId, {
        method: "PUT",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title, desc, price })
      })
      .then((res) => res.json())
      .then((data) => { 
        alert(data.message)
        getData()
        setTitle("")
        setDesc("")
        setPrice("")
      })
    } else {
      fetch("http://localhost:4001/add_products", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ title, desc, price })
      })
      .then((res) => res.json())
      .then((data) => { 
        alert(data.message)
        getData()
        setTitle("")
        setDesc("")
        setPrice("")
      })
    }
  }

  const deleteProduct = (id) => {
    fetch("http://localhost:4001/delete_products/" + id, {
      method: "DELETE",
      headers: { "Content-type": "application/json" }
    })
    .then((res) => res.json())
    .then((data) => { 
      alert(data.message)
      getData()
    })
  }

  const editProduct = (element) => {
    setTitle(element.title || "")
    setDesc(element.desc || "")
    setPrice(element.price || "")
    setEditId(element.id)  
  }

  return (
    <div className="container">
      <h1 className="mt-3 mb-3">Add product</h1>
      <form onSubmit={addProduct}>
        <input type="text" className="form-control mb-3" placeholder="title..." value={title} onChange={(e) => setTitle(e.target.value)}/>
        <input type="text" className="form-control mb-3" placeholder="desc..." value={desc} onChange={(e) => setDesc(e.target.value)}/>
        <input type="number" className="form-control mb-3" placeholder="price..." value={price} onChange={(e) => setPrice(e.target.value)}/>
        <button type="submit" className="btn btn-primary">{editId ? "Update product" : "Add product"}</button>
      </form>
      <h1 className="mt-5">Products list</h1>
      {info.length > 0 ?
       info.map((item) => (
        <li key={item.id} className="d-flex align-items-center justify-content-between mb-3 bg-secondary-subtle">
          <div className="d-flex align-items-center gap-3">
            <h4>title: {item.title ? item.title.slice(0, 20) + "..." : undefined}</h4>
            <p>desc: {item.desc ? item.desc.slice(0, 30) + "..." : undefined}</p>
            <p>price: {item.price}</p>
          </div>
          <div>
            <button className="btn btn-primary" onClick={() => editProduct(item)}>edit</button>
            <button className="btn btn-danger" onClick={() => deleteProduct(item.id)}>delete</button>
          </div>
        </li>
      )) : <>
      <div className="card" aria-hidden="true">
  <img src="..." className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title placeholder-glow">
      <span className="placeholder col-6"></span>
    </h5>
    <p className="card-text placeholder-glow">
      <span className="placeholder col-7"></span>
      <span className="placeholder col-4"></span>
      <span className="placeholder col-4"></span>
      <span className="placeholder col-6"></span>
      <span className="placeholder col-8"></span>
    </p>
    <a className="btn btn-primary disabled placeholder col-6" aria-disabled="true"></a>
  </div>
</div>
      </> } 
    </div>
)}

  export default App