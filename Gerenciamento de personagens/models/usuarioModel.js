const conexao = require('../config/db');

const usuarioModel = {
  /**
   * Insere um novo usuário 
   * @param {Object} dados 
   * @param {Function} callback
   */
  criar: (dados, callback) => {
    const sql = `
      INSERT INTO tb_usuario (nome, email, senha, foto)
      VALUES (?, ?, ?, ?)
    `;
    conexao.query(sql, [
      dados.nome,
      dados.email,
      dados.senha,
      dados.foto
    ], callback);
  },

  /**
   * Busca usuário por e-mail e senha (login)
   * @param {string} email
   * @param {string} senha
   * @param {Function} callback
   */
  buscarPorEmailSenha: (email, senha, callback) => {
    const sql = `
      SELECT * FROM tb_usuario
      WHERE email = ? AND senha = ?
    `;
    conexao.query(sql, [email, senha], callback);
  }
};

module.exports = usuarioModel;
