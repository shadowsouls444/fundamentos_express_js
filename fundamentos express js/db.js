// Se requiere un driver para conectarse a una BD
// En este caso utilizaremos el modulo mysql2

import mysql2 from 'mysql2/promise'

export async function connectDB() {
    const connection = await mysql2.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'productos'
    })

    const result = await connection.query('SELECT 1 + 1 AS Result')
    console.log(result)
}