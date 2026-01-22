import express from 'express'

const app = express()

app.get('/products', (req, res) => {

    // query a database
    // validate data
    // process data

    res.send('lista de productos')
})

app.post('/products', (req, res) => {
    res.send('Producto creado')
})

app.put('/products', (req, res) => {
    res.send('Actualizando producto')
})

app.delete('/products', (req, res) => {
    res.send('Eliminando producto')
})

app.patch('/products', (req, res) => {
    res.send('Actualizando una parte del producto')
})

app.listen(3000)
