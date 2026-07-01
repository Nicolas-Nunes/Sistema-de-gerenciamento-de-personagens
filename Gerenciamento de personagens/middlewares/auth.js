const personagemModel = require('../models/personagemModel');

function verificarLogin(req, res, next) {
  if (req.session && req.session.usuario) {
    next();
  } else {
    res.redirect('/login');
  }
}

function verificarProprietario(req, res, next) {
  const idUsuarioSessao = req.session.usuario?.id;
  const id_personagem = req.params.id_personagem;

  personagemModel.buscarPorId(id_personagem, null, (err, resultados) => {
    if (err || !resultados || resultados.length === 0) {
      return res.status(404).send('Personagem não encontrado');
    }

    const personagem = resultados[0];

    if (idUsuarioSessao === personagem.id_usuario) {
      next();
    } else {
      res.status(403).send('Acesso negado: você não tem permissão para alterar este personagem.');
    }
  });
}

module.exports = {
  verificarLogin,
  verificarProprietario,
};
