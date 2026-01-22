import express from 'express'

// Cuando hay valores repetidos en el querie por ejemplo ?age=20&age=70 el req enviara los valores dentro de una lista 
// { age [20, 70] }
// Se puede usar queries para la paginacion por ejemplo

const app = express()

app.get('/search',(req, res) => {

    if (req.query.lenguaje == 'JS'){
        return res.send('Elegistes JS')
    }

    res.send('Elegistes: ' + req.query.lenguaje)

})

app.get('/hello/:username',(req, res) => {

    // Para obtener valores del querie
    console.log(req.query)

    // Para obtener el valor que queremos del querie
    console.log(req.query.dia)

    res.send('Hola')
})

app.listen(3000)
