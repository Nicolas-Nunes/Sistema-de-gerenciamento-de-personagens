const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.get('/cadastro', usuarioController.exibirCadastro);
router.post('/cadastro', usuarioController.processarCadastro);

router.get('/login', usuarioController.exibirLogin);
router.post('/login', usuarioController.processarLogin);

router.get('/logout', usuarioController.logout);

module.exports = router;
