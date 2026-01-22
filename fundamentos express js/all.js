import express from 'express'

const app = express()

// Con el metodo all lo que hara es que escuchara todos los metodos HTTP (GET, POST, PUT, DELETE, etc)
app.all('/info', (req, res) => {
    res.send('server info')
})

app.listen(3000)
