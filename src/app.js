const express = require('express');
const app = express();

const db = require('./config/db');
const autoresRoutes = require('./routes/autores.routes');
const postsRoutes = require('./routes/posts.routes');

app.use(express.json());

app.use('/api/autores', autoresRoutes);
app.use('/api/posts', postsRoutes);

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