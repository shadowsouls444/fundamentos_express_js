import express from 'express'

const app = express()

app.get('/user', (req, res) => {
    res.json({ name: "Angel", lastname: "Meza" })
}) 

app.get('/isAlive', (req, res) => {
    res.sendStatus(204)
})

app.listen(3000)
