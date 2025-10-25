import express, { response } from 'express'
import fs from 'node:fs'
import cors from 'cors'
import { request } from 'node:http'

const server = express()
    server.use(cors())
    server.use(express.json())
    // helper/ util 

    const products = JSON.parse(fs.readFileSync('./products.json'))
    const writeDB = (data) => fs.writeFileSync("./products.json", JSON.stringify(data))


server.get("/", (request, response) => {
 response.json({status: "ok"})
})

// AGREGAR PRODUCTO 
server.post("/products", (request, response) => {
    const body = request.body
    
    
    const {nombre, precio, stock, descripcion, categoria} = body

    if(!nombre || !precio || !stock || !descripcion || !categoria){
        return response.status(400).json({status:"Data invalida"})
    }
    const newProduct = {id: crypto.randomUUID(), ...body}
    products.push(newProduct)
    response.json({ data: "Esretas desadasd"})
    writeDB(products)
    })

// OBTENER UN PRODUCTO
server.get("/products",(request, response) => {
    
response.json(products)})

// EDITAR PRODUCTO

server.patch("/products/:id", (request, response) => {
    const body = request.body
    const id = request.params.id
    
    const index = products.findIndex(product => product.id === id)

    if(index === -1) {
        return response.status(404).json({status: "No se encuentra el producto"})
    }
    products [index] = {...products[index], ...body}
    writeDB(products)

    response.json(products[index])
})


// BORRAR PRODUCTO
  server.delete("/products/:id", (request, response) => {
     
  })
server.listen(1111, () => {
    console.log("Server UP en http://localhost:1111")
})