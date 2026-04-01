const express = require('express');
const router = express.Router();
const livrosRoutes = require('./livros.routes');
const usuariosRoutes = require('./usuarios.routes');
const {autenticar, validarContentType} = require('../middlewares/auth.middleware');

router.get('/', (req, res) => {
    res.json({ 
        sistema: 'biblioteca Ralph & Teddy', 
        status: 'Online'
    });
});

router.use(autenticar);
router.use(validarContentType);

router.use('/livros', livrosRoutes);
router.use('/usuarios', usuariosRoutes);

router.use((req, res) => {
    res
    .status(404)
    .json({ erro: 'Rota não encontrada na biblioteca Ralph e Teddy.'})
});

module.exports = router;
