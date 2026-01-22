import express from 'express'

const app = express()

// Con el metodo text() es para que express pueda procesar texto de la aplicacion cliente (request)
app.use(express.text())

// Con el metodo text() es para que express pueda procesar JSON de la aplicacion cliente (request)
app.use(express.json())

// Request Body
app.post('/user', (req, res) => {
    console.log(req.body)
    res.send('Nuevo usuario creado')
})

app.get('/user/:username/photo', (req, res) => {
    
    if (req.params.username == 'Angel'){
        res.send('Hola angel')
    }

    res.send(`El usuario ${req.params.username} no esta permitido`)

})

// Request Params
app.get('/user/:id', (req, res) => {
    console.log(req.params)

    // Con el request params podemos decirle que valor queremos extraer
    console.log(req.params.id)

    res.send(`Parametro recibido el valor es ${req.params.id}`)
})


//Ejemplo de un segundo parametro
app.get('/user/:x/:y', (req, res) => {

    /*
    let x = parseInt(req.params.x)
    let y = parseInt(req.params.y)
    */

    // Una forma mas eficiente de obtener datos desde un request
    // Con el destructor se extrae el valor de una funcion
    const { x, y } = req.params

    let sum = x + y

    res.send(`La suma entre ${x} y ${y} es ${sum}`)
})

app.listen(3000)
