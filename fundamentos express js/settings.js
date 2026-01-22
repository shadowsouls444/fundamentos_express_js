import express from 'express'

const app = express()

//Siempre importante que vaya antes de los middleware los settings

//ORDEN

//1. Settings
//2. Middlewares
//3. Routes

//Settings
// Para establecer una variable con el valor Cliente_API
app.set('appName', 'Cliente_API')
app.set('PORT', 3000)

//Middlewares
app.use(express.json())
app.use(express.text())

//Routes
app.get('/route', (req, res) => {
    res.send("Hola")
})

app.listen(app.get('PORT'))

console.log(`Server ${app.get('appName')} on port ${app.get('PORT')}`)
