import express from 'express'

const app = express()

import homeRoutes from './routes/home.js'
import userRoutes from './routes/users.js'

app.use(homeRoutes)
app.use(userRoutes)

app.listen(3000)
