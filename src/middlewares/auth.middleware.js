const CHAVE_ACESSO = 'biblioteca-ralph-teddy-2025';

const autenticar = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      erro: 'ACESSO NEGADO. CRACHÁ NÃO ENCONTRADO.',
      dica: 'ENVIE: Authorization: Bearer <chave>',
    });
  }

  const token = authHeader.split(' ')[1];

  if (token !== CHAVE_ACESSO) {
    return res.status(403).json({
      erro: 'ACESSO PROIBIDO. CRACHÁ INVÁLIDO.',
    });
  }

  next(); // TOKEN VÁLIDO — LIBERA A PASSAGEM
};
module.exports = autenticar;