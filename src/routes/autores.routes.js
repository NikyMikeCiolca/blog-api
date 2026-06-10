const router = require('express').Router();

const {getAllAutores, createAutor, getPostsByAutor} = require('../controllers/autores.controller');

router.get('/', getAllAutores);
router.post('/', createAutor);
router.get('/:id/posts', getPostsByAutor);

module.exports = router;