const express = require('express');
const router = express.Router();
const personagemController = require('../controllers/personagemController');
const auth = require('../middlewares/auth');

router.get('/novo', auth.verificarLogin, personagemController.exibirFormularioNovo);
router.post('/novo', auth.verificarLogin, personagemController.criar);

router.get('/:id_personagem', personagemController.visualizarPersonagem);

router.get('/editar/:id_personagem', auth.verificarLogin, auth.verificarProprietario, personagemController.exibirFormularioEditar);
router.post('/editar/:id_personagem', auth.verificarLogin, auth.verificarProprietario, personagemController.editar);

router.post('/deletar/:id_personagem', auth.verificarLogin, auth.verificarProprietario, personagemController.deletar);

module.exports = router;
