const express = require('express');
const path = require('path');
const session = require('express-session');
const expressLayouts = require('express-ejs-layouts');
const limparImagens = require('./limparImagens');

const app = express();

const rotaUsuarios = require('./routes/usuarios');
const rotaPersonagens = require('./routes/personagem');
const personagemModel = require('./models/personagemModel');

limparImagens()
  .then(() => console.log('Limpeza inicial de imagens concluída'))
  .catch(err => console.error('Erro na limpeza inicial de imagens:', err));

app.use(session({
  secret: 'segredo',
  resave: false,
  saveUninitialized: false,
}));

app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  next();
});

app.use(express.urlencoded({ extended: true }));
app.use('/imagens', express.static(path.join(__dirname, 'public/imagens')));
app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');

app.use('/', rotaUsuarios);
app.use('/personagens', rotaPersonagens);

app.get('/', (req, res) => {
  const id_usuario_logado = req.session.usuario ? req.session.usuario.id : null;

  personagemModel.listarTodos((erro, resultados) => {
    if (erro) {
      console.error('Erro ao buscar personagens na home:', erro);
      return res.send('Erro ao carregar personagens');
    }

    const personagens = resultados.map(p => ({
      ...p,
      proprio: id_usuario_logado && p.id_usuario === id_usuario_logado
    }));

    res.render('home', { personagens });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
