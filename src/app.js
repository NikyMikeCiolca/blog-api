const express = require('express');
const app = express();

const db = require('./config/db');
const autoresRoutes = require('./routes/autores.routes');

app.use(express.json());

app.use('/api/autores', autoresRoutes);

(async () => {
    try {
        const connection = await db.getConnection();
        console.log('Base de datos conectada');
        connection.release();
    } catch (error) {
        console.error('Error BD:', error.message);
    }
})();

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor iniciado en puerto ${PORT}`);
})