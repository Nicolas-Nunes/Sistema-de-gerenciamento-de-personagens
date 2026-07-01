const { IncomingForm } = require('formidable');
const path = require('path');
const fs = require('fs');
const personagemModel = require('../models/personagemModel');

const getValue = (campo) => Array.isArray(campo) ? campo[0] : campo;

exports.exibirFormularioNovo = (req, res) => {
  res.render('personagem_novo');
};

exports.criar = (req, res) => {
  const form = new IncomingForm({
    uploadDir: path.join(__dirname, '../public/imagens'),
    keepExtensions: true,
    allowEmptyFiles: true,
    minFileSize: 0,
    multiples: true,
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error('Erro no upload:', err);
      return res.status(400).send('Erro ao enviar o formulário');
    }

    const fPersonagem = Array.isArray(files.imagem_personagem) ? files.imagem_personagem[0] : files.imagem_personagem;
    const fEquipamento = Array.isArray(files.imagem_equipamento) ? files.imagem_equipamento[0] : files.imagem_equipamento;

    const imagem_personagem = fPersonagem?.size > 0 ? fPersonagem.newFilename : '';
    const imagem_equipamento = fEquipamento?.size > 0 ? fEquipamento.newFilename : '';

    const dados = {
      id_usuario: req.session.usuario.id,
      nome: getValue(fields.nome),
      classe: getValue(fields.classe),
      raca: getValue(fields.raca),
      descricao: getValue(fields.descricao),
      equipamento: getValue(fields.equipamento),
      imagem_personagem,
      imagem_equipamento,
    };

    personagemModel.criar(dados, (erro) => {
      if (erro) {
        console.error('Erro ao salvar personagem:', erro);
        return res.status(500).send('Erro ao salvar personagem');
      }
      res.redirect('/');
    });
  });
};

exports.exibirFormularioEditar = (req, res) => {
  const id_personagem = req.params.id_personagem;

  personagemModel.buscarPorId(id_personagem, req.session.usuario.id, (err, resultados) => {
    if (err || resultados.length === 0) {
      return res.status(404).send('Personagem não encontrado');
    }
    res.render('personagem_editar', { personagem: resultados[0] });
  });
};

exports.editar = (req, res) => {
  const id_personagem = req.params.id_personagem;

  const form = new IncomingForm({
    uploadDir: path.join(__dirname, '../public/imagens'),
    keepExtensions: true,
    allowEmptyFiles: true,
    minFileSize: 0,
    multiples: true,
  });

  form.parse(req, (err, fields, files) => {
    if (err) {
      console.error('Erro ao processar formulário:', err);
      return res.status(400).send('Erro ao editar personagem');
    }

    personagemModel.buscarPorId(id_personagem, req.session.usuario.id, (erroBusca, resultados) => {
      if (erroBusca || resultados.length === 0) {
        return res.status(404).send('Personagem não encontrado para edição');
      }

      const personagemAntigo = resultados[0];

      const fPersonagem = Array.isArray(files.imagem_personagem) ? files.imagem_personagem[0] : files.imagem_personagem;
      const fEquipamento = Array.isArray(files.imagem_equipamento) ? files.imagem_equipamento[0] : files.imagem_equipamento;

      const novaImagemPersonagem = fPersonagem?.size > 0 ? fPersonagem.newFilename : '';
      const novaImagemEquipamento = fEquipamento?.size > 0 ? fEquipamento.newFilename : '';

      if (novaImagemPersonagem && personagemAntigo.imagem_personagem) {
        fs.unlink(path.join(__dirname, '../public/imagens', personagemAntigo.imagem_personagem), () => {});
      }
      if (novaImagemEquipamento && personagemAntigo.imagem_equipamento) {
        fs.unlink(path.join(__dirname, '../public/imagens', personagemAntigo.imagem_equipamento), () => {});
      }

      const dadosAtualizados = {
        id_personagem,
        id_usuario: req.session.usuario.id,
        nome: getValue(fields.nome),
        classe: getValue(fields.classe),
        raca: getValue(fields.raca),
        descricao: getValue(fields.descricao),
        equipamento: getValue(fields.equipamento),
        imagem_personagem: novaImagemPersonagem || personagemAntigo.imagem_personagem,
        imagem_equipamento: novaImagemEquipamento || personagemAntigo.imagem_equipamento,
      };

      personagemModel.atualizar(dadosAtualizados, (erroAtualizar) => {
        if (erroAtualizar) {
          console.error('Erro ao atualizar personagem:', erroAtualizar);
          return res.status(500).send('Erro ao atualizar personagem');
        }
        res.redirect('/');
      });
    });
  });
};

exports.deletar = (req, res) => {
  const id_personagem = req.params.id_personagem;

  personagemModel.buscarPorId(id_personagem, req.session.usuario.id, (err, resultados) => {
    if (err || resultados.length === 0) {
      return res.status(404).send('Personagem não encontrado para exclusão');
    }

    const personagem = resultados[0];

    personagemModel.deletar(id_personagem, req.session.usuario.id, (erroDelete) => {
      if (erroDelete) {
        console.error('Erro ao deletar personagem:', erroDelete);
        return res.status(500).send('Erro ao deletar personagem');
      }

      if (personagem.imagem_personagem) {
        fs.unlink(path.join(__dirname, '../public/imagens', personagem.imagem_personagem), () => {});
      }
      if (personagem.imagem_equipamento) {
        fs.unlink(path.join(__dirname, '../public/imagens', personagem.imagem_equipamento), () => {});
      }

      res.redirect('/');
    });
  });
};

exports.visualizarPersonagem = (req, res) => {
  const id_personagem = req.params.id_personagem;

  personagemModel.buscarPorId(id_personagem, null, (err, resultados) => {
    if (err) {
      console.error('Erro ao buscar personagem:', err);
      return res.status(500).send('Erro no servidor');
    }
    if (!resultados || resultados.length === 0) {
      return res.status(404).send('Personagem não encontrado');
    }

    res.render('personagem_detalhes', {
      personagem: resultados[0],
      usuario: req.session.usuario || null
    });
  });
};
