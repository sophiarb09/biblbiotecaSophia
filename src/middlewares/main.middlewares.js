const logger = require('./logger.middlewares');

const errorHandler = require('./errorHandler.middlewares');

const autenticar = require('./auth.middlerware');

module.exports = {logger, errorHandler, autenticar};