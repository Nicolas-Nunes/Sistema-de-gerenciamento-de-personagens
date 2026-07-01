const fs = require('fs').promises;
const path = require('path');

async function limparImagens() {
  const pastaImagens = path.join(__dirname, 'public', 'imagens');
  const arquivos = await fs.readdir(pastaImagens);

  for (const arquivo of arquivos) {
    const caminho = path.join(pastaImagens, arquivo);
    const stats = await fs.stat(caminho);
    if (stats.size === 0) {
      await fs.unlink(caminho);
      console.log(`Arquivo removido por tamanho 0: ${arquivo}`);
    }
  }
}

module.exports = limparImagens;
