import express from 'express'

const router = express.Router()

router.post('/user', (req, res) => {
    console.log(req.body)
    res.send('Nuevo usuario creado')
})

router.get('/user/:username/photo', (req, res) => {

    if (req.params.username == 'Angel') {
        return res.send('Hola angel')
    }

    res.send(`El usuario ${req.params.username} no esta permitido`)

})

export default router
