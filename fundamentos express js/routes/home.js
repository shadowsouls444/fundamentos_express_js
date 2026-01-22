import express from 'express'

const router = express.Router()

router.get('/welcome', (req, res) => {
   res.send('<h1>Bienvenido</h1>')
})

router.get('/landing', (req, res) => {
   res.send('<h1>Landing page</h1>')
})

export default router