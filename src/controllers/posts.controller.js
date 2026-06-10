const db = require('../config/db');

const getAllPosts = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.id, 
            p.titulo, 
            p.descripcion, 
            p.fecha_creacion, 
            p.categoria,
            a.id AS autor_id,
            a.nombre,
            a.email,
            a.imagen
            FROM posts p
            JOIN autores a ON p.autor_id = a.id
            `);

            res.json(rows);

    } catch(error) {
        res.status(500).json({
            message: error.message
        })
    }
}

const createPost = async (req, res) => {
    try {

        const {
            titulo,
            descripcion,
            categoria,
            autor_id
        } = req.body;

        const [result] = await db.query(`
            INSERT INTO posts (titulo, descripcion, categoria, autor_id)
            VALUES (?, ?, ?, ?)`,
        [titulo, descripcion, categoria, autor_id]);

        res.json({
            message: 'Post creado',
            id: result.insertId
        })

    } catch(error) {
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = { getAllPosts, createPost }