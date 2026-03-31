const errorHandler = (err, req, res, next) => {
  console.error(`[ERRO] ${req.method} ${req.url}:`, err.message);

  const status = err.status || 500;
  
  res.status(status).json({
    erro: err.message || 'ERRO INTERNO NA BIBLIOTECA.',
    caminho: req.url,
  });
};

module.exports = errorHandler;