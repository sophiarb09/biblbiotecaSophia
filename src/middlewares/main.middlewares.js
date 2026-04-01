const logger = require('./logger.middlewares');

const errorHandler = require('./errorHandler.middlewares');

const autenticar = require('./auth.middleware');

const validarContentType = require('./contentType.middleware');

module.exports = {logger, errorHandler, autenticar, validarContentType};
