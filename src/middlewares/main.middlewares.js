const logger = require('./logger.middlewares');

const errorHandler = require('./errorHandler.middlewares');

const autenticar = require('./auth.middleware');

module.exports = {logger, errorHandler, autenticar};