import express from 'express'

const app = express()
app.use(express.json())

let products =
    [
        {
            id: 1,
            nombre: "Lavadero de carro",
            precio: 5000
        },
        {
            id: 2,
            nombre: "Call of duty",
            precio: 15000
        },
        {
            id: 3,
            nombre: "Jabon para bebe",
            precio: 10000
        }

    ]

app.get('/products', (req, res) => {
    res.status(200).json(products)
})

app.get('/products/:id', (req, res) => {

    const producto = products.find((product) => {
        return product.id == req.params.id
    })

    if (!producto) {
        return res.status(404).json({ message: "Producto no encontrado" })
    }

    res.status(200).json(producto)

})

app.post('/products', (req, res) => {

    const producto = req.body

    products.push(producto)

    res.status(200).json({ message: "Producto creado con exito" })

})

app.put('/products/:id', (req, res) => {

    const data = req.body
    
    const producto = products.find((product) => {
        return product.id == req.params.id
    })

    if (!producto) {
        return res.status(404).json({ message: "Producto no encontrado" })
    }

    products = products.map(p => p.id == req.params.id ? {...p, ...data} : p)

    res.status(200).json({ message: "Producto actualizado" })

})

app.delete('/products/:id', (req, res) => {

    const producto = products.find((product) => {
        return product.id == req.params.id
    })

    if (!producto) {
        return res.status(404).json({ message: "Producto no encontrado" })
    }

    products = products.filter(p => p.id !== parseInt(req.params.id))

    res.status(200).json({ message: "Producto eliminado" })

})

app.listen(3000)