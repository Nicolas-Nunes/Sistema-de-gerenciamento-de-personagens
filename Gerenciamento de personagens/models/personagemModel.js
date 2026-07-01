const conexao = require('../config/db');

const personagemModel = {
  listarTodos: (callback) => {
    const sql = `
      SELECT p.*, u.nome AS nome_usuario
      FROM tb_personagem p
      JOIN tb_usuario u ON p.id_usuario = u.id
    `;
    conexao.query(sql, callback);
  },

  listarPorUsuario: (id_usuario, callback) => {
    const sql = `
      SELECT p.*, u.nome AS nome_usuario
      FROM tb_personagem p
      JOIN tb_usuario u ON p.id_usuario = u.id
      WHERE p.id_usuario = ?
    `;
    conexao.query(sql, [id_usuario], callback);
  },

  criar: (dados, callback) => {
    const sql = 'INSERT INTO tb_personagem SET ?';
    conexao.query(sql, [dados], callback);
  },

  buscarPorId: (id_personagem, id_usuario, callback) => {
    let sql = `
      SELECT p.*, u.nome AS nome_usuario
      FROM tb_personagem p
      JOIN tb_usuario u ON p.id_usuario = u.id
      WHERE p.id_personagem = ?
    `;
    const params = [id_personagem];

    if (id_usuario) {
      sql += ' AND p.id_usuario = ?';
      params.push(id_usuario);
    }

    conexao.query(sql, params, callback);
  },

  atualizar: (dados, callback) => {
    const sql = `
      UPDATE tb_personagem
      SET nome = ?, classe = ?, raca = ?, descricao = ?, equipamento = ?, imagem_personagem = ?, imagem_equipamento = ?
      WHERE id_personagem = ? AND id_usuario = ?
    `;
    conexao.query(sql, [
      dados.nome, dados.classe, dados.raca, dados.descricao, dados.equipamento,
      dados.imagem_personagem, dados.imagem_equipamento,
      dados.id_personagem, dados.id_usuario
    ], callback);
  },

  deletar: (id_personagem, id_usuario, callback) => {
    const sql = 'DELETE FROM tb_personagem WHERE id_personagem = ? AND id_usuario = ?';
    conexao.query(sql, [id_personagem, id_usuario], callback);
  }
};

module.exports = personagemModel;
