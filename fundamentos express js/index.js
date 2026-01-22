import express from 'express'
import { connectDB } from './db.js'

const app = express()

connectDB()

// Ruta inicial
app.get('/', (req, res) => {
   res.send('<h1>Hola mundo</h1>')
})

app.get('/welcome', (req, res) => {
   res.send('<h1>Bienvenido</h1>')
})

app.get('/landing', (req, res) => {
   res.send('<h1>Landing page</h1>')
})

// Ultima ruta que va a verificar
// Por ejemplo si la ruta get '/' no existe va a la siguente eg: get 'welcome' y asi sucesivamente
app.use((req, res) => {
    res.status(404).send('No se encontro tu pagina')
})

app.listen(3000)
