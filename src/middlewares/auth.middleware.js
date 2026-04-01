const validarContentType = require("./contentType.middleware");

const CHAVE_ACESSO = 'Biblioteca-ralph-teddy';

const autenticar = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      erro: 'ACESSO NEGADO. CRACHÁ NÃO ENCONTRADO.',
      dica: 'ENVIE: Authorization: Bearer <chave>',
    });
  }

  const token = authHeader.split(' ')[1].trim(); // EXTRAI O TOKEN

  console.log('Token recebido:', token); // LOG PARA DEBUG
  console.log('Chave de acesso esperada:', CHAVE_ACESSO); // LOG PARA DEBUG

  if (token !== CHAVE_ACESSO) {
    return res.status(403).json({
      erro: 'ACESSO PROIBIDO. CRACHÁ INVÁLIDO.',
    });
  }

  next(); // TOKEN VÁLIDO — LIBERA A PASSAGEM
};
module.exports = {autenticar, validarContentType};