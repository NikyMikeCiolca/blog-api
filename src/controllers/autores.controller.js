const db = require('../config/db');

const getAllAutores = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM autores');
        res.json(rows);
    } catch(error) {
        res.status(500).json(error);
    }
}

const createAutor = async (req, res) => {
    try {
        const { nombre, email, imagen } = req.body;
        const [result] = await db.query(
            'INSERT INTO autores (nombre, email, imagen) VALUES (?, ?, ?)',
            [nombre, email, imagen]);
        
        res.json({
            message: 'Autor creado',
            id: result.insertId
        });
    } catch(error) {
        res.status(500).json(error);
    }
};

module.exports = {getAllAutores, createAutor}