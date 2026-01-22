import express from 'express'

const app = express()

//Con el use procesa algo antes de ir a la siguiente ruta

// Con el use significa que primero llegara por aqui y luego pasara a las siguientes rutas
// Con el parametro next es para indicar que acabo su trabajo y pueda seguir al flujo
// Funcion logger
app.use((req, res, next) => {
    console.log(`Ruta: ${req.url}, Metodo: ${req.method}`)

    // Con esto pasa a la siguiente ruta o funcion
    next()
})

// Esta antes del middleware autenthicate entonces no requiere permisos
app.get('/profile', (req, res) => {
    res.send('Profile page')
})

// Middleware autenthicate
app.use((req, res, next) => {
    
    if(req.query.login == "angel@gmail.com"){
        next()
    } else {
        res.send('No autorizado')
    }

})

app.get('/dashboard', (req, res) => {
    res.send('Dashboard page')
})

app.listen(3000)
