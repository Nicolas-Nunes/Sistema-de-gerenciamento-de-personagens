const formidable = require('formidable');
const path = require('path');
const usuarioModel = require('../models/usuarioModel');

exports.exibirCadastro = (req, res) => {
  res.render('cadastro');
};

exports.processarCadastro = (req, res) => {
  const form = new formidable.IncomingForm({
    uploadDir: path.join(__dirname, '../public/imagens'),
    keepExtensions: true,
    multiples: false,
    allowEmptyFiles: true,  
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error('Erro no envio do formulário:', err);
      return res.send('Erro ao enviar o formulário');
    }

    const nome = Array.isArray(fields.nome) ? fields.nome[0] : fields.nome;
    const email = Array.isArray(fields.email) ? fields.email[0] : fields.email;
    const senha = Array.isArray(fields.senha) ? fields.senha[0] : fields.senha;

    const foto = files.foto && Array.isArray(files.foto) && files.foto[0].size > 0
      ? files.foto[0].newFilename
      : '';

    const dados = { nome, email, senha, foto };

    usuarioModel.criar(dados, (erro, resultado) => {
      if (erro) {
        console.error('Erro ao salvar usuário:', erro);
        return res.send('Erro ao salvar usuário');
      }

      usuarioModel.buscarPorEmailSenha(email, senha, (erroLogin, resultados) => {
        if (erroLogin || resultados.length === 0) {
          return res.send('Usuário criado, mas erro ao logar automaticamente.');
        }

        req.session.usuario = resultados[0];
        res.redirect('/');
      });
    });
  });
};

exports.exibirLogin = (req, res) => {
  res.render('login', { erro: null });
};

exports.processarLogin = (req, res) => {
  const { email, senha } = req.body;

  usuarioModel.buscarPorEmailSenha(email, senha, (erro, resultados) => {
    if (erro) return res.send('Erro ao verificar usuário');
    if (resultados.length === 0) {
      return res.render('login', { erro: 'Usuário ou senha inválidos' });
    }

    req.session.usuario = resultados[0];
    res.redirect('/');
  });
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect('/');
};
